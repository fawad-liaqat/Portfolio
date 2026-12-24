/*
 * The way back. One file for every page and the Series 2 dashboard.
 *
 * After a jump (to a source, an evidence block, a project card, the dashboard,
 * or from the dashboard to a part) a button "Back to <place>" shows. It goes
 * to the same line, reopens what was open and puts keyboard focus on the link
 * that was used. The browser's Back button does exactly the same.
 *
 * How it works: every entry in the browser history gets a key. The place
 * (scroll, open blocks, link used, dashboard state) is stored under that key
 * in sessionStorage, so it lasts for this tab only and is never sent anywhere.
 * Without this script all links still work as plain links.
 *
 * Page hooks:
 *  data-place="Name"     on a section: the name the button uses
 *  window.placeHooks     set by the dashboard: name(), get(), set(state)
 * Styles: .return-button in styles/globals.css and in the dashboard template.
 */
(function () {
  "use strict";
  var KEY = "place:", PENDING = "place-pending";
  var store = {
    get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { sessionStorage.removeItem(k); } catch (e) {} },
  };
  var hooks = function () { return window.placeHooks || null; };
  var st = function () { return history.state || {}; };
  var put = function (extra, url) { history.replaceState(Object.assign({}, st(), extra), "", url || location.href); };
  var newKey = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); };
  var key = null, leaving = 0, touched = false, button = null;

  /* What identifies a link across visits: its address, and which one of them. */
  function linkId(a) {
    var h = a.getAttribute("href"), n = 0, all = document.querySelectorAll("a[href]");
    for (var i = 0; i < all.length; i++) { if (all[i] === a) break; if (all[i].getAttribute("href") === h) n++; }
    return { h: h, n: n };
  }
  function findLink(id) {
    if (!id) return null;
    var all = document.querySelectorAll("a[href]"), n = 0;
    for (var i = 0; i < all.length; i++) if (all[i].getAttribute("href") === id.h && n++ === id.n) return all[i];
    return null;
  }
  var blocks = function () { return Array.prototype.slice.call(document.querySelectorAll("main details")); };

  /* The diagram layer chosen and the About titles opened. The dashboard keeps its own. */
  var switches = function () { return hooks() ? [] : Array.prototype.slice.call(document.querySelectorAll("main input")); };

  function placeName() {
    if (hooks()) return hooks().name();
    var name = "the top", line = innerHeight * 0.45, all = document.querySelectorAll("[data-place]");
    for (var i = 0; i < all.length; i++) if (all[i].getBoundingClientRect().top <= line) name = all[i].getAttribute("data-place");
    return name;
  }
  function save(link) {
    if (!key) return;
    var open = [];
    blocks().forEach(function (d, i) { if (d.open) open.push(i); });
    store.set(KEY + key, {
      y: scrollY, open: open, on: switches().map(function (i) { return i.checked; }), link: link ? linkId(link) : null,
      top: link ? link.getBoundingClientRect().top : null, extra: hooks() ? hooks().get() : null,
    });
  }

  function restore() {
    var p = store.get(KEY + key);
    if (!p) return false;
    if (hooks() && p.extra) hooks().set(p.extra);
    blocks().forEach(function (d, i) { d.open = p.open.indexOf(i) >= 0; });
    switches().forEach(function (s, i) { if (p.on && i in p.on) s.checked = p.on[i]; });
    var go = function () {
      if (touched) return;
      var a = findLink(p.link);
      var y = a && a.offsetParent && p.top !== null ? a.getBoundingClientRect().top + scrollY - p.top : p.y;
      scrollTo({ top: y, behavior: "instant" });
      if (a && document.activeElement !== a) a.focus({ preventScroll: true });
    };
    touched = false;
    go();
    /* Again after the blocks have opened (280ms) and the opening motion of the
       home page (520ms) has ended. Any scroll or key press by the visitor stops this. */
    setTimeout(go, 60);
    setTimeout(go, 340);
    setTimeout(go, 700);
    return true;
  }

  /* Go to an element, opening the blocks it sits in. */
  function reveal(id, focus) {
    var t = id && document.getElementById(id);
    if (!t) return false;
    if (id.indexOf("project-") === 0) { var own = t.querySelector("details"); if (own) own.open = true; }
    for (var d = t.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    var go = function () {
      if (touched) return;
      t.scrollIntoView({ block: "start", behavior: "instant" });
      if (focus) { if (!t.hasAttribute("tabindex")) t.tabIndex = -1; t.focus({ preventScroll: true }); }
    };
    touched = false;
    go();
    setTimeout(go, 340);
    return true;
  }

  function show() {
    var from = st().from;
    if (!from) { if (button) button.hidden = true; document.documentElement.classList.remove("has-return"); return; }
    if (!button) {
      button = document.createElement("button");
      button.type = "button";
      button.className = "return-button";
      button.addEventListener("click", function () { save(null); leaving = Date.now(); history.go(-(st().from || { steps: 1 }).steps); });
    }
    if (!button.isConnected) document.body.appendChild(button);
    button.textContent = "Back to " + from.name;
    button.hidden = false;
    document.documentElement.classList.add("has-return");
  }

  /* Give a new history entry its key. */
  function enter(from) {
    key = newKey();
    put({ placeKey: key, from: from || null });
    show();
  }

  var PLAIN = ".site-header, .s2-nav, .series-pager, .part-line, .tabs, .jump, .group-jump, .hero-ctas, .return-button";
  var toDash = /^\/series-2\/dashboard\/(index\.html)?$/, toPart = /^\/series(-2)?\/part/;

  document.addEventListener("click", function (e) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    var u;
    try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin) return;
    var here = u.pathname === location.pathname && u.search === location.search;
    var id = decodeURIComponent(u.hash.slice(1)), plain = a.closest(PLAIN);
    if (!here) {
      if (e.defaultPrevented) return;
      save(a);
      leaving = Date.now();
      var jump = !plain && (toDash.test(u.pathname) || (hooks() && toPart.test(u.pathname)));
      if (jump) store.set(PENDING, { to: u.pathname + u.hash, name: placeName(), t: Date.now() });
      else store.del(PENDING);
      return;
    }
    if (!id) return;
    save(a);
    if (hooks()) { /* the dashboard routes by itself on hashchange */
      if (e.defaultPrevented || u.hash === location.hash) return;
      var other = !plain && hooks().leaves(id);
      next = other ? { name: placeName(), steps: 1 } : carry();
      return;
    }
    var t = document.getElementById(id);
    if (!t) return;
    var deep = !plain && (t.tagName === "DETAILS" || t.closest("details") || id.indexOf("project-") === 0 || a.closest(".s2-short"));
    e.preventDefault();
    var from = deep ? { name: placeName(), steps: 1 } : carry();
    if (location.hash !== u.hash) history.pushState({}, "", u.hash);
    else if (deep) history.pushState({}, "", u.hash);
    else from = st().from;
    enter(from);
    reveal(id, true);
  });

  /* Moving inside a page after a jump keeps the button, one entry further away. */
  var next;
  function carry() { var f = st().from; return f ? { name: f.name, steps: f.steps + 1 } : null; }

  /* An entry made by the browser itself (a plain hash link) has no key yet. */
  addEventListener("hashchange", function () {
    if (st().placeKey) return;
    enter(next || null);
    next = undefined;
    if (!hooks()) reveal(decodeURIComponent(location.hash.slice(1)), true);
  });
  addEventListener("popstate", function () {
    if (!st().placeKey) return; /* handled by hashchange */
    key = st().placeKey;
    show();
    /* After the dashboard's own router has run. */
    setTimeout(function () { if (!restore() && !hooks()) reveal(decodeURIComponent(location.hash.slice(1)), true); }, 0);
  });
  addEventListener("pagehide", function () { if (Date.now() - leaving > 4000) save(null); });
  addEventListener("pageshow", function (e) { if (e.persisted) { leaving = 0; show(); } });
  ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (n) {
    addEventListener(n, function (e) { if (e.isTrusted) touched = true; }, { passive: true, capture: true });
  });

  function start() {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    var back = nav && nav.type !== "navigate";
    var p = store.get(PENDING);
    store.del(PENDING);
    if (st().placeKey && back) {
      key = st().placeKey;
      show();
      if (restore()) return;
    } else {
      var arrived = p && p.to === location.pathname + location.hash && Date.now() - p.t < 30000;
      enter(arrived ? { name: p.name, steps: 1 } : null);
    }
    if (!hooks() && location.hash) reveal(decodeURIComponent(location.hash.slice(1)), false);
  }
  /* The router in the page script (and React) go first. */
  if (document.readyState === "complete") start();
  else addEventListener("load", start);
})();
