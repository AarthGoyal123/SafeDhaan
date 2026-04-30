const http = require("node:http");
const crypto = require("node:crypto");
const { URL } = require("node:url");

const PORT = Number(process.env.PORT || 8080);
const ORIGIN = process.env.APP_ORIGIN || "*";

const roles = {
  founder: ["orders:read", "orders:write", "escrow:write", "evidence:write", "ops:write"],
  miller: ["orders:read", "orders:accept", "evidence:write"],
  buyer: ["orders:read", "orders:write", "disputes:write"],
  driver: ["orders:read", "evidence:write"],
  lab: ["orders:read", "disputes:write", "evidence:write"],
  ops: ["orders:read", "ops:write", "escrow:write", "disputes:write"],
};

const db = {
  users: [
    { id: "usr_founder", phone: "9000000000", role: "founder", name: "Founder Demo" },
    { id: "usr_miller", phone: "9111111111", role: "miller", name: "Miller Demo" },
    { id: "usr_buyer", phone: "9222222222", role: "buyer", name: "Buyer Demo" },
    { id: "usr_ops", phone: "9333333333", role: "ops", name: "Ops Demo" },
  ],
  otp: new Map(),
  orders: [
    {
      id: "ord_demo_001",
      buyerName: "Ramesh Traders Pvt Ltd",
      millerName: "Vijay Rice Mill",
      grade: "1121 Basmati Steam",
      quantityTonnes: 30,
      pricePerTonne: 55000,
      status: "awaiting_escrow",
      escrowStatus: "awaiting",
      gpsStatus: "not_started",
      disputeStatus: "none",
      audit: ["Order created in local API"],
      createdAt: new Date().toISOString(),
    },
  ],
  evidence: [],
  disputes: [],
};

function json(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": ORIGIN,
    "Access-Control-Allow-Headers": "Content-Type, Authorization, Idempotency-Key",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "X-Content-Type-Options": "nosniff",
  });
  res.end(JSON.stringify({ ...body, requestId: crypto.randomUUID() }));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => {
      data += chunk;
      if (data.length > 1_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!data) return resolve({});
      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
  });
}

function tokenFor(user) {
  const payload = Buffer.from(JSON.stringify({ sub: user.id, role: user.role, name: user.name })).toString("base64url");
  return `dev.${payload}.signature`;
}

function userFromRequest(req) {
  const header = req.headers.authorization || "";
  const token = header.replace("Bearer ", "");
  const payload = token.split(".")[1];
  if (!payload) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return db.users.find((user) => user.id === decoded.sub) || null;
  } catch {
    return null;
  }
}

function requirePermission(req, res, permission) {
  const user = userFromRequest(req);
  if (!user) {
    json(res, 401, { data: null, errors: [{ code: "UNAUTHENTICATED", message: "Login required." }] });
    return null;
  }
  if (!roles[user.role]?.includes(permission)) {
    json(res, 403, { data: null, errors: [{ code: "FORBIDDEN", message: "Role cannot perform this action." }] });
    return null;
  }
  return user;
}

function addAudit(order, action, actor) {
  order.audit.unshift(`${new Date().toISOString()} | ${actor.role}:${actor.id} | ${action}`);
}

function riskCheck(order) {
  const value = order.quantityTonnes * order.pricePerTonne;
  if (value > 3_500_000) return "Order value needs manual review in demo API.";
  if (order.quantityTonnes <= 0 || order.pricePerTonne <= 0) return "Quantity and price must be positive.";
  return null;
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") return json(res, 200, { data: "ok", errors: [] });

  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;

  try {
    if (req.method === "GET" && path === "/health") {
      return json(res, 200, { data: { status: "ok", service: "safedhaan-api", mode: "local-demo" }, errors: [] });
    }

    if (req.method === "POST" && path === "/v1/auth/otp/request") {
      const body = await parseBody(req);
      const user = db.users.find((item) => item.phone === String(body.phone || ""));
      if (!user) return json(res, 404, { data: null, errors: [{ code: "USER_NOT_FOUND", message: "Use a demo phone from backend/README.md." }] });
      const otp = "123456";
      db.otp.set(user.phone, otp);
      return json(res, 200, { data: { devOtp: otp, message: "Demo OTP generated locally." }, errors: [] });
    }

    if (req.method === "POST" && path === "/v1/auth/otp/verify") {
      const body = await parseBody(req);
      const user = db.users.find((item) => item.phone === String(body.phone || ""));
      if (!user || db.otp.get(user.phone) !== String(body.otp || "")) {
        return json(res, 401, { data: null, errors: [{ code: "OTP_INVALID", message: "Invalid demo OTP." }] });
      }
      return json(res, 200, { data: { accessToken: tokenFor(user), user: { id: user.id, role: user.role, name: user.name } }, errors: [] });
    }

    if (req.method === "GET" && path === "/v1/orders") {
      const user = requirePermission(req, res, "orders:read");
      if (!user) return;
      return json(res, 200, { data: db.orders, errors: [] });
    }

    if (req.method === "POST" && path === "/v1/orders") {
      const user = requirePermission(req, res, "orders:write");
      if (!user) return;
      const body = await parseBody(req);
      const order = {
        id: `ord_${crypto.randomUUID().slice(0, 8)}`,
        buyerName: body.buyerName || "Demo Buyer",
        millerName: body.millerName || "Demo Miller",
        grade: body.grade || "1121 Basmati Steam",
        quantityTonnes: Number(body.quantityTonnes || 0),
        pricePerTonne: Number(body.pricePerTonne || 0),
        status: "awaiting_escrow",
        escrowStatus: "awaiting",
        gpsStatus: "not_started",
        disputeStatus: "none",
        audit: [],
        createdAt: new Date().toISOString(),
      };
      const risk = riskCheck(order);
      if (risk) {
        order.status = "blocked_by_risk";
        order.riskHoldReason = risk;
      }
      addAudit(order, "Order created", user);
      db.orders.unshift(order);
      return json(res, 201, { data: order, errors: [] });
    }

    const orderMatch = path.match(/^\/v1\/orders\/([^/]+)\/(accept|escrow-lock|dispatch|delivery-proof|release|dispute)$/);
    if (req.method === "POST" && orderMatch) {
      const [, orderId, action] = orderMatch;
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return json(res, 404, { data: null, errors: [{ code: "ORDER_NOT_FOUND", message: "Order not found." }] });

      const permission = action === "accept" ? "orders:accept" : action === "release" || action === "escrow-lock" ? "escrow:write" : action === "dispute" ? "disputes:write" : "evidence:write";
      const user = requirePermission(req, res, permission);
      if (!user) return;
      const body = await parseBody(req);

      if (action === "accept") {
        if (order.status === "blocked_by_risk") return json(res, 409, { data: null, errors: [{ code: "RISK_HOLD", message: order.riskHoldReason }] });
        order.status = "awaiting_escrow";
        addAudit(order, "Miller accepted order", user);
      }

      if (action === "escrow-lock") {
        order.escrowStatus = "locked";
        order.status = "escrow_locked";
        addAudit(order, "Escrow locked by mock provider", user);
      }

      if (action === "dispatch") {
        if (order.escrowStatus !== "locked") return json(res, 409, { data: null, errors: [{ code: "ESCROW_REQUIRED", message: "Escrow must be locked before dispatch." }] });
        order.status = "in_transit";
        order.gpsStatus = "in_transit";
        addAudit(order, "Truck dispatched", user);
      }

      if (action === "delivery-proof") {
        if (body.photoSource !== "camera") return json(res, 422, { data: null, errors: [{ code: "CAMERA_ONLY", message: "Delivery proof must come from live camera capture." }] });
        if (Number(body.distanceMeters || 9999) > 200) return json(res, 422, { data: null, errors: [{ code: "GEOFENCE_FAIL", message: "Delivery proof is outside warehouse geofence." }] });
        order.status = "delivered";
        order.gpsStatus = "delivered";
        db.evidence.push({ id: `ev_${crypto.randomUUID().slice(0, 8)}`, orderId, type: "delivery_photo", sha256: body.sha256 || "demo-hash", createdAt: new Date().toISOString() });
        addAudit(order, "Delivery proof accepted", user);
      }

      if (action === "release") {
        if (!["delivered", "in_dispute"].includes(order.status)) return json(res, 409, { data: null, errors: [{ code: "DELIVERY_REQUIRED", message: "Delivery or resolved dispute required before release." }] });
        order.status = "released";
        order.escrowStatus = "released";
        addAudit(order, "Payout released by mock provider", user);
      }

      if (action === "dispute") {
        if (order.gpsStatus !== "delivered") return json(res, 409, { data: null, errors: [{ code: "DELIVERY_REQUIRED", message: "Dispute requires accepted delivery proof." }] });
        order.status = "in_dispute";
        order.disputeStatus = "quality";
        order.escrowStatus = "frozen";
        db.disputes.unshift({ id: `disp_${crypto.randomUUID().slice(0, 8)}`, orderId, reason: body.reason || "quality", status: "open", createdAt: new Date().toISOString() });
        addAudit(order, "Quality dispute raised and escrow frozen", user);
      }

      return json(res, 200, { data: order, errors: [] });
    }

    return json(res, 404, { data: null, errors: [{ code: "NOT_FOUND", message: "Route not found." }] });
  } catch (error) {
    return json(res, 500, { data: null, errors: [{ code: "SERVER_ERROR", message: error.message }] });
  }
});

server.listen(PORT, () => {
  console.log(`SafeDhaan local API running on http://127.0.0.1:${PORT}`);
});
