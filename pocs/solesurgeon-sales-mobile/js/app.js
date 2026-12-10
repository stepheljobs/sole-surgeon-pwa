/* Sole Surgeon Sales Module POC - app runtime.
   Mirrors the real PWA behaviour from docs/100-userflows-v1.1.0.md:
   catalog, search, order builder, customer form, summary, submit, confirmation, recovery. */
(function () {
  var S = window.POCStore;
  var DRAFT_KEY = "ss-poc-draft-v1";

  var I18N = {
    en: { hello: "Hello there!", fill: "Please fill in this form. Thank you so much", plist: "Product list", pinfo: "Product info", nomatch: "No items match", custinfo: "Customer information", fullname: "Full name", phone: "Phone number", email: "Email", notes: "Notes", summary: "Order summary", total: "Total price", submit: "Submit", search: "ID / Product name" },
    fil: { hello: "Kumusta!", fill: "Pakipunan ang form na ito. Maraming salamat po", plist: "Listahan ng produkto", pinfo: "Impormasyon ng produkto", nomatch: "Walang katugmang item", custinfo: "Impormasyon ng customer", fullname: "Buong pangalan", phone: "Numero ng telepono", email: "Email", notes: "Mga tala", summary: "Buod ng order", total: "Kabuuang presyo", submit: "Ipadala", search: "ID / Pangalan ng produkto" }
  };

  var state = {
    cart: {},
    details: { name: "", phone: "", email: "", notes: "" },
    lang: "en",
    query: "",
    catalogReady: false,
    submitting: false,
    idemKey: null,
    touched: {},
    tried: false
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var peso = function (n) { return "\u20B1" + Number(n).toLocaleString("en-PH"); };
  var esc = function (t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var ic = function (d) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + d + "</svg>"; };
  var ICON = { plus: ic('<path d="M12 5v14M5 12h14"/>'), minus: ic('<path d="M5 12h14"/>'), trash: ic('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'), alert: ic('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>') };

  /* ---------- persistence (device draft, journey 4) ---------- */
  function saveDraft() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ cart: state.cart, details: state.details, idemKey: state.idemKey })); } catch (e) {}
  }
  function loadDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      if (d) { state.cart = d.cart || {}; state.details = d.details || state.details; state.idemKey = d.idemKey || null; }
    } catch (e) {}
  }
  function clearDraft() { try { localStorage.removeItem(DRAFT_KEY); } catch (e) {} }

  /* ---------- derived ---------- */
  function cartLines() {
    return Object.keys(state.cart).map(function (id) {
      var it = S.getItem(id);
      return it ? { item: it, qty: state.cart[id], total: it.price * state.cart[id] } : null;
    }).filter(Boolean);
  }
  function cartTotal() { return cartLines().reduce(function (a, l) { return a + l.total; }, 0); }
  function cartCount() { return cartLines().reduce(function (a, l) { return a + l.qty; }, 0); }
  function hasUnavailable() { return cartLines().some(function (l) { return !l.item.active; }); }

  /* ---------- validation ---------- */
  function normPhone(v) { return String(v).replace(/[\s\-()]/g, ""); }
  var rules = {
    name: function (v) { return v.trim().length >= 2; },
    phone: function (v) { return /^(09\d{9}|\+639\d{9})$/.test(normPhone(v)); },
    email: function (v) { return v.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); }
  };
  function fieldOk(name) { return rules[name] ? rules[name](state.details[name]) : true; }
  function formOk() { return fieldOk("name") && fieldOk("phone") && fieldOk("email"); }
  function showFieldState(name) {
    var wrap = $('[data-field="' + name + '"]');
    if (!wrap || !rules[name]) return;
    var show = (state.touched[name] || state.tried) && !fieldOk(name);
    wrap.classList.toggle("invalid", show);
  }

  /* ---------- rendering ---------- */
  function renderCatalog() {
    var list = $("#productList");
    if (!state.catalogReady) {
      list.innerHTML = '<li class="skeleton"></li><li class="skeleton"></li><li class="skeleton"></li>';
      $("#noMatch").hidden = true;
      return;
    }
    var q = state.query.trim().toLowerCase();
    var rows = S.catalog.filter(function (it) {
      var inCart = !!state.cart[it.id];
      if (!it.active && !inCart) return false;
      return !q || it.id.toLowerCase().indexOf(q) > -1 || it.name.toLowerCase().indexOf(q) > -1;
    });
    $("#noMatch").hidden = rows.length > 0;
    list.innerHTML = rows.map(function (it) {
      var qty = state.cart[it.id] || 0;
      var action = !it.active
        ? '<button class="add-btn" data-act="remove" data-id="' + it.id + '" aria-label="Remove ' + esc(it.name) + '">' + ICON.trash + "</button>"
        : qty
          ? '<div class="stepper"><button data-act="dec" data-id="' + it.id + '" aria-label="Decrease ' + esc(it.name) + '">' + (qty === 1 ? ICON.trash : ICON.minus) + "</button><span>" + qty + '</span><button data-act="inc" data-id="' + it.id + '" aria-label="Increase ' + esc(it.name) + '">' + ICON.plus + "</button></div>"
          : '<button class="add-btn" data-act="add" data-id="' + it.id + '" aria-label="Add ' + esc(it.name) + '">' + ICON.plus + "</button>";
      return '<li class="product' + (it.active ? "" : " unavailable") + '" data-id="' + it.id + '">' +
        '<img class="thumb" src="' + it.img + '" alt="" loading="lazy">' +
        '<div class="p-body"><div class="p-name">' + esc(it.name) + "</div>" +
        '<div class="p-meta"><span class="price">' + peso(it.price) + '</span><span class="badge">' + (it.type === "service" ? "Service" : "Product") + "</span></div>" +
        (it.active ? "" : '<div class="flag">No longer available</div>') + "</div>" + action + "</li>";
    }).join("");
  }

  function linesHtml(lines) {
    return lines.map(function (l) {
      return '<div class="line"><div>' + esc(l.item.name) + ' <span class="q">x ' + l.qty + "</span></div><div>" + peso(l.total) + "</div></div>";
    }).join("");
  }

  function renderSummary() {
    var lines = cartLines();
    $("#summaryLines").innerHTML = lines.length ? linesHtml(lines) : '<div class="empty" style="padding:8px 0">No items yet</div>';
    $("#summaryTotal").textContent = peso(cartTotal());
    var bar = $("#cartbar"), n = cartCount();
    $("#cbCount").textContent = n + (n === 1 ? " item" : " items");
    $("#cbSum").textContent = peso(cartTotal());
    bar.classList.toggle("show", n > 0 && !$("#screenOrder").hidden);
    updateSubmit();
    updateJourney();
  }

  function updateSubmit() {
    var btn = $("#submitBtn"), help = $("#submitHelp");
    var reason = "";
    if (!cartCount()) reason = "Add at least one item.";
    else if (hasUnavailable()) reason = "Remove items that are no longer available.";
    else if (!formOk()) reason = "Enter your full name and a valid phone number.";
    btn.disabled = !!reason || state.submitting;
    help.textContent = reason;
    help.hidden = !reason;
    $("#submitLabel").innerHTML = state.submitting ? '<span class="spinner"></span> Sending' : (I18N[state.lang].submit);
  }

  function updateJourney() {
    var step = "browse";
    if ($("#screenConfirmed").hidden === false) step = "confirmed";
    else if (cartCount() && formOk()) step = "review";
    else if (cartCount() && (state.details.name || state.details.phone)) step = "details";
    else if (cartCount()) step = "cart";
    var order = ["browse", "cart", "details", "review", "confirmed"];
    $$("#journeySteps li").forEach(function (li) {
      li.classList.toggle("on", li.getAttribute("data-step") === step);
    });
    S.currentStep = step; S.stepIndex = order.indexOf(step);
  }

  function renderOrdersList(freshRef) {
    $("#ordersList").innerHTML = S.orders.map(function (o) {
      return '<li class="' + (o.ref === freshRef ? "fresh" : "") + '"><span class="oref">' + o.ref + "</span><span>" + peso(o.total) + '</span><span class="meta">' + esc(o.name) + " / " + o.items + (o.items === 1 ? " item" : " items") + '</span><span class="meta">' + o.when + "</span></li>";
    }).join("");
  }

  function applyLang() {
    var d = I18N[state.lang];
    $$("[data-i18n]").forEach(function (el) { el.textContent = d[el.getAttribute("data-i18n")]; });
    $$("[data-i18n-ph]").forEach(function (el) { el.placeholder = d[el.getAttribute("data-i18n-ph")]; });
    document.documentElement.lang = state.lang === "fil" ? "fil" : "en";
  }

  function renderAll() { renderCatalog(); renderSummary(); }

  /* ---------- actions ---------- */
  function setQty(id, qty) {
    if (qty <= 0) delete state.cart[id]; else state.cart[id] = qty;
    saveDraft(); renderAll();
  }
  function scrollToEl(el, block) {
    var sc = $("#scroll");
    var top = el.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop;
    sc.scrollTo({ top: block === "center" ? top - sc.clientHeight / 2 + el.offsetHeight / 2 : top - 8 });
  }
  function showMsg(kind, html, actionLabel, onAction) {
    var box = $("#submitMsg");
    box.innerHTML = '<div class="banner-msg ' + kind + '" role="alert">' + ICON.alert + "<div>" + html + "</div>" + (actionLabel ? '<button type="button" id="msgAction">' + actionLabel + "</button>" : "") + "</div>";
    if (actionLabel) $("#msgAction").addEventListener("click", onAction);
    scrollToEl(box, "center");
  }
  function clearMsg() { $("#submitMsg").innerHTML = ""; }

  function submit() {
    state.tried = true;
    ["name", "phone", "email"].forEach(showFieldState);
    if ($("#submitBtn").disabled) {
      var bad = ["name", "phone", "email"].filter(function (n) { return !fieldOk(n); })[0];
      if (bad) { scrollToEl($('[data-field="' + bad + '"]'), "center"); $('[data-field="' + bad + '"] input').focus(); }
      return;
    }
    clearMsg();
    if (!state.idemKey) { state.idemKey = "idem-" + Date.now().toString(36); saveDraft(); }
    state.submitting = true; updateSubmit();
    var sim = { fail: $("#simFail").checked, price: $("#simPrice").checked };
    setTimeout(function () {
      state.submitting = false;
      if (sim.fail) {
        $("#simFail").checked = false; updateSubmit();
        showMsg("error", "We could not send your order. Your items are saved. Try again.", "Retry", submit);
        return;
      }
      if (sim.price) {
        $("#simPrice").checked = false;
        var first = cartLines()[0].item; first.price += 50;
        renderAll();
        showMsg("warn", "A price changed while you were ordering. The new total is <strong>" + peso(cartTotal()) + "</strong>. Please confirm to send.", "Confirm", submit);
        return;
      }
      complete();
    }, 1100);
  }

  function complete() {
    var lines = cartLines(), total = cartTotal();
    var order = S.addOrder({ name: state.details.name.trim(), total: total, items: cartCount() });
    $("#confRef").textContent = order.ref;
    $("#confWho").textContent = state.details.name.trim() + " / " + normPhone(state.details.phone);
    $("#confLines").innerHTML = linesHtml(lines);
    $("#confTotal").textContent = peso(total);
    state.cart = {}; state.idemKey = null;
    state.details = { name: "", phone: "", email: "", notes: "" };
    state.touched = {}; state.tried = false; state.query = "";
    clearDraft(); syncForm(); $("#q").value = "";
    $("#screenOrder").hidden = true; $("#screenConfirmed").hidden = false;
    $("#scroll").scrollTo({ top: 0 });
    renderAll(); renderOrdersList(order.ref);
  }

  function placeAnother() {
    $("#screenConfirmed").hidden = true; $("#screenOrder").hidden = false;
    $("#scroll").scrollTo({ top: 0 });
    renderAll();
  }

  function syncForm() {
    $("#fName").value = state.details.name; $("#fPhone").value = state.details.phone;
    $("#fEmail").value = state.details.email; $("#fNotes").value = state.details.notes;
    ["name", "phone", "email"].forEach(showFieldState);
  }

  function resetAll() {
    S.catalog.forEach(function (it) { it.active = true; });
    S.catalog[1].price = 699; S.catalog[0].price = 499;
    state.cart = {}; state.idemKey = null; state.query = ""; state.touched = {}; state.tried = false;
    state.details = { name: "", phone: "", email: "", notes: "" };
    $("#simFail").checked = false; $("#simPrice").checked = false;
    clearDraft(); clearMsg(); syncForm(); $("#q").value = ""; $("#clearQ").hidden = true;
    $("#screenConfirmed").hidden = true; $("#screenOrder").hidden = false;
    $("#scroll").scrollTo({ top: 0 });
    renderAll();
  }

  /* ---------- wiring ---------- */
  function wire() {
    $("#productList").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-act]"); if (!b) return;
      var id = b.getAttribute("data-id"), act = b.getAttribute("data-act"), q = state.cart[id] || 0;
      if (act === "add") setQty(id, 1);
      else if (act === "inc") setQty(id, q + 1);
      else if (act === "dec") setQty(id, q - 1);
      else if (act === "remove") setQty(id, 0);
    });
    $("#q").addEventListener("input", function (e) {
      state.query = e.target.value; $("#clearQ").hidden = !state.query; renderCatalog();
    });
    $("#clearQ").addEventListener("click", function () { state.query = ""; $("#q").value = ""; $("#clearQ").hidden = true; renderCatalog(); $("#q").focus(); });
    $("#lang").addEventListener("change", function (e) { state.lang = e.target.value; applyLang(); updateSubmit(); });

    [["fName", "name"], ["fPhone", "phone"], ["fEmail", "email"], ["fNotes", "notes"]].forEach(function (p) {
      var el = $("#" + p[0]);
      el.addEventListener("input", function () { state.details[p[1]] = el.value; saveDraft(); showFieldState(p[1]); updateSubmit(); updateJourney(); });
      el.addEventListener("blur", function () { state.touched[p[1]] = true; showFieldState(p[1]); });
    });

    $("#cbGo").addEventListener("click", function () { scrollToEl($("#customer")); });
    $("#submitBtn").addEventListener("click", submit);
    $("#again").addEventListener("click", placeAnother);

    $("#resetDemo").addEventListener("click", resetAll);
    $("#simDeactivate").addEventListener("click", function () {
      S.getItem("SVC-002").active = false; renderAll();
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    loadDraft(); wire(); applyLang(); syncForm(); renderOrdersList();
    renderCatalog(); renderSummary();
    setTimeout(function () { state.catalogReady = true; renderAll(); }, 650);
  }

  window.POCApp = { state: state, reset: resetAll };
  boot();
})();
