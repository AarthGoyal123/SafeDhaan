const money = new Intl.NumberFormat("en-IN", {
  maximumFractionDigits: 0,
});

const icons = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10 17H6V5h11v12h-2"/><path d="M17 8h3l2 4v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg>`,
  scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m16 16 3-8 3 8c-.9 1.3-5.1 1.3-6 0Z"/><path d="m2 16 3-8 3 8c-.9 1.3-5.1 1.3-6 0Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 8h18"/></svg>`,
  calculator: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>`,
  badge: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2 9 8l-6 .8 4.5 4.3-1.1 6.1L12 16l5.6 3.2-1.1-6.1L21 8.8 15 8l-3-6Z"/></svg>`,
  ops: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V22a2 2 0 1 1-4 0v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H2a2 2 0 1 1 0-4h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 1 1 6.2 4l.1.1a1.7 1.7 0 0 0 1.9.3h.1A1.7 1.7 0 0 0 10 2.8V2a2 2 0 1 1 4 0v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 1 1 19.8 6l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1A1.7 1.7 0 0 0 21.2 10H22a2 2 0 1 1 0 4h-.2a1.7 1.7 0 0 0-1.6 1Z"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  theme: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 7.5A9 9 0 1 1 12 3Z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

const screens = [
  { id: "dashboard", label: "Command Center", icon: "dashboard" },
  { id: "verification", label: "Verification", icon: "shield" },
  { id: "escrow", label: "Escrow", icon: "lock" },
  { id: "logistics", label: "Logistics", icon: "truck" },
  { id: "disputes", label: "Disputes", icon: "scale" },
  { id: "tools", label: "Miller Tools", icon: "calculator" },
  { id: "pilot", label: "Pilot CRM", icon: "users" },
  { id: "guide", label: "Guide", icon: "book" },
  { id: "trust", label: "Trust Kit", icon: "badge" },
  { id: "ops", label: "Ops & Edge Cases", icon: "ops" },
];

const buyers = [
  {
    id: "buyer-ramesh",
    name: "Ramesh Traders Pvt Ltd",
    score: 742,
    gst: "active",
    pan: "verified",
    bank: "verified",
    filings: 12,
    orders: 87,
    disputes: 1,
    limit: 3500000,
  },
  {
    id: "buyer-delhi",
    name: "Delhi Premium Exports",
    score: 681,
    gst: "active",
    pan: "verified",
    bank: "verified",
    filings: 11,
    orders: 8,
    disputes: 0,
    limit: 1200000,
  },
  {
    id: "buyer-kr",
    name: "KR Agro Wholesale",
    score: 818,
    gst: "active",
    pan: "verified",
    bank: "verified",
    filings: 12,
    orders: 152,
    disputes: 0,
    limit: 6000000,
  },
  {
    id: "buyer-new",
    name: "Fresh Buyer Onboarding",
    score: 498,
    gst: "active",
    pan: "pending",
    bank: "pending",
    filings: 3,
    orders: 0,
    disputes: 0,
    limit: 500000,
  },
];

const seedOrders = [
  {
    id: "SD-260430-001",
    buyerId: "buyer-ramesh",
    miller: "Vijay Rice Mill",
    grade: "1121 Basmati Steam",
    quantity: 30,
    price: 55000,
    status: "escrow_locked",
    escrow: "locked",
    gps: "assigned",
    dispute: "none",
    payout: "blocked_until_delivery",
    eta: "3 hr 20 min",
    deliveryDistance: 0,
    photoSource: "camera",
    sealedBags: true,
    lab: "none",
    createdAt: "2026-04-30 10:12",
    audit: [
      "Order accepted by miller",
      "Buyer funds locked with escrow partner",
      "Dispatch enabled after escrow confirmation",
    ],
  },
  {
    id: "SD-260430-002",
    buyerId: "buyer-delhi",
    miller: "Karnal Agro Mills",
    grade: "Pusa Basmati Raw",
    quantity: 14,
    price: 60000,
    status: "awaiting_escrow",
    escrow: "awaiting",
    gps: "not_started",
    dispute: "none",
    payout: "blocked_no_escrow",
    eta: "not scheduled",
    deliveryDistance: null,
    photoSource: "none",
    sealedBags: true,
    lab: "none",
    createdAt: "2026-04-30 11:45",
    audit: ["Order created", "Awaiting buyer escrow deposit"],
  },
  {
    id: "SD-260430-003",
    buyerId: "buyer-kr",
    miller: "Sharma Sortex Foods",
    grade: "PR-11 Sella",
    quantity: 40,
    price: 55000,
    status: "in_dispute",
    escrow: "frozen",
    gps: "delivered",
    dispute: "quality",
    payout: "frozen_for_lab",
    eta: "delivered",
    deliveryDistance: 78,
    photoSource: "camera",
    sealedBags: true,
    lab: "pending",
    createdAt: "2026-04-29 16:05",
    audit: [
      "Escrow locked",
      "Delivery confirmed by GPS and geo photo",
      "Buyer raised quality dispute inside 24 hours",
      "Escrow frozen for NABL lab result",
    ],
  },
];

const state = loadState();

const navList = document.querySelector("#navList");
const mainPanel = document.querySelector("#mainPanel");
const sidePanel = document.querySelector("#sidePanel");
const screenTitle = document.querySelector("#screenTitle");
const modal = document.querySelector("#orderModal");
const form = document.querySelector("#orderForm");

function loadState() {
  const saved = localStorage.getItem("safedhaan-state-v2");
  if (saved) {
    const parsed = JSON.parse(saved);
    return {
      ...defaultState(),
      ...parsed,
      calculator: { ...defaultState().calculator, ...(parsed.calculator || {}) },
      pilotLeads: parsed.pilotLeads || defaultState().pilotLeads,
    };
  }
  return defaultState();
}

function defaultState() {
  return {
    screen: "dashboard",
    role: "miller",
    orders: structuredClone(seedOrders),
    selectedOrderId: seedOrders[0].id,
    onboardingSeen: false,
    pilotLeads: [
      {
        id: "lead-001",
        mill: "Vijay Rice Mill",
        owner: "Vijay Kumar",
        phone: "98XXXXXX21",
        city: "Karnal",
        stage: "training",
        pain: "Payments delayed 75 days",
      },
      {
        id: "lead-002",
        mill: "Sharma Sortex Foods",
        owner: "Anil Sharma",
        phone: "99XXXXXX48",
        city: "Taraori",
        stage: "interested",
        pain: "Buyer deductions on quality",
      },
    ],
    calculator: {
      monthlyTonnes: 1000,
      valuePerTonne: 55000,
      delayDays: 90,
      interestRate: 18,
      defaultRate: 2.5,
      safedhaanFee: 0.5,
    },
    alerts: [],
  };
}

function saveState() {
  localStorage.setItem("safedhaan-state-v2", JSON.stringify(state));
}

function formatInr(value) {
  return `INR ${money.format(value)}`;
}

function formatLakh(value) {
  return `INR ${(value / 100000).toFixed(value >= 1000000 ? 1 : 2)}L`;
}

function orderAmount(order) {
  return order.quantity * order.price;
}

function buyerFor(order) {
  return buyers.find((buyer) => buyer.id === order.buyerId);
}

function selectedOrder() {
  return state.orders.find((order) => order.id === state.selectedOrderId) || state.orders[0];
}

function addAudit(order, message) {
  order.audit.unshift(`${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })} - ${message}`);
  saveState();
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 3600);
}

function showOnboarding(force = false) {
  if (state.onboardingSeen && !force) return;
  document.querySelector(".tour-backdrop")?.remove();
  const tour = document.createElement("div");
  tour.className = "tour-backdrop";
  tour.innerHTML = `
    <section class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tourTitle">
      <span class="eyebrow">Welcome to SafeDhaan</span>
      <h2 id="tourTitle">A protected rice trade demo you can use in the market</h2>
      <p>SafeDhaan shows the complete journey: verify buyer, lock escrow, dispatch with GPS, handle disputes with lab rules, and track every action.</p>
      <div class="tour-grid">
        <div><strong>1</strong><span>Create or open an order</span></div>
        <div><strong>2</strong><span>Lock escrow before dispatch</span></div>
        <div><strong>3</strong><span>Validate GPS delivery proof</span></div>
        <div><strong>4</strong><span>Use Guide and Trust Kit for demos</span></div>
      </div>
      <div class="tour-warning">This public prototype uses sample data and simulated escrow. Do not enter real KYC, bank, or private buyer data here.</div>
      <div class="tour-actions">
        <button class="chip" id="skipTour">Skip</button>
        <button class="primary-action" id="startTour">${icons.book} Start guided demo</button>
      </div>
    </section>
  `;
  document.body.append(tour);
  tour.querySelector("#skipTour").addEventListener("click", () => {
    state.onboardingSeen = true;
    saveState();
    tour.remove();
  });
  tour.querySelector("#startTour").addEventListener("click", () => {
    state.onboardingSeen = true;
    state.screen = "guide";
    saveState();
    tour.remove();
    render();
  });
}

function renderIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || "";
  });
}

function panelHeader(eyebrow, title, copy, action = "") {
  return `
    <div class="panel-header">
      <div>
        <span class="eyebrow">${eyebrow}</span>
        <h3>${title}</h3>
        <div class="muted">${copy}</div>
      </div>
      ${action}
    </div>
  `;
}

function statusTone(order) {
  if (order.status === "released") return "green";
  if (order.status === "in_dispute" || order.status === "blocked") return "red";
  if (order.status === "awaiting_escrow") return "amber";
  return "blue";
}

function statusLabel(order) {
  const labels = {
    awaiting_escrow: "Awaiting escrow",
    escrow_locked: "Funds locked",
    in_transit: "In transit",
    delivered: "Delivered",
    in_dispute: "Dispute active",
    released: "Payout released",
    blocked: "Blocked by risk rule",
    cancelled: "Cancelled",
  };
  return labels[order.status] || order.status;
}

function edgeWarnings(order) {
  const buyer = buyerFor(order);
  const warnings = [];
  if (orderAmount(order) > buyer.limit) warnings.push("Buyer order value exceeds score-based limit");
  if (buyer.bank !== "verified") warnings.push("Bank verification incomplete");
  if (buyer.pan !== "verified") warnings.push("PAN verification incomplete");
  if (order.escrow !== "locked" && order.escrow !== "frozen" && order.status !== "released") warnings.push("Dispatch blocked until escrow is locked");
  if (order.photoSource === "gallery") warnings.push("Delivery proof rejected because gallery upload is not allowed");
  if (order.deliveryDistance > 200) warnings.push("Geo photo is outside 200 m warehouse geofence");
  if (order.dispute !== "none" && !order.sealedBags) warnings.push("Buyer opened all bags before lab sampling; dispute favors miller");
  return warnings;
}

function renderNav() {
  navList.innerHTML = screens
    .map(
      (screen) => `
        <button class="nav-button ${state.screen === screen.id ? "active" : ""}" data-screen="${screen.id}">
          ${icons[screen.icon]}
          <span>${screen.label}</span>
        </button>
      `,
    )
    .join("");

  navList.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => setScreen(button.dataset.screen));
  });
}

function renderRoleSwitcher() {
  return `
    <div class="segmented" aria-label="Role switcher">
      ${["miller", "buyer", "ops"]
        .map((role) => `<button class="${state.role === role ? "active" : ""}" data-role="${role}">${role}</button>`)
        .join("")}
    </div>
  `;
}

function setScreen(screen) {
  state.screen = screen;
  saveState();
  render();
}

function setRole(role) {
  state.role = role;
  saveState();
  render();
}

function render() {
  const selected = screens.find((item) => item.id === state.screen);
  screenTitle.textContent = selected.label;
  renderNav();
  renderScreen();
  renderIcons();
  document.querySelectorAll("[data-role]").forEach((button) => {
    button.addEventListener("click", () => setRole(button.dataset.role));
  });
}

function renderOrderRows() {
  return state.orders
    .map((order) => {
      const buyer = buyerFor(order);
      return `
        <article class="order-row ${state.selectedOrderId === order.id ? "selected" : ""}">
          <div>
            <h4>${order.id} - ${buyer.name}</h4>
            <div class="muted">${order.grade} | ${order.quantity} tonnes | score ${buyer.score}/900</div>
          </div>
          <div class="order-actions">
            <span class="chip ${statusTone(order)}">${statusLabel(order)}</span>
            <span class="chip">${formatLakh(orderAmount(order))}</span>
            <button class="chip" data-select-order="${order.id}">Open</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function wireOrderSelectors() {
  document.querySelectorAll("[data-select-order]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedOrderId = button.dataset.selectOrder;
      saveState();
      render();
    });
  });
}

function renderDashboard() {
  const activeValue = state.orders.reduce((sum, order) => (order.status !== "released" && order.status !== "cancelled" ? sum + orderAmount(order) : sum), 0);
  const risky = state.orders.filter((order) => edgeWarnings(order).length).length;
  const selected = selectedOrder();
  const warnings = edgeWarnings(selected);

  mainPanel.innerHTML = `
    ${panelHeader("Live pilot", "End-to-end transaction command center", "Create orders, enforce escrow, validate GPS proof, freeze disputes, and release payouts from one working model.", renderRoleSwitcher())}
    <div class="stats-grid">
      <div class="stat"><strong>${formatLakh(activeValue)}</strong><span>active order value</span></div>
      <div class="stat"><strong>${state.orders.length}</strong><span>transactions in model</span></div>
      <div class="stat"><strong>${risky}</strong><span>orders with risk flags</span></div>
    </div>
    <div class="order-list">${renderOrderRows()}</div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Selected order", selected.id, `${buyerFor(selected).name} | ${statusLabel(selected)}`)}
    <div class="status-row"><span>Escrow</span><strong>${selected.escrow}</strong></div>
    <div class="status-row"><span>GPS</span><strong>${selected.gps}</strong></div>
    <div class="status-row"><span>Dispute</span><strong>${selected.dispute}</strong></div>
    <div class="status-row"><span>Payout</span><strong>${selected.payout}</strong></div>
    <div class="progress-track" aria-label="Order safety completion"><div class="progress-fill" style="width:${orderProgress(selected)}%"></div></div>
    <div class="section-title">Risk checks</div>
    ${
      warnings.length
        ? warnings.map((warning) => `<div class="alert-row">${warning}</div>`).join("")
        : `<div class="alert-row good">No blocking risk checks for this state.</div>`
    }
  `;

  wireOrderSelectors();
}

function orderProgress(order) {
  const points = [
    buyerFor(order).score >= 650,
    order.escrow === "locked" || order.escrow === "frozen",
    order.gps === "assigned" || order.gps === "in_transit" || order.gps === "delivered",
    order.status === "delivered" || order.status === "released" || order.status === "in_dispute",
    order.status === "released",
  ];
  return Math.round((points.filter(Boolean).length / points.length) * 100);
}

function renderVerification() {
  mainPanel.innerHTML = `
    ${panelHeader("Verification engine", "Buyer onboarding and trade limits", "This model blocks risky buyers from large trades until KYC, bank checks, and history justify the order size.", renderRoleSwitcher())}
    <div class="buyer-list">
      ${buyers
        .map(
          (buyer) => `
          <article class="buyer-card">
            <div>
              <h4>${buyer.name}</h4>
              <p class="muted">${buyer.orders} completed orders | GST filings ${buyer.filings}/12 | ${buyer.disputes} dispute(s)</p>
              <span class="chip ${buyer.gst === "active" ? "green" : "red"}">GST ${buyer.gst}</span>
              <span class="chip ${buyer.pan === "verified" ? "green" : "amber"}">PAN ${buyer.pan}</span>
              <span class="chip ${buyer.bank === "verified" ? "green" : "amber"}">Bank ${buyer.bank}</span>
              <span class="chip blue">Limit ${formatLakh(buyer.limit)}</span>
            </div>
            <div class="score-ring" style="--score:${Math.round((buyer.score / 900) * 100)}"><span>${buyer.score}</span></div>
          </article>
        `,
        )
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Rules", "Score-based safeguards", "Edge cases are handled before the miller ships.")}
    <div class="status-row"><span>New buyer cap</span><strong>INR 5L</strong></div>
    <div class="status-row"><span>Minimum safe score</span><strong>650</strong></div>
    <div class="status-row"><span>Escrow requirement</span><strong>Always</strong></div>
    <div class="status-row"><span>Pending KYC</span><strong>Blocks high value</strong></div>
    <button class="primary-action full" data-simulate="verify-new">${icons.shield} Complete New Buyer KYC</button>
  `;
  sidePanel.querySelector("[data-simulate='verify-new']").addEventListener("click", () => {
    const buyer = buyers.find((item) => item.id === "buyer-new");
    buyer.pan = "verified";
    buyer.bank = "verified";
    buyer.score = 612;
    buyer.limit = 900000;
    showToast("Demo KYC completed. New buyer limit increased, but escrow remains mandatory.");
    renderVerification();
  });
}

function renderEscrow() {
  const order = selectedOrder();
  mainPanel.innerHTML = `
    ${panelHeader("Escrow state machine", "Funds move only through explicit triggers", "The prototype enforces no-dispatch-before-deposit, frozen disputes, refunds, and final payout release.", renderRoleSwitcher())}
    <div class="stepper">
      ${[
        ["Order accepted", "Buyer, specs, quantity, and price are locked into the digital contract."],
        ["Escrow requested", "Buyer must deposit full order value plus platform fee."],
        ["Funds locked", "Miller receives green signal and can dispatch."],
        ["Delivery confirmed", "GPS and camera proof start the 24-hour dispute window."],
        ["Release or freeze", "No dispute releases payout; dispute freezes escrow for lab outcome."],
      ]
        .map((step, index) => `<div class="step"><span class="chip green">Step ${index + 1}</span><h4>${step[0]}</h4><p class="muted">${step[1]}</p></div>`)
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Escrow controls", order.id, `${formatInr(orderAmount(order))} total order value`)}
    <div class="status-row"><span>Current status</span><strong>${statusLabel(order)}</strong></div>
    <div class="status-row"><span>Escrow state</span><strong>${order.escrow}</strong></div>
    <div class="action-grid">
      <button class="chip green" data-action="lock-escrow">Lock escrow</button>
      <button class="chip blue" data-action="release">Release payout</button>
      <button class="chip amber" data-action="refund">Refund buyer</button>
      <button class="chip red" data-action="cancel">Cancel stale order</button>
    </div>
  `;
  wireOrderActions(order);
}

function wireOrderActions(order) {
  sidePanel.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => runOrderAction(order, button.dataset.action));
  });
}

function runOrderAction(order, action) {
  if (action === "lock-escrow") {
    if (order.status === "released" || order.status === "cancelled") return showToast("Closed orders cannot be changed.");
    order.escrow = "locked";
    order.status = order.gps === "delivered" ? "delivered" : "escrow_locked";
    order.payout = "blocked_until_delivery";
    addAudit(order, "Escrow locked by buyer deposit");
    showToast("Escrow locked. Dispatch is now enabled.");
  }

  if (action === "release") {
    if (order.escrow !== "locked" && order.escrow !== "frozen") return showToast("Cannot release payout without locked escrow.");
    if (order.dispute !== "none" && order.lab === "pending") return showToast("Cannot release while lab report is pending.");
    order.status = "released";
    order.escrow = "released";
    order.payout = "released_to_miller";
    addAudit(order, "Payout released to miller");
    showToast("Payout released to miller account.");
  }

  if (action === "refund") {
    if (order.status === "released") return showToast("Released payouts cannot be refunded in the prototype.");
    order.status = "cancelled";
    order.escrow = "refunded";
    order.payout = "refunded_to_buyer";
    addAudit(order, "Escrow refunded to buyer");
    showToast("Escrow refunded and order closed.");
  }

  if (action === "cancel") {
    if (order.escrow === "locked" || order.escrow === "frozen") return showToast("Locked funds require refund, release, or dispute decision.");
    order.status = "cancelled";
    order.payout = "closed_without_shipment";
    addAudit(order, "Order cancelled before shipment");
    showToast("Order cancelled before shipment. Miller had no exposure.");
  }
  saveState();
  render();
}

function renderLogistics() {
  const order = selectedOrder();
  mainPanel.innerHTML = `
    ${panelHeader("GPS and proof of delivery", "Delivery validation prevents false claims", "The driver must use camera capture inside the buyer warehouse geofence. Gallery uploads and wrong-location photos are rejected.", renderRoleSwitcher())}
    <div class="timeline">
      ${[
        ["Truck assigned", "Vehicle HR-45-8872 | driver Karan | GPS link issued"],
        ["Loaded at mill", "Sealed bag photos attached to order evidence"],
        ["In transit", `ETA ${order.eta}`],
        ["Delivery proof", `Distance from warehouse: ${order.deliveryDistance ?? "not captured"} m | source: ${order.photoSource}`],
      ]
        .map((item) => `<div class="timeline-item"><div class="timeline-dot"></div><div><h4>${item[0]}</h4><div class="muted">${item[1]}</div></div></div>`)
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Driver app simulator", order.id, "Try valid and invalid proof states.")}
    <div class="action-grid">
      <button class="chip blue" data-logistics="dispatch">Dispatch truck</button>
      <button class="chip green" data-logistics="valid-photo">Valid delivery photo</button>
      <button class="chip red" data-logistics="gallery-photo">Gallery upload</button>
      <button class="chip red" data-logistics="wrong-location">Wrong location</button>
    </div>
    <div class="section-title">Validation result</div>
    ${edgeWarnings(order).map((warning) => `<div class="alert-row">${warning}</div>`).join("") || `<div class="alert-row good">Delivery proof can be accepted.</div>`}
  `;
  sidePanel.querySelectorAll("[data-logistics]").forEach((button) => {
    button.addEventListener("click", () => runLogisticsAction(order, button.dataset.logistics));
  });
}

function runLogisticsAction(order, action) {
  if (action === "dispatch") {
    if (order.escrow !== "locked") return showToast("Dispatch blocked: escrow is not locked.");
    order.status = "in_transit";
    order.gps = "in_transit";
    order.eta = "3 hr 20 min";
    addAudit(order, "Truck dispatched after escrow confirmation");
    showToast("Truck dispatched with GPS tracking.");
  }
  if (action === "valid-photo") {
    order.gps = "delivered";
    order.status = order.dispute === "none" ? "delivered" : "in_dispute";
    order.deliveryDistance = 78;
    order.photoSource = "camera";
    order.payout = order.dispute === "none" ? "ready_after_24h_window" : "frozen_for_lab";
    addAudit(order, "Delivery accepted by GPS geofence and camera proof");
    showToast("Valid delivery proof accepted. 24-hour dispute window started.");
  }
  if (action === "gallery-photo") {
    order.deliveryDistance = 78;
    order.photoSource = "gallery";
    order.status = "blocked";
    order.payout = "blocked_invalid_delivery_proof";
    addAudit(order, "Delivery proof rejected due to gallery upload");
    showToast("Rejected: driver must capture photo inside SafeDhaan app.");
  }
  if (action === "wrong-location") {
    order.deliveryDistance = 780;
    order.photoSource = "camera";
    order.status = "blocked";
    order.payout = "blocked_wrong_location";
    addAudit(order, "Delivery proof rejected due to warehouse geofence mismatch");
    showToast("Rejected: geo-tag is outside the 200 m warehouse geofence.");
  }
  saveState();
  render();
}

function renderDisputes() {
  const order = selectedOrder();
  mainPanel.innerHTML = `
    ${panelHeader("Dispute resolution", "Lab-backed quality workflow", "Quality disputes freeze escrow, preserve evidence, and apply clear payout rules from the business plan.", renderRoleSwitcher())}
    <div class="dispute-card">
      <span class="chip ${order.dispute === "none" ? "green" : "amber"}">${order.dispute === "none" ? "No active dispute" : "Dispute active"}</span>
      <h4>${order.id} quality case</h4>
      <p class="muted">Broken grain max 4%, moisture max 12%, sealed bags required for lab sample. Lab fee allocation depends on outcome.</p>
      <div class="action-grid">
        <button class="chip amber" data-dispute="raise">Raise dispute</button>
        <button class="chip green" data-dispute="spec-met">Lab: spec met</button>
        <button class="chip amber" data-dispute="minor">Lab: minor deviation</button>
        <button class="chip red" data-dispute="major">Lab: major deviation</button>
        <button class="chip red" data-dispute="destroyed">Evidence destroyed</button>
      </div>
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Outcome", order.id, "Payout logic applied to escrow.")}
    <div class="status-row"><span>Lab state</span><strong>${order.lab}</strong></div>
    <div class="status-row"><span>Escrow</span><strong>${order.escrow}</strong></div>
    <div class="status-row"><span>Payout state</span><strong>${order.payout}</strong></div>
    <div class="section-title">Latest audit</div>
    <div class="audit-list">${order.audit.slice(0, 6).map((item) => `<div>${item}</div>`).join("")}</div>
  `;
  mainPanel.querySelectorAll("[data-dispute]").forEach((button) => {
    button.addEventListener("click", () => runDisputeAction(order, button.dataset.dispute));
  });
}

function runDisputeAction(order, action) {
  if (action === "raise") {
    if (order.gps !== "delivered") return showToast("Buyer can raise quality dispute only after delivery proof is accepted.");
    order.dispute = "quality";
    order.status = "in_dispute";
    order.escrow = "frozen";
    order.lab = "pending";
    order.payout = "frozen_for_lab";
    addAudit(order, "Buyer raised quality dispute within 24-hour window");
    showToast("Dispute raised. Escrow frozen and lab case opened.");
  }
  if (action === "spec-met") {
    order.dispute = "resolved";
    order.lab = "spec_met";
    order.status = "released";
    order.escrow = "released";
    order.payout = "100_percent_released_to_miller";
    addAudit(order, "Lab confirmed specs met; buyer pays lab fee");
    showToast("Spec met. Full payout released to miller.");
  }
  if (action === "minor") {
    order.dispute = "resolved";
    order.lab = "minor_deviation";
    order.status = "released";
    order.escrow = "released";
    order.payout = "95_percent_released_5_percent_refunded";
    addAudit(order, "Minor deviation; proportional deduction applied");
    showToast("Minor deviation. 95% released, 5% refunded to buyer.");
  }
  if (action === "major") {
    order.dispute = "resolved";
    order.lab = "major_deviation";
    order.status = "released";
    order.escrow = "released";
    order.payout = "deduction_applied_by_algorithm";
    addAudit(order, "Major deviation; deduction and lab fee charged to miller");
    showToast("Major deviation. Deduction applied before payout.");
  }
  if (action === "destroyed") {
    order.sealedBags = false;
    order.dispute = "resolved";
    order.lab = "evidence_destroyed";
    order.status = "released";
    order.escrow = "released";
    order.payout = "released_to_miller_bad_faith_buyer";
    addAudit(order, "Buyer destroyed sample evidence; dispute resolved for miller");
    showToast("Evidence destroyed. Escrow released to miller.");
  }
  saveState();
  render();
}

function renderTools() {
  const calc = state.calculator;
  const monthlyValue = calc.monthlyTonnes * calc.valuePerTonne;
  const workingCapitalCost = monthlyValue * (calc.delayDays / 365) * (calc.interestRate / 100);
  const defaultLoss = monthlyValue * (calc.defaultRate / 100);
  const safedhaanCost = monthlyValue * (calc.safedhaanFee / 100);
  const estimatedSavings = Math.max(0, workingCapitalCost + defaultLoss - safedhaanCost);
  const order = selectedOrder();
  const buyer = buyerFor(order);

  mainPanel.innerHTML = `
    ${panelHeader("Miller tools", "Show the value in one visit", "Use this during a mill visit to estimate trapped cash, default exposure, and SafeDhaan fee comparison.")}
    <form class="tool-form" id="calculatorForm">
      <label>
        Monthly rice volume, tonnes
        <input name="monthlyTonnes" type="number" min="1" value="${calc.monthlyTonnes}" />
      </label>
      <label>
        Average sale value per tonne
        <input name="valuePerTonne" type="number" min="10000" value="${calc.valuePerTonne}" />
      </label>
      <label>
        Current payment delay, days
        <input name="delayDays" type="number" min="1" value="${calc.delayDays}" />
      </label>
      <label>
        Borrowing interest rate, %
        <input name="interestRate" type="number" min="0" step="0.1" value="${calc.interestRate}" />
      </label>
      <label>
        Expected default/deduction risk, %
        <input name="defaultRate" type="number" min="0" step="0.1" value="${calc.defaultRate}" />
      </label>
      <label>
        SafeDhaan fee, %
        <input name="safedhaanFee" type="number" min="0" step="0.1" value="${calc.safedhaanFee}" />
      </label>
    </form>
    <div class="stats-grid">
      <div class="stat"><strong>${formatLakh(monthlyValue)}</strong><span>monthly trade value</span></div>
      <div class="stat"><strong>${formatLakh(workingCapitalCost)}</strong><span>delay financing cost</span></div>
      <div class="stat"><strong>${formatLakh(estimatedSavings)}</strong><span>estimated monthly saving</span></div>
    </div>
    <div class="document-preview" id="summaryText">
      <strong>SafeDhaan Protected Order Summary</strong>
      <span>Order: ${order.id}</span>
      <span>Buyer: ${buyer.name} | Score: ${buyer.score}/900</span>
      <span>Miller: ${order.miller}</span>
      <span>Grade: ${order.grade} | Quantity: ${order.quantity} tonnes</span>
      <span>Value: ${formatInr(orderAmount(order))}</span>
      <span>Status: ${statusLabel(order)} | Escrow: ${order.escrow} | GPS: ${order.gps}</span>
      <span>Rule: no dispatch before escrow, lab-backed dispute decision, full audit trail.</span>
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Sales helper", "Ready-to-use proof", "Works offline after first load and does not expose private secrets.")}
    <button class="primary-action full" id="copySummary">${icons.shield} Copy Order Summary</button>
    <button class="chip full-width" id="printPage">Print / Save PDF</button>
    <div class="section-title">Hindi pitch</div>
    <div class="script-box">Namaste sir. SafeDhaan mein buyer pehle paisa safe escrow account mein lock karta hai. Aap tabhi rice bhejte ho jab dashboard green signal deta hai. Delivery GPS se confirm hoti hai, aur dispute aaye toh NABL lab decision deta hai.</div>
    <div class="section-title">Why people use it</div>
    <div class="status-row"><span>Payment chase reduced</span><strong>Yes</strong></div>
    <div class="status-row"><span>Buyer trust visible</span><strong>Score</strong></div>
    <div class="status-row"><span>Quality fight handled</span><strong>Lab</strong></div>
  `;

  mainPanel.querySelector("#calculatorForm").addEventListener("change", (event) => {
    const field = event.target.name;
    state.calculator[field] = Number(event.target.value || 0);
    saveState();
    renderTools();
  });
  sidePanel.querySelector("#copySummary").addEventListener("click", () => {
    const text = mainPanel.querySelector("#summaryText").innerText;
    navigator.clipboard?.writeText(text);
    showToast("Order summary copied for WhatsApp, email, or a sales follow-up.");
  });
  sidePanel.querySelector("#printPage").addEventListener("click", () => window.print());
}

function renderPilot() {
  mainPanel.innerHTML = `
    ${panelHeader("Pilot CRM", "Manage first mills without paid software", "Track prospects, onboarding stage, pain point, and next action directly in the browser.")}
    <form class="tool-form compact" id="leadForm">
      <label>Mill name<input name="mill" required placeholder="Example Rice Mill" /></label>
      <label>Owner<input name="owner" required placeholder="Owner name" /></label>
      <label>Phone<input name="phone" required placeholder="Masked or real local only" /></label>
      <label>City<input name="city" required placeholder="Karnal" /></label>
      <label>
        Stage
        <select name="stage">
          <option>new</option>
          <option>interested</option>
          <option>training</option>
          <option>pilot-ready</option>
          <option>active</option>
        </select>
      </label>
      <label>Pain point<input name="pain" placeholder="Payment delay, deduction, buyer fraud" /></label>
      <button class="primary-action full" type="submit">${icons.plus} Add Mill</button>
    </form>
    <div class="buyer-list">
      ${state.pilotLeads
        .map(
          (lead) => `
          <article class="buyer-card">
            <div>
              <h4>${lead.mill}</h4>
              <p class="muted">${lead.owner} | ${lead.phone} | ${lead.city}</p>
              <span class="chip blue">${lead.stage}</span>
              <span class="chip">${lead.pain || "No pain point logged"}</span>
            </div>
            <button class="chip green" data-advance-lead="${lead.id}">Advance</button>
          </article>
        `,
        )
        .join("")}
    </div>
  `;

  const stageCounts = state.pilotLeads.reduce((acc, lead) => {
    acc[lead.stage] = (acc[lead.stage] || 0) + 1;
    return acc;
  }, {});

  sidePanel.innerHTML = `
    ${panelHeader("Pilot funnel", "Zero-cost launch tracker", "Use masked phone numbers in public demos. Keep real contacts private.")}
    <div class="status-row"><span>Total mills</span><strong>${state.pilotLeads.length}</strong></div>
    <div class="status-row"><span>Interested</span><strong>${stageCounts.interested || 0}</strong></div>
    <div class="status-row"><span>Training</span><strong>${stageCounts.training || 0}</strong></div>
    <div class="status-row"><span>Pilot-ready</span><strong>${stageCounts["pilot-ready"] || 0}</strong></div>
    <div class="section-title">Onboarding checklist</div>
    ${["Owner phone verified", "GST/FSSAI collected", "Bank details verified", "First buyer mapped", "Escrow demo completed", "Support contact saved"]
      .map((item) => `<label class="check-row"><input type="checkbox" /> ${item}</label>`)
      .join("")}
  `;

  mainPanel.querySelector("#leadForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    state.pilotLeads.unshift({
      id: `lead-${Date.now()}`,
      mill: formData.get("mill"),
      owner: formData.get("owner"),
      phone: formData.get("phone"),
      city: formData.get("city"),
      stage: formData.get("stage"),
      pain: formData.get("pain"),
    });
    saveState();
    showToast("Mill added to pilot CRM.");
    renderPilot();
  });

  mainPanel.querySelectorAll("[data-advance-lead]").forEach((button) => {
    button.addEventListener("click", () => {
      const stages = ["new", "interested", "training", "pilot-ready", "active"];
      const lead = state.pilotLeads.find((item) => item.id === button.dataset.advanceLead);
      const nextStage = stages[Math.min(stages.indexOf(lead.stage) + 1, stages.length - 1)];
      lead.stage = nextStage;
      saveState();
      showToast(`${lead.mill} moved to ${nextStage}.`);
      renderPilot();
    });
  });
}

function renderGuide() {
  const journeys = [
    ["Miller", "Check buyer score, accept only safe orders, wait for escrow lock, dispatch with GPS, receive release after delivery or lab outcome."],
    ["Buyer", "Create order, deposit into escrow, track shipment, raise dispute only inside the delivery window with clear reason."],
    ["Driver", "Start trip, keep GPS active, capture live delivery photo inside warehouse geofence, never upload from gallery."],
    ["Ops", "Watch blocked orders, resolve stuck escrow states, assign labs, document every manual override."],
  ];

  mainPanel.innerHTML = `
    ${panelHeader("Product guide", "How to use SafeDhaan in the field", "A guided operating manual is built into the app so new millers, buyers, and support agents can understand the flow without training software.")}
    <div class="guide-grid">
      ${journeys
        .map(
          ([title, copy], index) => `
          <article class="guide-card">
            <span class="chip green">Path ${index + 1}</span>
            <h4>${title}</h4>
            <p class="muted">${copy}</p>
          </article>
        `,
        )
        .join("")}
    </div>
    <div class="section-title">End-to-end walkthrough</div>
    <div class="stepper">
      ${[
        ["1", "Create order", "Buyer selects miller, rice grade, quantity, price, and delivery address."],
        ["2", "Risk check", "SafeDhaan checks buyer score, KYC, bank status, and order limit."],
        ["3", "Escrow lock", "Miller sees green signal only after funds are locked."],
        ["4", "GPS dispatch", "Driver records loading and delivery proof with location checks."],
        ["5", "Dispute or release", "No dispute means payout release; dispute means lab-backed decision."],
      ]
        .map(([num, title, copy]) => `<div class="step"><span class="chip blue">Step ${num}</span><h4>${title}</h4><p class="muted">${copy}</p></div>`)
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Quick start", "3-minute demo path", "Use this sequence when showing SafeDhaan to a miller or investor.")}
    <button class="chip full-width" data-jump="dashboard">1. Open command center</button>
    <button class="chip full-width" data-jump="verification">2. Show buyer score</button>
    <button class="chip full-width" data-jump="escrow">3. Lock escrow</button>
    <button class="chip full-width" data-jump="logistics">4. Validate delivery</button>
    <button class="chip full-width" data-jump="disputes">5. Resolve dispute</button>
    <button class="primary-action full" id="restartTour">${icons.book} Restart Tour</button>
    <div class="section-title">FAQ</div>
    <div class="faq-list">
      <details open><summary>Can this run free?</summary><p>Yes. The demo is static and can run on GitHub Pages without paid services.</p></details>
      <details><summary>Is real money moving?</summary><p>No. Escrow is simulated until Cashfree or Razorpay sandbox keys are connected.</p></details>
      <details><summary>Can real contacts be stored here?</summary><p>For public demos, keep contacts masked. Use a secure backend before storing real KYC or bank data.</p></details>
    </div>
  `;

  sidePanel.querySelectorAll("[data-jump]").forEach((button) => {
    button.addEventListener("click", () => setScreen(button.dataset.jump));
  });
  sidePanel.querySelector("#restartTour").addEventListener("click", () => showOnboarding(true));
}

function renderTrust() {
  mainPanel.innerHTML = `
    ${panelHeader("Trust kit", "Market-ready credibility layer", "These are the promises SafeDhaan must communicate clearly before people trust it with high-value rice trades.")}
    <div class="trust-grid">
      ${[
        ["Escrow-first", "No dispatch before buyer funds are locked with a payment partner."],
        ["Verified buyers", "Buyer score combines KYC, GST filing behavior, bank status, and platform history."],
        ["Neutral delivery proof", "GPS plus camera-only geo proof reduces false delivery claims."],
        ["Lab-backed disputes", "NABL-style lab reports decide quality disputes instead of pressure or guesswork."],
        ["Audit trail", "Every important action creates a timestamped record."],
        ["Privacy discipline", "Secrets, bank details, KYC files, and real contacts stay out of public code."],
      ]
        .map(([title, copy]) => `<article class="guide-card"><h4>${title}</h4><p class="muted">${copy}</p></article>`)
        .join("")}
    </div>
    <div class="section-title">Public pilot promise</div>
    <div class="document-preview">
      <strong>SafeDhaan protects rice trades before shipment.</strong>
      <span>Buyers are checked, funds are locked, trucks are tracked, and quality disputes follow a documented lab process.</span>
      <span>Pilot version is for workflow validation. Real payments require licensed escrow/payment integration before live trade use.</span>
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Readiness score", "Market checklist", "The app is ready for public demo and pilot conversations, not live financial settlement yet.")}
    <div class="status-row"><span>Public demo</span><strong class="ok-text">Ready</strong></div>
    <div class="status-row"><span>Mobile install</span><strong class="ok-text">Ready</strong></div>
    <div class="status-row"><span>Offline field demo</span><strong class="ok-text">Ready</strong></div>
    <div class="status-row"><span>Real escrow</span><strong class="bad-text">Missing</strong></div>
    <div class="status-row"><span>Secure backend</span><strong class="bad-text">Missing</strong></div>
    <div class="status-row"><span>Legal policy set</span><strong class="bad-text">Missing</strong></div>
    <div class="section-title">Founder note</div>
    <div class="script-box">Do not promise real payment protection until the escrow partner, legal terms, and backend audit controls are live.</div>
  `;
}

function renderOps() {
  const order = selectedOrder();
  const checklist = [
    ["No escrow, no dispatch", order.escrow === "locked" || order.escrow === "frozen" || order.status === "cancelled"],
    ["Buyer limit enforced", orderAmount(order) <= buyerFor(order).limit],
    ["GPS geofence checked", order.deliveryDistance === null || order.deliveryDistance <= 200],
    ["Camera-only proof", order.photoSource !== "gallery"],
    ["Dispute evidence preserved", order.dispute === "none" || order.sealedBags || order.payout.includes("miller")],
    ["Audit trail retained", order.audit.length > 0],
  ];

  mainPanel.innerHTML = `
    ${panelHeader("Operations readiness", "Edge-case control room", "This view makes the hidden business rules visible before deployment.", renderRoleSwitcher())}
    <div class="order-list">${renderOrderRows()}</div>
    <div class="section-title">Selected order audit trail</div>
    <div class="audit-list">${order.audit.map((item) => `<div>${item}</div>`).join("")}</div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Deployment checklist", "Working model coverage", "These are the cases the prototype already handles.")}
    ${checklist.map(([label, pass]) => `<div class="status-row"><span>${label}</span><strong class="${pass ? "ok-text" : "bad-text"}">${pass ? "PASS" : "CHECK"}</strong></div>`).join("")}
    <button class="primary-action full" id="resetDemo">${icons.ops} Reset Demo Data</button>
  `;
  wireOrderSelectors();
  sidePanel.querySelector("#resetDemo").addEventListener("click", () => {
    localStorage.removeItem("safedhaan-state-v2");
    location.reload();
  });
}

function renderScreen() {
  const renderers = {
    dashboard: renderDashboard,
    verification: renderVerification,
    escrow: renderEscrow,
    logistics: renderLogistics,
    disputes: renderDisputes,
    tools: renderTools,
    pilot: renderPilot,
    guide: renderGuide,
    trust: renderTrust,
    ops: renderOps,
  };
  renderers[state.screen]();
}

function updateFormTotal() {
  const quantity = Number(form.elements.quantity.value || 0);
  const price = Number(form.elements.price.value || 0);
  document.querySelector("#formTotal").textContent = formatInr(quantity * price);
}

function populateBuyerOptions() {
  form.elements.buyer.innerHTML = buyers.map((buyer) => `<option value="${buyer.id}">${buyer.name}</option>`).join("");
}

document.querySelector("#themeToggle").addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = isDark ? "" : "dark";
});

document.querySelector("#newOrderButton").addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
});

document.querySelector("#closeModal").addEventListener("click", () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }
});

form.addEventListener("input", updateFormTotal);
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const quantity = Number(form.elements.quantity.value || 0);
  const price = Number(form.elements.price.value || 0);
  const buyer = buyers.find((item) => item.id === form.elements.buyer.value);
  const order = {
    id: `SD-260430-${String(state.orders.length + 1).padStart(3, "0")}`,
    buyerId: buyer.id,
    miller: "Pilot Miller",
    grade: form.elements.grade.value,
    quantity,
    price,
    status: quantity * price > buyer.limit || buyer.bank !== "verified" || buyer.pan !== "verified" ? "blocked" : "awaiting_escrow",
    escrow: "awaiting",
    gps: "not_started",
    dispute: "none",
    payout: "blocked_no_escrow",
    eta: "not scheduled",
    deliveryDistance: null,
    photoSource: "none",
    sealedBags: true,
    lab: "none",
    createdAt: "2026-04-30",
    audit: ["Order created from SafeDhaan prototype"],
  };
  if (order.status === "blocked") {
    order.audit.unshift("Risk engine blocked order because buyer limit or KYC rule failed");
  }
  state.orders.unshift(order);
  state.selectedOrderId = order.id;
  saveState();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  showToast(order.status === "blocked" ? "Order created but blocked by risk engine." : "Escrow request created. Buyer must deposit before dispatch.");
  render();
});

populateBuyerOptions();
renderIcons();
updateFormTotal();
render();
showOnboarding();
