/* ============================================================================
   Seoul City — the ONLY file you edit to turn on affiliate links.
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
    name: "Seoul City",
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
    },
    "shin-black-cup": {
      asin: "B00BEIKRBY",
      query: "Nongshim Shin Ramyun Black cup"
    },
    "buldak-carbonara-cup": {
      asin: "B0C6SY23SP",
      query: "Samyang Buldak Carbonara cup"
    },
    "jin-ramen-mild-cup": {
      asin: "B0DRN45JW8",
      query: "Ottogi Jin Ramen mild cup"
    },
    "bibim-men-cup": {
      asin: "B07MJBPQZ5",
      query: "Paldo Bibim Men cup"
    },
    "neoguri-cup": {
      asin: "B09NQP8V61",
      query: "Nongshim Neoguri cup"
    },
    "buldak-original-cup": {
      asin: "B09LPXG9G4",
      query: "Samyang Buldak original cup"
    },
    "buldak-cheese-cup": {
      asin: "B0D143Q7KM",
      query: "Samyang Buldak cheese cup"
    },
    "chapagetti-cup": {
      asin: "B01COSPXWA",
      query: "Nongshim Chapagetti cup"
    },
    "turtle-chips-corn-soup": {
      asin: "B07QKG6V2T",
      query: "Orion Turtle Chips Corn Soup"
    },
    "honey-butter-chip": {
      asin: "B015HFR1BI",
      query: "Haitai Honey Butter Chip big size"
    },
    "pepero-almond": {
      asin: "B0HF3SGBG8",
      query: "Lotte Pepero Almond 8 pack"
    },
    "orion-choco-pie": {
      asin: "B00325L5WM",
      query: "Orion Choco Pie 12 pack"
    },
    "banana-kick": {
      asin: "B08ZNW21ZQ",
      query: "Nongshim Banana Kick big bag"
    },
    "shrimp-crackers": {
      asin: "B093LRMCWD",
      query: "Nongshim Shrimp Flavored Chips"
    },
    "onion-rings": {
      asin: "B0923538ZV",
      query: "Nongshim Onion Rings"
    },
    "homerun-ball": {
      asin: "B0058FBYK2",
      query: "Haitai Homerun Ball chocolate"
    },
    "teazen-kombucha-sunset": {
      asin: "B0DFGN8KJ1",
      query: "TEAZEN Kombucha Sunset Bliss variety pack"
    },
    "ottogi-honey-citron": {
      asin: "B017TY9LQI",
      query: "Ottogi Honey Citron Tea 35 oz"
    },
    "osulloc-tangerine-blossom": {
      asin: "B0F6T8KR75",
      query: "OSULLOC Tangerine Blossom Tea"
    },
    "damtuh-corn-silk-tea": {
      asin: "B0CN1VL2KS",
      query: "Damtuh Korean Corn Silk Tea 100 count"
    },
    "ckj-pomegranate-ginseng": {
      asin: "B0FPM6Q4GJ",
      query: "CheongKwanJang Pomegranate with Korean Red Ginseng beauty drink"
    },
    "laneige-glaze-craze-lip-serum": {
      asin: "B0DSLX4G4Q",
      query: "LANEIGE Glaze Craze Tinted Lip Serum Sugar Glaze"
    },
    "unleashia-dazzle-tint": {
      asin: "B08SQF81FD",
      query: "UNLEASHIA Non-Sticky Dazzle Tint No.4 Humming"
    },
    "unleashia-glitterpedia": {
      asin: "B092D263ZR",
      query: "UNLEASHIA Glitterpedia Eye Shadow Palette No.1 All of Glitter"
    },
    "vdl-lumilayer-primer": {
      asin: "B07MYGX7M7",
      query: "VDL Lumilayer Primer Glowy Finish"
    },
    "boj-glow-serum": {
      asin: "B0F8LBX37X",
      query: "Beauty of Joseon Glow Serum Propolis Niacinamide"
    },
    "aestura-atobarrier365-cream": {
      asin: "B09YDCCJBJ",
      query: "AESTURA Atobarrier 365 Cream 80 ml ceramide"
    },
    "biodance-bio-collagen-mask": {
      asin: "B0B2RM68G2",
      query: "BIODANCE Bio-Collagen Real Deep Mask 4ea"
    },
    "medicube-collagen-wrapping-mask": {
      asin: "B0BRMYHMS5",
      query: "medicube Wrapping Mask Collagen overnight peel off"
    },
    "laneige-water-sleeping-mask": {
      asin: "B0F7ZJQP4K",
      query: "LANEIGE Water Sleeping Mask 70 ml"
    },
    "laneige-lip-sleeping-mask": {
      asin: "B07XXPHQZK",
      query: "LANEIGE Lip Sleeping Mask Berry 20 g"
    }
  }
};
