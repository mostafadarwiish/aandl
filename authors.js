/* ─────────────────────────────────────────────────────────────────────────────
   AUTHOR LIST — the single source of truth for this site.

   To add an author, copy one line inside AUTHORS below and fill it in.
   Nothing else needs editing: the author blocks on every page and the
   "How to cite" text are generated from this list, in this order.

   Fields
     name         required  full name as it should appear
     affiliation  required  institution, faculty or department
     role         optional  for example "Clinical review"
     orcid        optional  16-character ORCID iD, for example 0000-0002-1825-0097

   Example of one added line:
     { name: "Full Name", affiliation: "Institution, Faculty of Medicine", role: "Clinical review", orcid: "0000-0002-1825-0097" }
   ───────────────────────────────────────────────────────────────────────────── */
window.AUTHORS = [
  { name: "Mostafa Mohamed Darwish", affiliation: "Mansoura National University, Faculty of Medicine", role: "Author, content and design", orcid: "" }
];

(function () {
  var SITE = "ALS Visual Library", VERSION = "10.1", YEAR = "2026";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function vancouverName(full) {
    var p = String(full).trim().split(/\s+/);
    if (p.length === 1) return p[0];
    var surname = p[p.length - 1];
    var initials = p.slice(0, -1).map(function (x) { return x.charAt(0).toUpperCase(); }).join("");
    return surname + " " + initials;
  }
  function citationText() {
    var a = window.AUTHORS || [];
    if (!a.length) return "";
    var names = a.map(function (x) { return vancouverName(x.name); });
    var list = names.length > 6 ? names.slice(0, 6).join(", ") + ", et al" : names.join(", ");
    return list + ". " + SITE + ", version " + VERSION + ". " + YEAR + ".";
  }
  function authorHTML() {
    return (window.AUTHORS || []).map(function (a) {
      var h = '<div class="au-item"><div class="au-name">' + esc(a.name) + "</div>";
      if (a.affiliation) h += '<div class="au-aff">' + esc(a.affiliation) + "</div>";
      var m = [];
      if (a.role) m.push(esc(a.role));
      if (a.orcid) m.push('<a href="https://orcid.org/' + esc(a.orcid) + '" target="_blank" rel="noopener">ORCID ' + esc(a.orcid) + "</a>");
      if (m.length) h += '<div class="au-meta">' + m.join(" &middot; ") + "</div>";
      return h + "</div>";
    }).join("");
  }
  function style() {
    if (document.getElementById("au-style")) return;
    var s = document.createElement("style");
    s.id = "au-style";
    s.textContent =
      ".au-list{display:flex;flex-direction:column;gap:14px}" +
      ".au-item{border-left:3px solid rgba(109,74,255,.45);padding-left:12px}" +
      ".au-name{font-weight:600;font-size:1.02em}" +
      ".au-aff{color:#4b5668;font-size:.94em}" +
      ".au-meta{color:#4b5668;font-size:.86em;margin-top:2px}" +
      ".ft-authors{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;margin:0 0 14px}" +
      ".ft-authors .au-name{color:#fff}.ft-authors .au-aff,.ft-authors .au-meta{color:rgba(255,255,255,.74)}" +
      ".ft-authors-label{color:rgba(255,255,255,.55);font-size:.78em;letter-spacing:.14em;text-transform:uppercase;padding-top:3px}";
    document.head.appendChild(s);
  }
  function render() {
    style();
    var h = authorHTML();
    var boxes = document.querySelectorAll("[data-authors]");
    for (var i = 0; i < boxes.length; i++) { if (h) boxes[i].innerHTML = h; }
    var c = citationText();
    var cites = document.querySelectorAll("[data-citation]");
    for (var j = 0; j < cites.length; j++) { if (c) cites[j].textContent = c; }
  }
  window.ALScitation = citationText;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
