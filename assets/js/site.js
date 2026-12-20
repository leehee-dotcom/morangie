/* Seoul City — small site script.
   1. Builds every affiliate link from assets/js/config.js
   2. Powers the All / Beauty / Living / Food filter on the home page
   3. Sends anonymous, cookie-free visit and Amazon click counts to a public
      counter (Abacus) for the personal admin dashboard — just a number goes
      out: no ids, no cookies, no personal data.
   No cookies of our own and no third-party calls beyond Google Analytics
   (see the gtag snippet in each page head), the counter, and the retailer
   you click. */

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

  /* ------------------------------------------------- save & share row */
  function toastFor(btn) {
    var box = btn.closest ? btn.closest("[data-share]") : null;
    return box ? box.querySelector("[data-toast]") : null;
  }

  function showToast(el, message) {
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.classList.remove("is-on");
    }, 2600);
  }

  function legacyCopy(text) {
    var box = document.createElement("textarea");
    box.value = text;
    box.setAttribute("readonly", "");
    box.style.position = "fixed";
    box.style.top = "-1000px";
    box.style.opacity = "0";
    document.body.appendChild(box);
    box.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(box);
    return ok;
  }

  function wireShare() {
    var btns = document.querySelectorAll("[data-copy-link]");
    Array.prototype.forEach.call(btns, function (btn) {
      btn.addEventListener("click", function () {
        var url = btn.getAttribute("data-copy-link") || location.href.split("#")[0];
        var toast = toastFor(btn);

        function finish(ok) {
          showToast(toast, ok ? "Link copied — thank you 🌷" : "Copy the address in your browser bar");
          if (window.gtag) {
            window.gtag("event", "share_copy", { page: location.pathname });
          }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(
            function () {
              finish(true);
            },
            function () {
              finish(legacyCopy(url));
            }
          );
        } else {
          finish(legacyCopy(url));
        }
      });
    });
  }

  /* -------------------------------------------------- sticky quick jump */
  function wireJump() {
    var bar = document.querySelector("[data-qjump]");
    if (!bar) return;
    var head = document.querySelector(".post-head");
    var hero = document.querySelector(".post-hero");
    var tail = document.querySelector(".site-footer");
    var mark = head || hero;
    if (!mark) return;

    var isOn = false;
    var reading = false;
    var queued = false;

    function measure() {
      var start = mark.offsetTop + mark.offsetHeight - 90;
      var end = tail ? tail.offsetTop - 60 : Infinity;
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      var past = y > start;

      /* once the post is behind us the masthead stays out of the way, even
         after the bar has hidden itself again near the footer */
      if (past !== reading) {
        reading = past;
        document.body.classList.toggle("is-reading", reading);
      }

      var want = past && y + window.innerHeight < end;
      if (want !== isOn) {
        isOn = want;
        bar.classList.toggle("is-on", isOn);
      }
    }

    var nextFrame =
      window.requestAnimationFrame
        ? function (fn) {
            window.requestAnimationFrame(fn);
          }
        : function (fn) {
            setTimeout(fn, 120);
          };

    function onScroll() {
      if (queued) return;
      queued = true;
      nextFrame(function () {
        queued = false;
        measure();
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    measure();
  }

  function stampYear() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------ counters */
  var COUNTER_BASE = "https://abacus.jasoncameron.dev/hit/seoulgirlsedit-morangie/";
  var CLICK_KEYS = {
    "buldak-carbonara": "click_buldak",
    "yopokki-tteokbokki-cup": "click_yopokki",
    "roasted-seaweed-snacks": "click_seaweed",
    "hetbahn-instant-rice": "click_hetbahn",
    "coleology-cutting-jelly": "click_coleology",
    "round-lab-dokdo-cleanser": "click_dokdo",
    "torriden-dive-in-serum": "click_torriden",
    "boj-relief-sun": "click_boj",
    "shin-black-cup": "click_ramen_shin",
    "buldak-carbonara-cup": "click_ramen_carbonara",
    "jin-ramen-mild-cup": "click_ramen_jin",
    "bibim-men-cup": "click_ramen_bibim",
    "neoguri-cup": "click_ramen_neoguri",
    "buldak-original-cup": "click_ramen_buldak",
    "buldak-cheese-cup": "click_ramen_cheese",
    "chapagetti-cup": "click_ramen_chapagetti",
    "turtle-chips-corn-soup": "click_snack_turtle",
    "honey-butter-chip": "click_snack_honeybutter",
    "pepero-almond": "click_snack_pepero",
    "orion-choco-pie": "click_snack_chocopie",
    "banana-kick": "click_snack_banana",
    "shrimp-crackers": "click_snack_shrimp",
    "onion-rings": "click_snack_onion",
    "homerun-ball": "click_snack_homerun",
    "teazen-kombucha-sunset": "click_elixir_kombucha",
    "ottogi-honey-citron": "click_elixir_citron",
    "osulloc-tangerine-blossom": "click_elixir_blossom",
    "damtuh-corn-silk-tea": "click_elixir_cornsilk",
    "ckj-pomegranate-ginseng": "click_elixir_ginseng",
    "laneige-glaze-craze-lip-serum": "click_pixie_lipserum",
    "unleashia-dazzle-tint": "click_pixie_dazzle",
    "unleashia-glitterpedia": "click_pixie_glitter",
    "vdl-lumilayer-primer": "click_pixie_primer",
    "boj-glow-serum": "click_pixie_serum",
    "aestura-atobarrier365-cream": "click_slumber_cream",
    "biodance-bio-collagen-mask": "click_slumber_hydrogel",
    "medicube-collagen-wrapping-mask": "click_slumber_wrap",
    "laneige-water-sleeping-mask": "click_slumber_water",
    "laneige-lip-sleeping-mask": "click_slumber_lip"
  };

  function isBot() {
    return /bot|crawl|spider|headless/i.test(navigator.userAgent || "");
  }

  function hit(key) {
    if (!key) return;
    var url = COUNTER_BASE + encodeURIComponent(key);
    try {
      if (window.fetch) {
        window.fetch(url, { mode: "no-cors", keepalive: true, cache: "no-store" }).catch(function () {});
      } else if (navigator.sendBeacon) {
        navigator.sendBeacon(url);
      }
    } catch (e) {}
  }

  function firstInSession(key) {
    try {
      var k = "sge_pv_" + key;
      if (sessionStorage.getItem(k) === "1") return false;
      sessionStorage.setItem(k, "1");
    } catch (e) {}
    return true;
  }

  function postKey() {
    var path = location.pathname || "";
    if (path.indexOf("lazy-korean-pantry-staples") !== -1) return "post_pantry";
    if (path.indexOf("three-step-bathroom-shelf") !== -1) return "post_beauty";
    if (path.indexOf("korean-cup-noodles-ranked") !== -1) return "post_ramen";
    if (path.indexOf("korean-snacks-ranked") !== -1) return "post_snacks";
    if (path.indexOf("elixir-era-korean-drinks") !== -1) return "post_elixir";
    if (path.indexOf("pixiedusted-korean-glow-beauty") !== -1) return "post_pixiedusted";
    if (path.indexOf("slumber-squads-korean-night-ritual") !== -1) return "post_slumber";
    return "";
  }

  function trackPageview() {
    if (isBot()) return;
    if (firstInSession("pageviews")) hit("pageviews");
    var pk = postKey();
    if (pk && firstInSession(pk)) hit(pk);
  }

  function wireClickCounts() {
    document.addEventListener("click", function (ev) {
      var el = ev.target;
      while (el && el.nodeType === 1 && !el.getAttribute("data-product")) {
        el = el.parentNode;
      }
      if (!el || el.nodeType !== 1) return;
      if ((el.getAttribute("data-store") || "amazon") !== "amazon") return;
      if (isBot()) return;
      hit("amazon_clicks");
      var key = el.getAttribute("data-product");
      if (CLICK_KEYS[key]) hit(CLICK_KEYS[key]);
    }, true);
  }

  function init() {
    wireProductLinks();
    wireFilters();
    wireShare();
    wireJump();
    stampYear();
    trackPageview();
    wireClickCounts();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
