// Shared header/footer so every page stays identical. Pages set data-root to their path back to the site root.
(function () {
  var root = document.body.dataset.root || "";
  var here = location.pathname.replace(/index\.html$/, "");

  function link(href, label) {
    var full = root + href;
    var current = here.endsWith("/" + href.replace(/index\.html$/, "")) ? ' aria-current="page"' : "";
    return '<a href="' + full + '"' + current + ">" + label + "</a>";
  }

  var header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML =
    '<div class="wrap">' +
    '<a class="brand" href="' + root + 'index.html"><img src="' + root + 'assets/logo.svg" alt=""><span>Solo Gallery</span></a>' +
    '<nav class="nav">' + link("index.html", "Apps") + link("support.html", "Support") +
    '<button class="theme-toggle" type="button" aria-label="Toggle dark mode">' +
    '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>' +
    '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
    "</button></nav>" +
    "</div>";

  var footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML =
    '<div class="wrap">' +
    "<span>&copy; " + new Date().getFullYear() + " Solo Gallery</span>" +
    "<nav>" +
    link("photos/privacy.html", "Solo Photos privacy") +
    link("videos/privacy.html", "Solo Videos privacy") +
    link("terms.html", "Terms") +
    link("support.html", "Support") +
    "</nav></div>";

  document.body.prepend(header);
  document.body.append(footer);

  header.querySelector(".theme-toggle").addEventListener("click", function () {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
})();
