(function () {
  var KEY = "shaikhaa-lang";
  var html = document.documentElement;
  var btn = document.getElementById("langBtn");
  function apply(lang) {
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    btn.textContent = lang === "ar" ? "English" : "العربية";
    document.title = lang === "ar" ? html.getAttribute("data-title-ar") : html.getAttribute("data-title-en");
    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved || ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en"));
  btn.addEventListener("click", function () { apply(html.lang === "ar" ? "en" : "ar"); });
  document.getElementById("year").textContent = new Date().getFullYear();
})();
