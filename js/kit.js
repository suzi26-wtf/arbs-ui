/* ARBS UI — Vanilla Glass HUD Kit Script */
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);

  function toast(msg) {
    const container = $("#toasts");
    if (!container) return;
    const d = document.createElement("div");
    d.className = "glass";
    d.textContent = msg;
    container.append(d);
    setTimeout(() => d.remove(), 2800);
  }

  function setValue(v) {
    $$("[data-value]").forEach((e) => e.style.setProperty("--v", v + "%"));
    const pct = $("#pct");
    if (pct) pct.textContent = v + "%";
    const hp = $("#hp i");
    if (hp) hp.style.background = v < 30 ? "#ff4d6d" : v < 60 ? "#ffc14d" : "#5dffa0";
    const slider = $("#slider");
    if (slider) slider.value = String(v);
  }

  function showLoader() {
    const l = $("#loader");
    if (!l) return;
    l.hidden = false;
    setTimeout(() => { l.hidden = true; }, 2000);
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.matches(".btn")) {
      const r = b.getBoundingClientRect();
      const s = document.createElement("span");
      s.className = "ripple";
      s.style.left = e.clientX - r.left + "px";
      s.style.top = e.clientY - r.top + "px";
      b.append(s);
      setTimeout(() => s.remove(), 600);
    }
    const d = b.dataset;
    if (d.open) {
      const dlg = $("#" + d.open);
      if (dlg && typeof dlg.showModal === "function") dlg.showModal();
    }
    if (d.toast) toast(d.toast);
    if (d.tab) {
      b.parentElement.querySelectorAll("button").forEach((x) => x.classList.toggle("on", x === b));
      const p = $("#page");
      if (p) {
        p.textContent = d.tab + " view";
        p.classList.remove("page");
        void p.offsetWidth;
        p.classList.add("page");
      }
    }
    if (d.act === "load") showLoader();
    if (d.act === "bg") document.body.dataset.bg = String((+(document.body.dataset.bg || 0) + 1) % 3);
  });

  const slider = $("#slider");
  if (slider) slider.oninput = (e) => setValue(+e.target.value);

  const blur = $("#blur");
  if (blur) {
    blur.oninput = (e) => {
      document.documentElement.style.setProperty("--hud-blur", `${e.target.value}px`);
    };
  }

  const search = $("#search");
  if (search) {
    search.oninput = (e) => {
      const q = e.target.value.toLowerCase();
      $$("#hud-panels section.panel").forEach((p) => {
        const title = p.querySelector("h2")?.textContent?.toLowerCase() ?? "";
        p.hidden = !title.includes(q);
      });
    };
  }

  const off = $("#off");
  if (off) {
    off.onchange = (e) => $$(".demo").forEach((b) => { b.disabled = e.target.checked; });
  }

  if (slider) setValue(70);

  window.ArbsHUD = { toast, setValue, showLoader };
})();
