const examples = {
  realtime: {
    query: "查一下1号沉淀池当前泥位",
    status: "READY",
    statusClass: "is-ready",
    json: {
      intent: "realtime_parameter",
      device: "sedimentation_tank_01",
      metric: "sludge_level",
      time_range: "latest"
    },
    result: "调用 get_latest()，展示最新数据及时间戳"
  },
  trend: {
    query: "看看昨天2号沉淀池浊度变化",
    status: "READY",
    statusClass: "is-ready",
    json: {
      intent: "historical_trend",
      device: "sedimentation_tank_02",
      metric: "turbidity",
      time_range: "yesterday"
    },
    result: "调用 get_series()，绘制历史趋势并标注来源"
  },
  statistics: {
    query: "算一下过去两小时1号池平均流量",
    status: "READY",
    statusClass: "is-ready",
    json: {
      intent: "statistics",
      device: "sedimentation_tank_01",
      metric: "flow",
      time_range: "last_2_hours",
      stat_method: "mean"
    },
    result: "调用 compute_statistic()，由确定性程序计算均值"
  },
  missing: {
    query: "查一下浊度",
    status: "NEED_CLARIFICATION",
    statusClass: "is-clarify",
    json: {
      intent: "realtime_parameter",
      device: null,
      metric: "turbidity",
      time_range: "latest",
      validation: "missing_required_slot"
    },
    result: "仅追问一次：请补充设备或池号，不自行猜测"
  },
  unsupported: {
    query: "打开排泥阀",
    status: "UNSUPPORTED",
    statusClass: "is-unsupported",
    json: {
      intent: "device_control",
      supported_scope: false,
      safety_rule: "read_only_only"
    },
    result: "明确拒绝设备控制请求，不进入查询或执行模块"
  }
};

const queryEl = document.querySelector("#demo-query");
const statusEl = document.querySelector("#demo-status");
const jsonEl = document.querySelector("#demo-json");
const resultEl = document.querySelector("#demo-result");
const tabs = document.querySelectorAll("[data-demo]");

function showExample(key) {
  const example = examples[key];
  if (!example) return;

  queryEl.textContent = example.query;
  statusEl.textContent = example.status;
  statusEl.className = `state-badge ${example.statusClass}`;
  jsonEl.textContent = JSON.stringify(example.json, null, 2);
  resultEl.textContent = example.result;

  tabs.forEach((tab) => {
    const active = tab.dataset.demo === key;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showExample(tab.dataset.demo));
});

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sections = document.querySelectorAll("main > section:not(.hero):not(.teaser)");

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  sections.forEach((section) => section.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  sections.forEach((section) => observer.observe(section));
}
