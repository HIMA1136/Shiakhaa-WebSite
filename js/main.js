(function () {
  var CONTACT_EMAIL = "hello@shaikhaa.com";
  var KEY = "shaikhaa-lang";
  var html = document.documentElement;
  var langBtn = document.getElementById("langBtn");
  var note = document.getElementById("formNote");

  function t(key) {
    var d = window.I18N[html.lang] || window.I18N.en;
    return d[key] || window.I18N.en[key] || key;
  }

  function apply(lang) {
    var dict = window.I18N[lang];
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v !== undefined) el.textContent = v;
    });
    langBtn.textContent = lang === "ar" ? "English" : "العربية";
    document.title = lang === "ar"
      ? "شيكها — حلول ذكية للأعمال المتنامية"
      : "Shaikhaa — Smart solutions for growing businesses";
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var initial = saved || ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en");
  apply(initial);

  langBtn.addEventListener("click", function () {
    apply(html.lang === "ar" ? "en" : "ar");
  });

  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function () {
    nav.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  var burger = document.getElementById("burger");
  var links = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  var mail = document.getElementById("mailLink");
  mail.textContent = CONTACT_EMAIL;
  mail.href = "mailto:" + CONTACT_EMAIL;
  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target;
    var name = f.name.value.trim();
    var email = f.email.value.trim();
    var msg = f.message.value.trim();
    if (!name || !email || !msg || !f.email.checkValidity()) {
      note.textContent = t("ct.fill");
      return;
    }
    var topic = f.type.options[f.type.selectedIndex].text;
    var body = msg + "\n\n— " + name + " (" + email + ")";
    window.location.href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent("[" + topic + "] " + name) +
      "&body=" + encodeURIComponent(body);
    note.textContent = t("ct.opening");
  });

  var targets = document.querySelectorAll(".feat,.steps li,.strengths div,.cards-mini li,.problem__col,.faq__list details");
  targets.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add("in"); });
  }
})();
