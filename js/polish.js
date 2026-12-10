/* Polish & motion layer (loaded after main.js) */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var doc = document.documentElement;

  /* scroll progress, back-to-top, active nav link */
  var bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  var toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "totop";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  document.body.appendChild(toTop);

  var navLinks = [].slice.call(document.querySelectorAll(".nav__links a"));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var ticking = false;
  function onScroll() {
    var max = doc.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
    toTop.classList.toggle("show", window.scrollY > 600);
    var y = window.scrollY + 140, cur = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = i; });
    navLinks.forEach(function (a, i) { a.classList.toggle("active", i === cur); });
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* burger becomes an X */
  var burger = document.getElementById("burger");
  var links = document.getElementById("navLinks");
  function syncBurger() { burger.classList.toggle("open", links.classList.contains("open")); }
  burger.addEventListener("click", syncBurger);
  links.addEventListener("click", function () { setTimeout(syncBurger, 0); });

  if (reduce) return;

  /* staggered reveals */
  [".features", ".steps", ".strengths", ".cards-mini", ".band__grid"].forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (group) {
      [].slice.call(group.children).forEach(function (el, i) {
        el.style.setProperty("--d", (i * 0.09).toFixed(2) + "s");
      });
    });
  });
  var pc = document.querySelectorAll(".problem__col");
  if (pc[0]) pc[0].classList.add("from-left");
  if (pc[1]) pc[1].classList.add("from-right");

  var extra = document.querySelectorAll(".head,.works,.band__grid>div,.form,.contact>div:first-child,.custom>div:first-child");
  extra.forEach(function (el) { el.classList.add("reveal"); });
  var form = document.querySelector(".form");
  if (form) form.classList.add("zoom");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    extra.forEach(function (el) { io.observe(el); });
  } else {
    extra.forEach(function (el) { el.classList.add("in"); });
  }

  /* feature card spotlight follows the cursor */
  document.querySelectorAll(".feat").forEach(function (card) {
    card.addEventListener("pointermove", function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty("--mx", (e.clientX - r.left) + "px");
      card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* hero visual: gentle parallax (fine pointers only) */
  var visual = document.querySelector(".hero__visual");
  var hero = document.querySelector(".hero");
  if (visual && hero && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      visual.style.transform = "translate3d(" + (x * -14).toFixed(1) + "px," + (y * -10).toFixed(1) + "px,0)";
    });
    hero.addEventListener("pointerleave", function () { visual.style.transform = ""; });
  }

  /* count-up for the "products in sync" figure */
  var fig = document.querySelector(".float--a b");
  if (fig) {
    var target = parseInt(fig.textContent.replace(/[^\d]/g, ""), 10);
    if (target) {
      var fmt = new Intl.NumberFormat("en-US");
      var start = null;
      fig.textContent = "0";
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1600, 1);
        fig.textContent = fmt.format(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(step);
      };
      setTimeout(function () { requestAnimationFrame(step); }, 600);
    }
  }
})();
