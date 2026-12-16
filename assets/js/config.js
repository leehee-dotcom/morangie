/* ============================================================================
   Seoul Girl's Edit — the ONLY file you edit to turn on affiliate links.
   ----------------------------------------------------------------------------
   Paste your codes below once. Every "Check price" button on the site reads
   this file, so nothing else needs to change when a link goes live.

   1) amazon.tag        → your Amazon Associates tracking ID, e.g. "seoulgirlsedit-20"
                          (Associates Central → Account Settings → "Store & Tracking IDs")
   2) yesstyle.linkTemplate    → the full tracking link from the YesStyle affiliate
                                dashboard. Write {query} where the search term goes.
   3) oliveyoung.linkTemplate  → the full global.oliveyoung.com partner link, same
                                {query} placeholder.

   Leave a template empty and that retailer's buttons fall back to Amazon search,
   so the site never shows a dead link. To send one specific product somewhere else,
   add data-retailer="yesstyle" (or "oliveyoung") to that button in the post HTML.
   ========================================================================== */

window.SGE = {
  site: {
    name: "Seoul Girl's Edit",
    url: "https://leehee-dotcom.github.io/morangie"
  },

  affiliates: {
    amazon: {
      tag: "seoulgirlsedi-20",       // ← Amazon Associates Store ID
      domain: "www.amazon.com"       // US storefront; keep this for US/global readers
    },
    yesstyle: {
      linkTemplate: ""               // ← e.g. "https://www.yesstyle.com/en/search.html?q={query}&aff=XXXXXX"
    },
    oliveyoung: {
      linkTemplate: ""               // ← e.g. "https://global.oliveyoung.com/search?query={query}&partner=XXXX"
    }
  },

  /* One entry per product. `query` is the search phrase used until an ASIN is added;
     with an ASIN the button points straight at that Amazon product page. */
  products: {
    "buldak-carbonara": {
      asin: "",
      query: "samyang buldak carbonara ramen"
    },
    "yopokki-tteokbokki-cup": {
      asin: "",
      query: "yopokki sweet and spicy tteokbokki cup"
    },
    "roasted-seaweed-snacks": {
      asin: "",
      query: "bibigo roasted seaweed snacks"
    },
    "hetbahn-instant-rice": {
      asin: "",
      query: "CJ Hetbahn instant white rice"
    },
    "coleology-cutting-jelly": {
      asin: "",
      query: "FOODOLOGY Coleology cutting stick jelly pomegranate"
    },
    "round-lab-dokdo-cleanser": {
      asin: "",
      query: "Round Lab 1025 Dokdo Cleanser"
    },
    "torriden-dive-in-serum": {
      asin: "",
      query: "Torriden DIVE IN Low Molecular Hyaluronic Acid Serum"
    },
    "boj-relief-sun": {
      asin: "",
      query: "Beauty of Joseon Relief Sun Rice Probiotics"
    }
  }
};
