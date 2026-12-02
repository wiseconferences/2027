/* =====================================================================
   WISE 2027 — menu and footer, shared by every page.

   This is the ONLY file you edit to change the menu or the footer.
     - Show a page in the menu:   change  show: false  ->  show: true
     - Hide a page from the menu: change  show: true   ->  show: false
     - Add a new page: copy an existing page (e.g. committees.html), then add one line below.
   ===================================================================== */

var MENU = [
  { label: "Home", url: "index.html" },

  { label: "Authors", items: [
    { label: "Call for Papers",       url: "call-for-papers.html",  show: true  }
  ]},

  { label: "Organisation", items: [
    { label: "Organising Committee",  url: "committees.html",       show: true  }
  ]}
];

var SITE = {
  // Contact e-mail. Leave "" until it is decided: the footer then shows no Contact column.
  email: "",
  // Conference start and end, in Hangzhou time (+08:00), used by the countdown on the home page.
  start: "2027-11-01T09:00:00+08:00",
  end:   "2027-11-05T18:00:00+08:00",

  // IMPORTANT DATES — the ONLY place to edit them. They appear on the home page
  // and the Call for Papers page.
  //   when: ""                      -> shown as "To be announced"
  //   when: "1 March 2027"          -> the date
  //   was:  "22 February 2027"      -> optional: old date shown crossed out (extended deadline)
  //   card: true                    -> also shown in the "Paper Submission" card at the top of the home page
  //   key:  true                    -> apricot dot in the timeline
  dates: [
    { what: "Abstract submission deadline", when: "" },
    { what: "Paper submission deadline",    when: "", card: true },
    { what: "Notification of acceptance",   when: "" },
    { what: "Camera-ready version",         when: "" },
    { what: "Conference in Hangzhou",       when: "1&ndash;5 November 2027", key: true }
  ],
  // Optional line under the dates, e.g. "All deadlines are 23:59 AoE (Anywhere on Earth)." Leave "" for none.
  datesNote: ""
};


/* ----- No need to edit below this line ----- */
(function () {
  var page = location.pathname.split("/").pop() || "index.html";
  var shown = [];   // visible pages, for the footer

  // ---- header ----
  var nav = "";
  MENU.forEach(function (group) {
    if (group.url) {
      shown.push(group);
      nav += '<div class="dropdown"><a class="dropbtn' + (group.url === page ? " active" : "") +
             '" href="' + group.url + '">' + group.label + "</a></div>";
      return;
    }
    var links = group.items.filter(function (item) { return item.show; });
    if (links.length === 0) return;
    var active = links.some(function (item) { return item.url === page; });
    nav += '<div class="dropdown"><button class="dropbtn' + (active ? " active" : "") + '">' +
           group.label + '<i class="arrow"></i></button><div class="dropdown-content">';
    links.forEach(function (item) {
      shown.push(item);
      nav += '<a href="' + item.url + '"' + (item.url === page ? ' class="active"' : "") + ">" +
             item.label + "</a>";
    });
    nav += "</div></div>";
  });

  var header = document.getElementById("header");
  if (header) {
  header.innerHTML =
    '<div class="container nav-bar">' +
      '<div class="title"><a href="index.html">WISE <span>2027</span></a></div>' +
      '<button class="menu-toggle" aria-label="Menu"><span></span><span></span><span></span></button>' +
      '<nav class="topnav" aria-label="Main menu">' + nav + "</nav>" +
    "</div>";
  header.querySelector(".menu-toggle").onclick = function () { header.classList.toggle("open"); };
  }

  // ---- footer ----
  var links = shown.map(function (item) {
    return '<li><a href="' + item.url + '">' + item.label + "</a></li>";
  }).join("") +
    '<li><a href="https://www.wise-conferences.org/" target="_blank">WISE Society</a></li>';
  // The Contact column appears only once SITE.email is set.
  var contact = SITE.email
    ? '<div><h3>Contact</h3><ul><li><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li></ul></div>"
    : "";

  var footer = document.getElementById("footer");
  if (footer) footer.innerHTML =
    '<div class="container footer-grid">' +
      '<div><div class="footer-name">WISE 2027</div>' +
        "The 28th International Conference on Web Information Systems Engineering<br>" +
        "1&ndash;5 November 2027 &middot; Hangzhou, China</div>" +
      "<div><h3>Quick Links</h3><ul>" + links + "</ul></div>" +
      contact +
    "</div>" +
    '<div class="container"><div class="footer-bottom"><span>&copy; WISE 2027 Organising Committee</span>' +
      '<span>Banner photo: <a href="https://commons.wikimedia.org/wiki/File:West_Lake_Panorama_at_Dusk.jpg" target="_blank">' +
      'West Lake Panorama at Dusk</a> by Yinweichen, ' +
      '<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank">CC BY-SA 4.0</a></span></div></div>';

  // ---- important dates: <ul class="timeline" data-dates></ul>, <span data-deadline></span>, <p data-dates-note></p> ----
  var tba = "To be announced";
  var whenHtml = function (d) {
    if (!d.when) return tba;
    return d.was ? "<del>" + d.was + "</del> " + d.when : d.when;
  };
  var lists = document.querySelectorAll("[data-dates]");
  for (var i = 0; i < lists.length; i++) {
    lists[i].innerHTML = SITE.dates.map(function (d) {
      return "<li" + (d.key ? ' class="key"' : "") + '><span class="when">' + whenHtml(d) +
             '</span><span class="what">' + d.what + "</span></li>";
    }).join("");
  }
  var cardDate = SITE.dates.filter(function (d) { return d.card; })[0];
  var cards = document.querySelectorAll("[data-deadline]");
  for (var j = 0; j < cards.length; j++) cards[j].innerHTML = cardDate ? whenHtml(cardDate) : tba;
  var notes = document.querySelectorAll("[data-dates-note]");
  for (var k = 0; k < notes.length; k++) {
    notes[k].innerHTML = SITE.datesNote;
    notes[k].hidden = !SITE.datesNote;
  }

  // ---- countdown (only on pages that have <div id="countdown">) ----
  var box = document.getElementById("countdown");
  if (box) {
    var start = new Date(SITE.start), end = new Date(SITE.end);
    var unit = function (n, label) {
      return '<div class="cd-unit"><span>' + n + "</span>" + label + "</div>";
    };
    var tick = function () {
      var now = new Date(), ms = start - now;
      if (now >= end) { box.innerHTML = '<p class="cd-msg">Thank you for joining WISE 2027!</p>'; return; }
      if (ms <= 0)    { box.innerHTML = '<p class="cd-msg">WISE 2027 is happening now!</p>'; return; }
      box.innerHTML =
        unit(Math.floor(ms / 86400000), "Days") +
        unit(Math.floor(ms / 3600000) % 24, "Hours") +
        unit(Math.floor(ms / 60000) % 60, "Mins") +
        unit(Math.floor(ms / 1000) % 60, "Secs");
    };
    tick();
    setInterval(tick, 1000);
  }
})();
