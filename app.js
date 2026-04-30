const icons = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="8" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="15" width="7" height="6" rx="1"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-5"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10 17H6V5h11v12h-2"/><path d="M17 8h3l2 4v5h-2"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg>`,
  scale: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="m16 16 3-8 3 8c-.9 1.3-5.1 1.3-6 0Z"/><path d="m2 16 3-8 3 8c-.9 1.3-5.1 1.3-6 0Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 8h18"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  theme: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 3a6 6 0 0 0 9 7.5A9 9 0 1 1 12 3Z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
};

const screens = [
  { id: "dashboard", label: "Miller Dashboard", icon: "dashboard" },
  { id: "verification", label: "Buyer Verification", icon: "shield" },
  { id: "escrow", label: "Escrow Flow", icon: "lock" },
  { id: "logistics", label: "GPS Tracking", icon: "truck" },
  { id: "disputes", label: "Disputes", icon: "scale" },
];

const orders = [
  {
    buyer: "Ramesh Traders Pvt Ltd",
    grade: "1121 Basmati Steam",
    score: 742,
    amount: "₹16.5L",
    quantity: "30 tonnes",
    status: "Funds locked",
    tone: "green",
  },
  {
    buyer: "Delhi Premium Exports",
    grade: "Pusa Basmati Raw",
    score: 681,
    amount: "₹8.4L",
    quantity: "14 tonnes",
    status: "Awaiting escrow",
    tone: "amber",
  },
  {
    buyer: "KR Agro Wholesale",
    grade: "PR-11 Sella",
    score: 818,
    amount: "₹22.0L",
    quantity: "40 tonnes",
    status: "In transit",
    tone: "blue",
  },
];

const state = {
  screen: "dashboard",
};

const navList = document.querySelector("#navList");
const mainPanel = document.querySelector("#mainPanel");
const sidePanel = document.querySelector("#sidePanel");
const screenTitle = document.querySelector("#screenTitle");
const modal = document.querySelector("#orderModal");
const form = document.querySelector("#orderForm");

function rupeeLakh(value) {
  return `₹${(value / 100000).toFixed(2)} lakh`;
}

function renderIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || "";
  });
}

function setScreen(screen) {
  state.screen = screen;
  const selected = screens.find((item) => item.id === screen);
  screenTitle.textContent = selected.label;
  renderNav();
  renderScreen();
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

function renderDashboard() {
  mainPanel.innerHTML = `
    ${panelHeader("Today", "Incoming protected orders", "Miller sees verified demand and ships only after escrow turns green.")}
    <div class="stats-grid">
      <div class="stat"><strong>₹46.9L</strong><span>open order value</span></div>
      <div class="stat"><strong>3</strong><span>orders needing action</span></div>
      <div class="stat"><strong>4 days</strong><span>average collection time</span></div>
    </div>
    <div class="order-list">
      ${orders
        .map(
          (order) => `
            <article class="order-row">
              <div>
                <h4>${order.buyer}</h4>
                <div class="muted">${order.grade} · ${order.quantity} · Buyer score ${order.score}/900</div>
              </div>
              <div class="order-actions">
                <span class="chip ${order.tone}">${order.status}</span>
                <span class="chip">${order.amount}</span>
                <button class="chip">Review</button>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Safety net", "Order release checklist", "Every step creates evidence before payout.")}
    <div class="status-row"><span>GST and PAN verified</span><strong>Done</strong></div>
    <div class="status-row"><span>Escrow deposit received</span><strong>₹16.5L</strong></div>
    <div class="status-row"><span>GPS link shared</span><strong>Live</strong></div>
    <div class="status-row"><span>Dispute window</span><strong>24 hr</strong></div>
    <div class="progress-track" aria-label="Order completion"><div class="progress-fill" style="width: 72%"></div></div>
  `;
}

function renderVerification() {
  mainPanel.innerHTML = `
    ${panelHeader("Verification engine", "Trade-specific buyer score", "SafeDhaan scores buyers with documents, GST behavior, bank checks, and platform history.")}
    <div class="buyer-list">
      ${[
        ["Ramesh Traders Pvt Ltd", 742, "87 completed orders · average payment 6 days"],
        ["Delhi Premium Exports", 681, "New to Karnal route · GST filed 11/12 months"],
        ["KR Agro Wholesale", 818, "152 completed orders · no active disputes"],
      ]
        .map(
          ([name, score, note]) => `
          <article class="buyer-card">
            <div>
              <h4>${name}</h4>
              <p class="muted">${note}</p>
              <span class="chip green">GST active</span>
              <span class="chip green">PAN verified</span>
              <span class="chip blue">Bank confirmed</span>
            </div>
            <div class="score-ring" style="--score:${Math.round((score / 900) * 100)}"><span>${score}</span></div>
          </article>
        `,
        )
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Score model", "What affects limits", "New buyers can trade, but start with smaller order caps.")}
    <div class="risk-list">
      <div class="risk-row"><span>GST filing regularity</span><strong>300 pts</strong></div>
      <div class="risk-row"><span>Platform payment history</span><strong>400 pts</strong></div>
      <div class="risk-row"><span>Document completeness</span><strong>100 pts</strong></div>
      <div class="risk-row"><span>Years in business</span><strong>100 pts</strong></div>
    </div>
  `;
}

function renderEscrow() {
  mainPanel.innerHTML = `
    ${panelHeader("Escrow system", "No deposit, no dispatch", "The miller gets a green shipment signal only after buyer funds are locked.")}
    <div class="stepper">
      ${[
        ["1", "Buyer places order", "30 tonnes @ ₹55,000 per tonne."],
        ["2", "Miller accepts", "Buyer score and specs are reviewed before acceptance."],
        ["3", "Funds locked", "₹16.5 lakh plus fee lands in escrow partner trust account."],
        ["4", "Shipment enabled", "Dispatch note and GPS trip are generated."],
        ["5", "Auto-release", "Funds release after delivery plus 24-hour dispute window."],
      ]
        .map(
          ([num, title, copy]) => `
          <div class="step">
            <span class="chip green">Step ${num}</span>
            <h4>${title}</h4>
            <p class="muted">${copy}</p>
          </div>
        `,
        )
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Live escrow", "Ramesh Traders order", "A prototype of the payment state a miller would trust.")}
    <div class="metric-grid">
      <div class="metric-card"><strong>₹16.5L</strong><span>locked</span></div>
      <div class="metric-card"><strong>0.5%</strong><span>fee</span></div>
      <div class="metric-card"><strong>2 hr</strong><span>release ETA</span></div>
    </div>
    <button class="primary-action full" id="simulateRelease">${icons.lock} Simulate Release</button>
  `;
  sidePanel.querySelector("#simulateRelease").addEventListener("click", () => showToast("Escrow released to miller account. Transaction fee retained by SafeDhaan."));
}

function renderLogistics() {
  mainPanel.innerHTML = `
    ${panelHeader("GPS delivery proof", "Trip HY26-1121 is live", "Buyer and miller share a neutral logistics trail with geo-tagged unloading proof.")}
    <div class="timeline">
      ${[
        ["Truck assigned", "HR-45-8872 · BlackBuck partner · driver Karan"],
        ["Loaded at mill", "30 tonnes sealed bags photographed at Karnal"],
        ["In transit", "Passing Panipat · ETA 3 hr 20 min"],
        ["Delivery proof pending", "Driver must capture warehouse gate photo inside 200 m radius"],
      ]
        .map(
          ([title, copy]) => `
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div><h4>${title}</h4><div class="muted">${copy}</div></div>
          </div>
        `,
        )
        .join("")}
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Route guardrails", "Fraud checks", "The driver app blocks gallery uploads and validates timestamp plus location.")}
    <div class="status-row"><span>Warehouse geofence</span><strong>200 m</strong></div>
    <div class="status-row"><span>Photo source</span><strong>Camera only</strong></div>
    <div class="status-row"><span>Random audit calls</span><strong>5%</strong></div>
    <div class="status-row"><span>Transit status</span><strong>On time</strong></div>
  `;
}

function renderDisputes() {
  mainPanel.innerHTML = `
    ${panelHeader("Quality dispute workflow", "Resolve in days, not years", "Buyer complaints become structured lab cases tied to original order specs.")}
    <div class="dispute-card">
      <span class="chip amber">Open sample request</span>
      <h4>Buyer claims broken grains above 4%</h4>
      <p class="muted">Miller rejected deduction. NABL lab dispatch is due within 24 hours. Escrow stays frozen until report upload.</p>
      <div class="order-actions">
        <button class="chip green" id="labPass">Lab: Spec met</button>
        <button class="chip red" id="labFail">Lab: Major deviation</button>
      </div>
    </div>
  `;

  sidePanel.innerHTML = `
    ${panelHeader("Decision rules", "Escrow outcome", "SafeDhaan applies the report automatically.")}
    <div class="status-row"><span>Spec met</span><strong>100% release</strong></div>
    <div class="status-row"><span>Minor deviation</span><strong>90-99%</strong></div>
    <div class="status-row"><span>Major deviation</span><strong>Deducted</strong></div>
    <div class="status-row"><span>Evidence destroyed</span><strong>Miller wins</strong></div>
  `;

  mainPanel.querySelector("#labPass").addEventListener("click", () => showToast("Lab report meets order specs. Full escrow released to the miller."));
  mainPanel.querySelector("#labFail").addEventListener("click", () => showToast("Deviation confirmed. Deduction calculated and balance released."));
}

function renderScreen() {
  const renderers = {
    dashboard: renderDashboard,
    verification: renderVerification,
    escrow: renderEscrow,
    logistics: renderLogistics,
    disputes: renderDisputes,
  };
  renderers[state.screen]();
  renderIcons();
}

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.append(toast);
  setTimeout(() => toast.remove(), 3200);
}

function updateFormTotal() {
  const quantity = Number(form.elements.quantity.value || 0);
  const price = Number(form.elements.price.value || 0);
  document.querySelector("#formTotal").textContent = rupeeLakh(quantity * price);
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
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  showToast("Escrow request sent. Order stays blocked until buyer deposit is confirmed.");
});

renderIcons();
updateFormTotal();
setScreen("dashboard");
