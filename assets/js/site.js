/* TEDxIUC — shared header, footer and language switch.
   Edit the NAV list below to add, remove or rename pages in the menu. Every
   label has an English and a Turkish version. */

(function () {
  /* Each entry is a page ["file.html", {en, tr}] or a group
     [{en, tr}, [pages...]] shown as a dropdown. The name links to Home.
     TEDx rules: the Sponsors page must stay in this menu. */
  var NAV = [
    [{ en: "Events", tr: "Etkinlikler" }, [
      ["tedxiuc-play-2027.html", { en: "TEDxIUC Play · 2027", tr: "TEDxIUC Play · 2027" }],
      ["tedxiuc-live-2026.html", { en: "TEDxIUC Live · 2026", tr: "TEDxIUC Live · 2026" }],
      ["events.html", { en: "All events", tr: "Tüm etkinlikler" }]
    ]],
    ["about.html", { en: "About", tr: "Hakkında" }],
    ["sponsors.html", { en: "Sponsors", tr: "Sponsorlar" }],
    ["contact.html", { en: "Contact", tr: "İletişim" }]
  ];

  var LANG_KEY = "tedxiuc-lang";
  var root = document.documentElement;
  var here = location.pathname.split("/").pop() || "index.html";

  function both(t) {
    return '<span data-lang="en">' + t.en + '</span><span data-lang="tr">' + t.tr + "</span>";
  }
  function link(item) {
    var current = item[0] === here ? ' aria-current="page"' : "";
    return '<a href="' + item[0] + '"' + current + ">" + both(item[1]) + "</a>";
  }

  /* ---------------------------------------------------------- language -- */
  function setLang(l) {
    root.setAttribute("lang", l);
    var t = document.body.getAttribute("data-title-" + l);
    if (t) document.title = t;
    var btn = document.querySelector(".lang-btn");
    if (btn) {
      btn.textContent = l === "en" ? "TR" : "EN";
      btn.setAttribute("aria-label", l === "en" ? "Türkçe'ye geç" : "Switch to English");
    }
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* storage unavailable */ }
  }

  /* ------------------------------------------------------------ header -- */
  var items = NAV.map(function (item, i) {
    if (!Array.isArray(item[1])) return '<li class="nav-item">' + link(item) + "</li>";
    var active = item[1].some(function (p) { return p[0] === here; });
    var id = "nav-group-" + i;
    return '<li class="nav-item has-menu' + (active ? " active" : "") + '">' +
      '<button class="nav-group" type="button" aria-expanded="false" aria-controls="' + id + '">' +
      both(item[0]) + '<span class="caret" aria-hidden="true"></span></button>' +
      '<ul class="nav-menu" id="' + id + '">' +
      item[1].map(function (p) { return "<li>" + link(p) + "</li>"; }).join("") +
      "</ul></li>";
  }).join("");

  var header = document.getElementById("site-header");
  if (header) {
    header.outerHTML =
      '<a class="skip" href="#main">' + both({ en: "Skip to content", tr: "İçeriğe geç" }) + "</a>" +
      '<header class="site-header"><div class="wrap">' +
      /* The official logo from TED's generator, unaltered: the white-text
         version, since TEDx logos may only sit on solid black or white. */
      '<a class="brand" href="index.html"' + (here === "index.html" ? ' aria-current="page"' : "") + ">" +
      '<img src="/assets/img/tedxiuc-logo-white.png" alt="TEDxIUC" width="1407" height="440"></a>' +
      '<nav class="nav" id="nav" aria-label="Main"><ul class="nav-list">' + items + "</ul></nav>" +
      '<button class="lang-btn" type="button">TR</button>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav">' +
      both({ en: "Menu", tr: "Menü" }) + "</button>" +
      "</div></header>";

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    var groups = Array.prototype.slice.call(nav.querySelectorAll(".nav-group"));

    function closeGroups(except) {
      groups.forEach(function (g) { if (g !== except) g.setAttribute("aria-expanded", "false"); });
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    groups.forEach(function (g) {
      g.addEventListener("click", function () {
        var open = g.getAttribute("aria-expanded") !== "true";
        closeGroups(g);
        g.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });
    document.addEventListener("click", function (e) { if (!nav.contains(e.target)) closeGroups(); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var openGroup = groups.filter(function (g) { return g.getAttribute("aria-expanded") === "true"; })[0];
      closeGroups();
      if (openGroup) openGroup.focus();
    });
    nav.addEventListener("focusout", function (e) { if (!nav.contains(e.relatedTarget)) closeGroups(); });

    document.querySelector(".lang-btn").addEventListener("click", function () {
      setLang(root.getAttribute("lang") === "en" ? "tr" : "en");
    });
  }

  /* ------------------------------------------------------------ footer -- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML =
      '<footer class="site-footer"><div class="wrap">' +
      '<p class="foot-brand"><img src="/assets/img/tedxiuc-logo-white.png" alt="TEDxIUC" width="1407" height="440"></p>' +
      '<div class="cols3">' +
      "<div><h4>" + both({ en: "Host", tr: "Ev sahibi" }) + "</h4><p>Istanbul University-Cerrahpaşa<br>" +
      both({ en: "Avcılar Campus, Istanbul", tr: "Avcılar Kampüsü, İstanbul" }) + "</p></div>" +
      "<div><h4>" + both({ en: "Events", tr: "Etkinlikler" }) + "</h4><ul>" +
      '<li><a href="tedxiuc-play-2027.html">TEDxIUC Play · 2027</a></li>' +
      '<li><a href="tedxiuc-live-2026.html">TEDxIUC Live · 2026</a></li>' +
      '<li><a href="events.html">' + both({ en: "All events", tr: "Tüm etkinlikler" }) + "</a></li>" +
      "</ul></div>" +
      "<div><h4>TEDx</h4><ul>" +
      '<li><a href="https://www.ted.com/tedx" target="_blank" rel="noopener">' +
      both({ en: "The TEDx program on TED.com", tr: "TED.com'da TEDx programı" }) + "</a></li>" +
      '<li><a href="about.html">' + both({ en: "About TED and TEDx", tr: "TED ve TEDx hakkında" }) + "</a></li>" +
      '<li><a href="sponsors.html">' + both({ en: "Sponsors", tr: "Sponsorlar" }) + "</a></li>" +
      '<li><a href="https://www.instagram.com/tedxiuc/" target="_blank" rel="noopener">Instagram · @tedxiuc</a></li>' +
      "</ul></div>" +
      "</div>" +
      /* Required by the TEDx rules, word for word, on every page. */
      '<p class="licence">This independent TEDx event is operated under license from TED.</p>' +
      "</div></footer>";
  }

  /* The language was set before first paint by the inline script in each
     page's <head>; this re-applies it now that the button and title exist. */
  setLang(root.getAttribute("lang") === "tr" ? "tr" : "en");
})();
