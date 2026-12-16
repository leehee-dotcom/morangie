/* Seoul Girl's Edit — small site script.
   1. Builds every affiliate link from assets/js/config.js
   2. Powers the All / Beauty / Living / Food filter on the home page
   No cookies of our own and no third-party calls beyond Google Analytics
   (see the gtag snippet in each page head) and the retailer you click. */

(function () {
  "use strict";

  var cfg = window.SGE || {};
  var aff = cfg.affiliates || {};
  var products = cfg.products || {};

  function encoded(text) {
    return encodeURIComponent(String(text || "").trim()).replace(/%20/g, "+");
  }

  function amazonUrl(product) {
    var tag = ((aff.amazon && aff.amazon.tag) || "").trim();
    var domain = (aff.amazon && aff.amazon.domain) || "www.amazon.com";
    var asin = (product.asin || "").trim();
    var url;
    if (asin) {
      url = "https://" + domain + "/dp/" + asin;
      if (tag) url += "?tag=" + encodeURIComponent(tag);
    } else {
      url = "https://" + domain + "/s?k=" + encoded(product.query);
      if (tag) url += "&tag=" + encodeURIComponent(tag);
    }
    return url;
  }

  function templateUrl(template, query) {
    if (!template) return "";
    return template.replace(/\{query\}/g, encoded(query));
  }

  function buildUrl(key, retailer) {
    var product = products[key];
    if (!product) return "";
    var where = retailer || "amazon";

    if (where !== "amazon") {
      var tpl = (aff[where] && aff[where].linkTemplate) || "";
      var built = templateUrl(tpl, product.query);
      if (built) return built;
      where = "amazon";
    }
    return amazonUrl(product);
  }

  function wireProductLinks() {
    var links = document.querySelectorAll("[data-product]");
    Array.prototype.forEach.call(links, function (a) {
      var key = a.getAttribute("data-product");
      var url = buildUrl(key, a.getAttribute("data-retailer"));
      if (!url) return;
      a.setAttribute("href", url);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "sponsored nofollow noopener");

      var product = products[key] || {};
      var store = a.getAttribute("data-retailer") || "amazon";
      if (store !== "amazon" && (aff[store] || {}).linkTemplate) {
        a.setAttribute("data-store", store);
      } else {
        a.setAttribute("data-store", "amazon");
      }
      if (product.asin) a.setAttribute("data-direct", "true");
    });
  }

  function wireFilters() {
    var chips = document.querySelectorAll("[data-filter]");
    if (!chips.length) return;
    var cards = document.querySelectorAll("[data-category]");
    var empty = document.querySelector("[data-empty-state]");

    function apply(value) {
      var shown = 0;
      Array.prototype.forEach.call(chips, function (chip) {
        var on = chip.getAttribute("data-filter") === value;
        chip.setAttribute("aria-pressed", on ? "true" : "false");
        chip.classList.toggle("is-active", on);
      });
      Array.prototype.forEach.call(cards, function (card) {
        var match = value === "all" || card.getAttribute("data-category") === value;
        card.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) {
        var label = value === "all" ? "" : value;
        empty.hidden = shown !== 0;
        if (label) {
          var name = value.charAt(0).toUpperCase() + value.slice(1);
          empty.textContent = "The first " + name + " review is on my desk right now — check back soon.";
        } else {
          empty.textContent = "Nothing here yet. Soon.";
        }
      }
    }

    Array.prototype.forEach.call(chips, function (chip) {
      chip.addEventListener("click", function () {
        apply(chip.getAttribute("data-filter"));
      });
    });
  }

  function stampYear() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    wireProductLinks();
    wireFilters();
    stampYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
