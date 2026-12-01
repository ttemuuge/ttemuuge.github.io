// Light/dark switch. Follows the device setting until the visitor picks one.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function current() { return root.dataset.theme || (mq.matches ? "dark" : "light"); }

  function sync() {
    var dark = current() === "dark";
    if (btn) btn.setAttribute("aria-pressed", dark ? "true" : "false");
    var paper = getComputedStyle(root).getPropertyValue("--paper").trim();
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) { m.setAttribute("content", paper); });
  }

  if (btn) btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  if (mq.addEventListener) mq.addEventListener("change", sync);
  sync();
})();
