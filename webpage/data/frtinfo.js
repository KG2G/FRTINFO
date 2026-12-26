/*
 * FRTINFO page content.  The page (FRTINFO.html) builds itself from this file.
 *
 * Easiest: open editor.html in a browser, make changes, click "Copy file", then on
 * GitHub open this file, click the pencil (Edit), select all, paste, and commit.
 *
 * Or edit by hand right here. Each platform looks like this:
 *
 *   {
 *     "name": "Glock platform",
 *     "status": "released",            <- "released" or "dev"
 *     "added": "2026-01-10",           <- date added (YYYY-MM-DD)
 *     "type": ["pistol"],              <- rifle, pistol, pcc, shotgun, lmg
 *     "caliber": ["9mm", ".40"],
 *     "notes": ["Info about the whole platform."],   <- optional "General notes" box
 *     "items": [                       <- the bullet points
 *       {
 *         "text": "What it is / how it works.",
 *         "links": [
 *           {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/..."},
 *           {"kind": "video",   "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/file.mp4"},
 *           {"kind": "image",   "label": "Show Image",   "url": "https://kg2g.github.io/FRTINFO/Images/file.jpg"},
 *           {"kind": "videolink", "label": "Show Footage", "url": "https://..."},  <- video on another site
 *           {"kind": "link",    "label": "Show Product Link", "url": "https://..."},
 *           {"kind": "vendors", "label": "Recommended Vendors", "vendors": [
 *             {"label": "stark80", "url": "https://stark80.com/"}
 *           ]}
 *         ]
 *       },
 *       {"text": "Something still in development.", "note": true}   <- yellow note
 *     ]
 *   },
 *
 * Optional: "title" on an item makes a bold sub-heading (like AR-15 "Super Safety"),
 * "added": "YYYY-MM-DD" on a top-level item marks a product added later (NEW badge + What's new),
 * "items" inside an item makes sub-bullets, "hidden": true on a platform or a bullet hides it
 * (a hidden product heading hides its sub-bullets too).
 * Text may contain simple links: <a href="https://...">name</a>
 * Watch the commas: every entry in a list except the last one ends with a comma.
 */
window.FRTINFO = {
  "platforms": [
    {
      "name": "AR-15 platform",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["5.56/.223", ".300 BLK", "9mm", ".22 LR", ".40", ".45 ACP", "10mm", "5.7x28", "7.62x39", "5.45x39", "6.5 Grendel", "6.8 SPC", ".224 Valkyrie", ".350 Legend", ".450 Bushmaster", ".458 SOCOM", ".50 Beowulf"],
      "notes": ["Many .223/5.56 set ups would need a H2/3 buffer to prevent bolt bounce", "AR9 builds should refer to <a href=\"https://blowback9.wordpress.com/\">Blowback9</a> for more information.", "AR22 builds should refer to <a href=\"https://borebuddy.com/\">Borebuddy</a> for more information.", "Cassette Style FRTs also have milspec selector options from <a href=\"https://datummachine.com/product-category/safety-selectors/forced-reset-safety-selectors/\">Datum Machine Works</a>", "<a href=\"https://github.com/KG2G/FRTINFO/blob/main/Images/high-shelf-vs-low-shelf-vs-m-16-cut-lowers-v0-5m2y7pdf5yjf1.webp?raw=true\">Reference image to AR-15 shelf types</a>", "<a href=\"https://old.reddit.com/r/ar15/comments/13672zw/m16_pocket/jin9siw/\">Reference chart to manufactures relative to shelf types</a>"],
      "items": [
        {
          "title": "Super Safety",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "hoffman", "url": "https://hoffmantactical.com/product-category/accessory-kits/"},
                {"label": "z3pro", "url": "https://www.z3pro.com"},
                {"label": "activesafetydesigns", "url": "https://activesafetydesigns.com"},
                {"label": "kombatsolutions", "url": "https://store.kombatsolutions.com"},
                {"label": "fuddarms", "url": "https://fuddarms.com/"},
                {"label": "greymarketresearch", "url": "https://greymarketresearch.net"},
                {"label": "hoffmantactical", "url": "https://hoffmantactical.com"},
                {"label": "muffintoptactical", "url": "https://muffintoptactical.com"},
                {"label": "pembletonandsons", "url": "https://pembletonandsons.com"},
                {"label": "redactedarmsllc", "url": "https://redactedarmsllc.com"},
                {"label": "suppressortools", "url": "https://www.suppressortools.com/"},
                {"label": "deeznutztactical", "url": "https://deeznutztactical.com"},
                {"label": "2aninja", "url": "https://www.2aninja.com/"},
                {"label": "senjutsu-tekinaseido", "url": "https://www.senjutsu-tekinaseido.com/"},
                {"label": "warhammerarms", "url": "https://warhammerarms.net/"},
                {"label": "atlanticfirearms", "url": "https://atlanticfirearms.com"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com/"},
                {"label": "bssquirts", "url": "https://www.bssquirts.store/"},
                {"label": "combatarmory", "url": "https://www.combatarmory.com"},
                {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com/"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com"},
                {"label": "marstrigger", "url": "https://marstrigger.com"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "supersafeco", "url": "https://supersafeco.com/"},
                {"label": "harrisongunworks", "url": "https://harrisongunworks.com"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "stark80", "url": "https://stark80.com/"}
              ]
            }
          ],
          "items": [
            {"text": "Created by Hoffman Tactical"},
            {"text": "Requires low shelf lower"},
            {"text": "Requires trigger cut"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "Geissele trigger compatible (with a trigger cut and hammer blocker)"},
            {"text": "3 position crossbolt, push button safety"}
          ]
        },
        {
          "title": "Atrius Super Selector",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "atrius", "url": "https://atrius.dev"},
                {"label": "combatarmory", "url": "https://www.combatarmory.com"},
                {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com/"},
                {"label": "store.kombatsolutions", "url": "https://store.kombatsolutions.com"},
                {"label": "battlehawkarmory", "url": "https://battlehawkarmory.com"}
              ]
            }
          ],
          "items": [
            {"text": "Requires low shelf lower"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "3 position traditional safety selector"},
            {"text": "Geissele trigger version is available (includes a hammer blocker)"}
          ]
        },
        {
          "title": "Cornfire MARC",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "corngunworks", "url": "https://corngunworks.com/milspec-active-reset-conversion-marc/"},
                {"label": "atlanticfirearms", "url": "https://atlanticfirearms.com"},
                {"label": "harrisongunworks", "url": "https://harrisongunworks.com"},
                {"label": "stark80", "url": "https://stark80.com/"}
              ]
            }
          ],
          "items": [
            {"text": "Atrius clone"},
            {"text": "Lever made from S7 tool steel"},
            {"text": "Requires low shelf lower"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "3 position traditional safety selector"}
          ]
        },
        {
          "title": "SplitFire RS",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://g2gtac.com/product/splitfire-rs/"}
          ],
          "items": [
            {"text": "Compatible with semi auto, but full auto/M16 profile BCGs is recommended"},
            {"text": "Lower receiver shelf doesn't matter"},
            {"text": "3 position traditional safety selector"}
          ]
        },
        {
          "title": "KIKASS",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://www.samuraifirearms.com/shop"}
          ],
          "items": [
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "Lower receiver shelf doesn't matter"},
            {"text": "3 position traditional safety selector"}
          ]
        },
        {
          "title": "ASDesigns ARC Fire",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "activesafetydesigns", "url": "https://activesafetydesigns.com"},
                {"label": "combatarmory", "url": "https://www.combatarmory.com"},
                {"label": "suppressortools", "url": "https://www.suppressortools.com/"},
                {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com/"},
                {"label": "muffintoptactical", "url": "https://muffintoptactical.com"},
                {"label": "deeznutztactical", "url": "https://deeznutztactical.com"},
                {"label": "2aninja", "url": "https://www.2aninja.com/"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "stark80", "url": "https://stark80.com/"}
              ]
            }
          ],
          "items": [
            {"text": "Requires low shelf lower"},
            {"text": "Requires trigger cut, includes a cut trigger"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "Geissele trigger compatible (with a trigger cut and hammer blocker)"},
            {"text": "3 position traditional safety selector"},
            {"text": "V2 allows for 45 degree lever throw"}
          ]
        },
        {
          "title": "Arizona Regulator",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://arizonaregulator.com/"}
          ],
          "items": [
            {"text": "Drop in"},
            {"text": "Lower receiver shelf doesn't matter"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "3 position traditional safety selector"}
          ]
        },
        {
          "title": "Kabuto/TURD/ARSS15",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "senjutsu-tekinaseido", "url": "https://www.senjutsu-tekinaseido.com/"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com/"},
                {"label": "bssquirts", "url": "https://www.bssquirts.store/"},
                {"label": "stark80", "url": "https://stark80.com/"},
                {"label": "midnightmachine", "url": "https://midnightmachine.store"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "supersafeco", "url": "https://supersafeco.com/"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "2aninja", "url": "https://www.2aninja.com/"}
              ]
            }
          ],
          "items": [
            {"text": "Drop in"},
            {"text": "Most have 3D printed parts, but there are all metal versions from other vendors"},
            {"text": "3 position traditional safety selector"},
            {"text": "Does not work with M16 pocket lowers"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "Geissele trigger compatible (over travel device/blocker required)"},
            {"text": "Can be printed on your own, different variants exist for printing including, high shelf, larue and geissele support."}
          ]
        },
        {
          "title": "Cassette style triggers",
          "items": [
            {
              "text": "Rarebreed FRT-15/Delta Team Tactical - FRT-15L3",
              "links": [
                {"kind": "link", "label": "Show Product Link", "url": "https://rarebreedtriggers.com/product-category/triggers/"}
              ]
            },
            {
              "text": "Triggered Company (Partisan Triggers) - The Disruptor<br>(Has <a href=\"https://triggeredcompany.com/product/the-clap/\"> milspec pin kit</a> and <a href=\"https://triggeredcompany.com/product/the-oops/\">selector</a> directly as available accessories as well)",
              "links": [
                {
                  "kind": "vendors",
                  "label": "Recommended Vendors",
                  "vendors": [
                    {"label": "cloak-industries", "url": "https://cloak-industries.com/"},
                    {"label": "stark80", "url": "https://stark80.com"},
                    {"label": "battlehawkarmory", "url": "https://battlehawkarmory.com"},
                    {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com/"},
                    {"label": "muffintoptactical", "url": "https://muffintoptactical.com"},
                    {"label": "deeznutztactical", "url": "https://deeznutztactical.com"},
                    {"label": "fuddarms", "url": "https://fuddarms.com"},
                    {"label": "2aninja", "url": "https://www.2aninja.com/"}
                  ]
                }
              ]
            },
            {
              "text": "Sylvan Arms - SADRT (Two position only)",
              "links": [
                {"kind": "link", "label": "Show Product Link", "url": "https://sylvanarms.com/product/safrt-forced-reset-trigger/"}
              ]
            }
          ]
        },
        {
          "title": "Trigger Kicker",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://hoffmantactical.com/product/trigger-kicker/"}
          ],
          "items": [
            {"text": "Created by Hoffman Tactical"},
            {"text": "Works with milspec triggers"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "Replaces the disconnector and disconnector spring"},
            {"text": "Currently two position with three position is in development"}
          ]
        },
        {
          "title": "CAMSET 3P-15",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://camtacllc.com/product/camset3p-15/"}
          ],
          "items": [
            {"text": "Works with milspec triggers"},
            {"text": "Requires low shelf"},
            {"text": "Requires full auto/M16 profile BCG"},
            {"text": "Three position with traditional lever selector"}
          ]
        },
        {
          "title": "Franklin Armory FAST Trigger",
          "added": "2026-12-12",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://franklinarmory.com/shop/triggers/franklin-armory-fast-trigger/"},
            {"kind": "youtube", "label": "Show Footage", "url": "https://www.youtube.com/watch?v=TAK8Ti7bNfI"}
          ],
          "items": [
            {"text": "Three position with traditional lever selector"},
            {"text": "Requires full auto/M16 profile BCG"}
          ]
        }
      ]
    },
    {
      "name": "AR-10",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": [".308", "6.5 CM"],
      "items": [
        {
          "text": "Grey Market Research has super safety sets for AR-10.",
          "links": [
            {"kind": "video", "label": "Show Footage by Grey Market Research", "url": "https://kg2g.github.io/FRTINFO/Footage/AR308.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://greymarketresearch.net/safety-products/ar308/"}
          ]
        },
        {"text": "In development by Triggered Company (Partisan Triggers)", "note": true},
        {"text": "In development by Atrius", "note": true},
        {
          "text": "ASDesigns is working on a lever for ARC Fire support",
          "note": true,
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/ar10/ar10-kit/"}
          ]
        },
        {
          "text": "Kabuto style FRT in development by voidspec, 3 position lever",
          "note": true,
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://voidspec.com/product/acrd10/"}
          ]
        }
      ]
    },
    {
      "name": "IMG 12 Gauge AR-10 Upper",
      "status": "released",
      "added": "2026-04-06",
      "type": ["shotgun"],
      "caliber": ["12 ga"],
      "items": [
        {
          "text": "Works with the Grey Market Research super safety sets for AR-10, may work with other solutions in the future.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/TA4ISyXWNAs"},
            {"kind": "link", "label": "Show Product Link", "url": "https://greymarketresearch.net/safety-products/ar308/"}
          ]
        }
      ]
    },
    {
      "name": "AK platform",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["7.62x39", "5.45x39", "5.56/.223"],
      "items": [
        {
          "text": "Three-position, drop-in cassette trigger by Triggered Company (Partisan Triggers)",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/triggeredcassettteaktrigger.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://triggeredcompany.com/product/the-wrangeler/"}
          ]
        },
        {
          "text": "3 position FRT kit by Kalash Triggers is available. Not drop in and requires the FIME trigger.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/kalashtriggerakfrt.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://kalashtriggers.com/shop"}
          ]
        },
        {
          "text": "Normally 2 position, but 3 position is possible but requires a decent amount of work and separate FA parts including the selector and disconnector",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/K06gPh_vtUI"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "muffintoptactical", "url": "https://muffintoptactical.com"},
                {"label": "deeznutztactical", "url": "https://deeznutztactical.com"},
                {"label": "redactedarmsllc", "url": "https://redactedarmsllc.com"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com"},
                {"label": "harrisongunworks", "url": "https://harrisongunworks.com"},
                {"label": "stark80", "url": "https://stark80.com/"},
                {"label": "combatarmory", "url": "https://www.combatarmory.com"},
                {"label": "steezysquirts", "url": "https://steezysquirts.company.site"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com"},
                {"label": "marstrigger", "url": "https://marstrigger.com"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "bssquirts", "url": "https://www.bssquirts.store/"}
              ]
            }
          ]
        },
        {
          "text": "In development by Advanced Reset Tech",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/advancedresettechAK.mp4"}
          ]
        }
      ]
    },
    {
      "name": "HK MP5 and clones platform",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "3D printed separate lower that accepts AR-15 FCG and a super safety/ARC called the Leber V2, can print it yourself; a trip for all models. Fullsize models also need a buffer. Available for purchase as well.",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "l2prints", "url": "https://l2prints.com/"},
                {"label": "fuddarms", "url": "https://fuddarms.com/products/mp5"},
                {"label": "redactedarmsllc", "url": "https://redactedarmsllc.com/product-category/mp5-platform/"},
                {"label": "warhammerarms", "url": "https://warhammerarms.net/"},
                {"label": "z3pro", "url": "https://www.z3pro.com/category/mp5"},
                {"label": "atlanticfirearms", "url": "https://atlanticfirearms.com/search?controller=search&s=frt&page=1"},
                {"label": "harrisongunworks", "url": "https://harrisongunworks.com"},
                {"label": "marstrigger", "url": "https://marstrigger.com/shop"},
                {"label": "bssquirts.store", "url": "https://www.bssquirts.store/product/leber-v2/"},
                {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com/product/mp5-frt-ar-fcg-complete-lower"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com/mp5/"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "suppressortools", "url": "https://www.suppressortools.com/"}
              ]
            }
          ]
        },
        {
          "text": "Metal lower from ASDesigns; accepts AR-15 FCG and a super safety/ARC and requires a trip for all models. Fullsize models also need a buffer. Made by the creator of the Leber V2, s3igu2.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/9pYmUALO3X0"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/mp5/-1/"}
          ]
        },
        {
          "text": "Lee Sporting lower with super safety; requires a trip for all models. Fullsize models also need a buffer. This route isn’t recommended by the creator of the MP5 FRT, s3igu2. Atrius support is now available.",
          "links": [
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "leesporting", "url": "https://leesporting.com/products/ls5-complete-trigger-group-atrius-super-selector"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com/mp5/"}
              ]
            }
          ]
        },
        {
          "text": "Rarebreed has a lower that uses a standard MP5 housing.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/9bJAhm9pvAE"},
            {"kind": "link", "label": "Show Product Link", "url": "https://rarebreedtriggers.com/product-category/triggers/"}
          ]
        },
        {
          "text": "Pembleton &amp; sons released a drop in super safe compatible cassette for the OEM MP5 lower. Using a modified trigger and milspec ar15 hammer. 3 position upgrade is later.",
          "links": [
            {"kind": "video", "label": "Show Footage by @pembie000ind on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/PEMBIEMP5.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://pembletonandsons.com/products/pembie-5"}
          ],
          "hidden": true
        },
        {
          "text": "ASDesigns is also working on a drop in cassette variant called the ARHK that works in standard MP5 and other similar HK lowers.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @s3igu2 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/ARHK.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/mp5/arhk/"}
          ]
        },
        {
          "text": "Parabellum Combat Systems is also working on a drop in variant that works in standard MP5 lowers.",
          "note": true,
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://www.youtube.com/watch?v=z7db6_XQLSY"}
          ]
        }
      ]
    },
    {
      "name": "Steyr AUG",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["5.56/.223", "9mm"],
      "items": [
        {
          "text": "A few places for purchase, hole drilled into stock is required to allow for super safety compatibility.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/CHk3Q88GMPs"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.augfrt.com/"}
          ]
        },
        {
          "text": "Red Star Palmetto is offering a progressive trigger option for pre-order.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://www.redstarpalmetto.com/product/aug-p-frt-preorder/7QEI34RPPQ7YXIC6ZYNYQRFJ"}
          ]
        }
      ]
    },
    {
      "name": "Springfield Kuna",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Requires a separate lower and trip from Nexus Firearms, this allows for either Rarebreed or super safety function and CZ EVO Magpul Pmags capability.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/hS-0itWc_TY"},
            {"kind": "link", "label": "Show Product Link", "url": "https://nexusfirearms.com/kuna-products/"}
          ]
        },
        {
          "text": "Printable drop in 3 position FRT that works in the stock Kuna lower was released by YourBroStevo.",
          "links": [
            {"kind": "video", "label": "Show Footage by YourBroStevo on reddit.com", "url": "https://kg2g.github.io/FRTINFO/Footage/YourBroStevo.mp4"},
            {"kind": "video", "label": "Show Footage by YourBroStevo on reddit.com", "url": "https://kg2g.github.io/FRTINFO/Footage/YourBroStevo1.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://guncadindex.com/search?query=kuna+tag%3Afrt"}
          ]
        },
        {
          "text": "Metal drop in FRT that works in the stock Kuna lower.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://www.dlahdesigns.com/shop/p/kass"}
          ]
        },
        {
          "text": "Black Talon Tactical has 3 position FRT compatibility for stock Kuna lowers, requires sending in receiver.",
          "links": [
            {"kind": "video", "label": "Show Footage by @blacktalontac on IG", "url": "https://kg2g.github.io/FRTINFO/Footage/KUNAFRTSTOCKLOWER.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://blacktalontac.com/black-talon-kuna-ats-trigger-upgrade-w-active-trigger-system/"}
          ]
        },
        {
          "text": "ASDesigns is also working on a lower.",
          "note": true,
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/kuna/"}
          ]
        }
      ]
    },
    {
      "name": "SIG MCX/MPX platform",
      "status": "released",
      "added": "2026-01-30",
      "type": ["rifle", "pcc"],
      "caliber": ["5.56/.223", ".300 BLK", "9mm", ".308", "7.62x39", ".277 Fury"],
      "items": [
        {
          "text": "There is a trip bar you can install in the upper which allows usage of a Rarebreed.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/mGMGiaYGAOI"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "frankensteinarmory", "url": "https://frankensteinarmory.com/"},
                {"label": "midnightmachine", "url": "https://midnightmachine.store"},
                {"label": "parkermountainmachine", "url": "https://www.parkermountainmachine.com/"},
                {"label": "deltateamtactical", "url": "https://www.deltateamtactical.com/"}
              ]
            }
          ]
        },
        {
          "text": "ASDesigns has a separate trip in the lower that allows for super safeties and their ARC selector.",
          "links": [
            {"kind": "video", "label": "Show Footage by @s3igu2 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/ARCMCX.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/mcx-mpx/"}
          ]
        },
        {
          "text": "Atrius announces FRS that works with the MCX and MPX called the X-Series Ambi Forced Reset Selector.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/atriusmcx.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://atrius.dev/x-series-ambidextrous-forced-reset-selector/"}
          ]
        },
        {"text": "In development by Triggered Company (Partisan Triggers)", "note": true},
        {"text": "In development by the developers of the Arizona Regulator", "note": true}
      ]
    },
    {
      "name": "Taurus TX22",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": [".22 LR"],
      "notes": ["Accessories exist that allows for suppressors usage, slower RPM, metal striker housings and more."],
      "items": [
        {
          "text": "Available from several vendors.",
          "links": [
            {"kind": "video", "label": "Show Footage by @ROCCBESHOOTING on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/TX22FRT.mp4"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "senjutsu-tekinaseido", "url": "https://www.senjutsu-tekinaseido.com/"},
                {"label": "cicadaresearch", "url": "https://cicadaresearch.com/"},
                {"label": "muffintoptactical", "url": "https://muffintoptactical.com/"},
                {"label": "midnightmachine", "url": "https://midnightmachine.store"},
                {"label": "harrisongunworks", "url": "https://harrisongunworks.com"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com"},
                {"label": "marstrigger", "url": "https://marstrigger.com"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "supersafeco", "url": "https://supersafeco.com"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "novamissionsystems", "url": "https://novamissionsystems.com/"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Glock platform",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["9mm", ".40", ".45 ACP", "10mm"],
      "notes": ["Requires either cutting the stock connector or replacing the connector with a ghost 3.5 connector. There is also a separate 3d printed housing called the section 8 housing which allows for easier FRT resetting. Heavy weight (~22lb) recoil spring is recommended and filing of the trip may be required for optimum operation."],
      "items": [
        {
          "text": "Original and most ubiquitous design",
          "links": [
            {"kind": "video", "label": "Show Footage by @FPS Kenny on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/GlockFRT.mp4"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "pembletonandsons", "url": "https://pembletonandsons.com/"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com"},
                {"label": "advancedresettech", "url": "https://advancedresettech.com"},
                {"label": "stark80", "url": "https://stark80.com/"},
                {"label": "deeznutztactical", "url": "https://www.bssquirts.store/"},
                {"label": "steezysquirts", "url": "https://steezysquirts.company.site"},
                {"label": "midnightmachine", "url": "https://midnightmachine.store"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com"},
                {"label": "serpicoperformance", "url": "https://serpicoperformance.com/"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "combatarmory", "url": "https://www.combatarmory.com"}
              ]
            }
          ]
        },
        {
          "text": "Gforcecnc offers a 2-position, selectable option",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/LxG7dd2JUOU"},
            {"kind": "link", "label": "Show Product Link", "url": "https://gforcecnc.com/product/neo-selectable-frd/"}
          ]
        },
        {
          "text": "Advanced Reset Tech is working on a 2-position, selectable option",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/GlockselectableART.mp4"}
          ]
        }
      ]
    },
    {
      "name": "S&W M&P 2.0 platform",
      "status": "released",
      "added": "2026-01-29",
      "type": ["pistol"],
      "caliber": ["9mm", ".40", ".45 ACP", "10mm"],
      "items": [
        {
          "text": "Designed by Freedom Finger Triggers",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/b9DaCYtvOiI"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com/"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com"},
                {"label": "polymerpew", "url": "https://polymerpew.com/"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "muffintoptactical", "url": "https://muffintoptactical.com/"}
              ]
            }
          ]
        },
        {
          "text": "Printable 2 position version is available.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://guncadindex.com/@NNWDevelopment:1/MPSelectableFRT:f?query=M%26P+tag%3Afrt"}
          ]
        },
        {
          "text": "Metal 2 position version is available. Smith &amp; Wesson M&amp;P 1 &amp; 2.0 / compatible with all calibers except 22LR.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://810velocity.com/product-category/mp"}
          ]
        },
        {
          "added": "2026-12-16",
          "text": "Selectable version called \"The Flipper\"",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/AFJZ0ZtI7x8"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "Polypew", "url": "https://www.polypew.com/product/mp-m2-0-flipper-v1-0/"},
                {"label": "ARTakedowntool", "url": "https://www.artakedowntool.com/products/mp-2-0-flipper-3-position-assisted-reset-backplate"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "1911/2011",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": [".45 ACP", "9mm", "10mm", ".40"],
      "notes": ["Requires a Marvel Cut in the slide."],
      "items": [
        {
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/gHXZmIvIJPI"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "cashincllc", "url": "https://cashincllc.com/"},
                {"label": "steezysquirts", "url": "https://steezysquirts.company.site"},
                {"label": "pembletonandsons", "url": "https://pembletonandsons.com/"},
                {"label": "texastriggerusa.com", "url": "https://texastriggerusa.com/product/1911-frt/"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Beretta 90 series",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Designed by Griffith Guns.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/-v75QmQbrUw"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "griffithguns", "url": "https://griffithguns.com/product/preorder-gg92-baccano-trigger-reset-device/"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Canik",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Initially released by gforcecnc.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/dWvXLJVCYXE"},
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/9z-Iaufj4Ko"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "gforcecnc", "url": "https://gforcecnc.com/shop/"},
                {"label": "texastriggerusa", "url": "https://texastriggerusa.com"},
                {"label": "steezysquirts", "url": "https://steezysquirts.company.site"}
              ]
            }
          ]
        },
        {
          "text": "Advanced Reset Tech released their version for the platform",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/canikfrtadvancedresettech.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/"}
          ]
        }
      ]
    },
    {
      "name": "PSA Rock 5.7",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["5.7x28"],
      "items": [
        {
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/_66PwRNOsiU"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "810velocity", "url": "https://810velocity.com/product-category/fun-stuff/"},
                {"label": "wojtekweaponry", "url": "https://www.wojtekweaponry.com/"},
                {"label": "cashincllc", "url": "https://cashincllc.com/"},
                {"label": "steezysquirts", "url": "https://steezysquirts.company.site"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "B&T APC 9/40/45/10",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": ["9mm", ".40", ".45 ACP", "10mm"],
      "items": [
        {
          "text": "East Valley Tactical has a service that allows lowers to work with the Rarebreed trigger and uses their safety to allow usage in the OEM lower.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/wbpXSwMU8LQ"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.eastvalleytactical.com/services"}
          ]
        },
        {
          "text": "Cloak Industries drop in cassette style trigger is available.",
          "links": [
            {"kind": "video", "label": "Show Footage by @ammj.detroit on IG", "url": "https://kg2g.github.io/FRTINFO/Footage/ammjapcfrt.mp4"},
            {
              "kind": "link",
              "label": "Show Product Link",
              "url": "https://cloak-industries.com/product/the-triggered-company-assisted-reset-trigger-for-bt-apc9-pre-order/"
            }
          ]
        },
        {
          "text": "Rarebreed has a drop in cassette style trigger available. B&amp;T USA will offer factory FRT options.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://rarebreedtriggers.com/product/frt-ap3/"}
          ]
        },
        {
          "text": "ASDesigns is working on it as a separate lower to allow function with a super safety or ARC selector, this is not yet released.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/APC.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/b-t/"}
          ]
        },
        {"text": "In development by Triggered Company (Partisan Triggers)", "note": true}
      ]
    },
    {
      "name": "B&T GHM 9/45",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": ["9mm", ".45 ACP"],
      "items": [
        {
          "text": "East Valley Tactical has a service that allows lowers to work with the Rarebreed trigger and uses their safety to allow usage in the OEM lower.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/wbpXSwMU8LQ"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.eastvalleytactical.com/services"}
          ]
        },
        {
          "text": "Cloak Industries has a drop in cassette style trigger available.",
          "links": [
            {"kind": "video", "label": "Show Footage by @ammj.detroit on IG", "url": "https://kg2g.github.io/FRTINFO/Footage/B&TFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://cloak-industries.com/product-category/triggers/"}
          ]
        },
        {
          "text": "Rarebreed has a drop in cassette style trigger available. B&amp;T USA will offer factory FRT options.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://rarebreedtriggers.com/product/frt-sg3/"}
          ]
        },
        {
          "text": "ASDesigns is working on it as a separate lower to allow function with a super safety or ARC selector, this is not yet released.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/GHM9.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/b-t/"}
          ]
        }
      ]
    },
    {
      "name": "B&T SPC9",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "East Valley Tactical has a service that allows lowers to work with the Rarebreed trigger and uses their safety to allow usage in the OEM lower.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/wbpXSwMU8LQ"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.eastvalleytactical.com/services"}
          ]
        },
        {
          "text": "Cloak Industries has a drop in cassette style trigger available.",
          "links": [
            {"kind": "video", "label": "Show Footage by @ammj.detroit on IG", "url": "https://kg2g.github.io/FRTINFO/Footage/B&TFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://cloak-industries.com/product-category/triggers/"}
          ]
        },
        {
          "text": "Rarebreed has a drop in cassette style trigger available. B&amp;T USA will offer factory FRT options.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://rarebreedtriggers.com/product/frt-sg3/"}
          ]
        },
        {
          "text": "ASDesigns is working on it as a separate lower to allow function with a super safety or ARC selector, this is not yet released.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/SPC9.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/b-t/"}
          ]
        }
      ]
    },
    {
      "name": "B&T APC223/300/308/6.5",
      "status": "released",
      "added": "2026-04-14",
      "type": ["rifle"],
      "caliber": ["5.56/.223", ".300 BLK", ".308", "6.5 CM"],
      "items": [
        {
          "text": "East Valley Tactical has a service that allows lowers to work with the Rarebreed trigger and uses their safety to allow usage in the OEM lower.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/wbpXSwMU8LQ"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.eastvalleytactical.com/services"}
          ]
        },
        {
          "text": "ASDesigns is working on it as a separate lower to allow function with a super safety or ARC selector, this is not yet released.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/APC223.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/b-t/"}
          ]
        },
        {"text": "Cloak Industries is developing a drop in cassette style trigger.", "note": true}
      ]
    },
    {
      "name": "PSA JAKL platform",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle", "pcc"],
      "caliber": ["5.56/.223", ".300 BLK", "7.62x39", "9mm"],
      "items": [
        {
          "text": "Trip released by ASDesigns, works with super safeties, ARC Fire, Atrius and cassette style FRTs.",
          "links": [
            {"kind": "video", "label": "Show Footage by @Chambering Around on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/JAKLFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/jakl/"}
          ]
        }
      ]
    },
    {
      "name": "Kriss Vector",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": [".45 ACP", "9mm", "10mm"],
      "items": [
        {
          "text": "Designed by Duality Arms Co",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/dmR7zZWWCJk"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "duality-arms.com/", "url": "https://duality-arms.com/"},
                {"label": "dogwoodarmory", "url": "https://dogwoodarmory.com"},
                {"label": "harrisongunworks", "url": "https://harrisongunworks.com"},
                {"label": "810velocity", "url": "https://810velocity.com"}
              ]
            }
          ]
        },
        {"text": "s3igu2 is working on a solution.", "note": true}
      ]
    },
    {
      "name": "JTS M12AR",
      "status": "released",
      "added": "2026-01-10",
      "type": ["shotgun"],
      "caliber": ["12 ga"],
      "items": [
        {
          "text": "A few places for purchase.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/MeO1atcUBWU"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "squirtbangreplicate.shop", "url": "https://squirtbangreplicate.shop/collections/hardware"},
                {"label": "tharpegunworks", "url": "https://tharpegunworks.com"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "Ruger 10/22",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": [".22 LR"],
      "items": [
        {
          "text": "Rarebreed releases a 3 position trigger for the platform",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/rarebreed1022.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://rarebreedtriggers.com/product/frt-22/"}
          ]
        },
        {
          "text": "Mars Trigger has a trigger assembly design that's 2 position.",
          "links": [
            {"kind": "video", "label": "Show Footage by @L Geer on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/MARS1022FRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://marstrigger.com"}
          ]
        },
        {
          "text": "Advanced Reset Tech designed a bar that enables FRT. 2 position only.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/1_3mhlu2ERo"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "advancedresettech", "url": "https://advancedresettech.com"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com"},
                {"label": "810velocity", "url": "https://810velocity.com"},
                {"label": "midnightmachine", "url": "https://midnightmachine.store"}
              ]
            }
          ]
        },
        {
          "text": "In development by Triggered Company (Partisan Triggers), 3 position",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/triggeredruger1022frt.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://triggeredcompany.com/fm-trigger/"}
          ]
        }
      ]
    },
    {
      "name": "FN SCAR 16/17",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["5.56/.223", ".308"],
      "items": [
        {
          "text": "Requires a separate lower by Imperial Arms to allow for AR FCG, it also requires a trip and the bolt modified to use the Rarebreed FRT.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/geCvdD4tGGY"},
            {"kind": "link", "label": "Show Product Link", "url": "https://imperialarmsco.com/"}
          ]
        },
        {
          "text": "ASDesigns is working on a 3 position solution that works in the OEM lower with no trigger modification required.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @s3igu2 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/ASDSCARFRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "VZ61",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": [".32 ACP", ".380 ACP"],
      "items": [
        {
          "text": "Requires a separate lower that allows for AR FCG and a super safety, these lowers are 3D printed. Can print yourself or purchasable by Titus Arms.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/LSSSVJ2tWQ4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.titusarms.com/product-category/firearms/"}
          ]
        },
        {
          "text": "3D printable FRT available for VZ61 in OEM housing. Requires modification of the hammer.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://odysee.com/@conclusionone222:7/frt-final-test:5"},
            {"kind": "video", "label": "Show Footage by TheDishonorableAsian on reddit.com", "url": "https://kg2g.github.io/FRTINFO/Footage/vz61oem.mp4"}
          ]
        },
        {"text": "Advanced Reset Tech teases information about a VZ61 FRT in development.", "note": true},
        {
          "text": "3 position solution in development by Hazzard_The_Great on reddit.com.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/VZ613position.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Keltec P50",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["5.7x28"],
      "items": [
        {
          "text": "Requires the ST-50 FCG and trip from Stuff and Things Inc, the trip allows for super safety or FRT.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/KeltecP50.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://stincusa.com/product-category/st-50-fcg"}
          ]
        }
      ]
    },
    {
      "name": "HK MP5 22LR",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": [".22 LR"],
      "items": [
        {
          "text": "Drop-in FRTs for different variants.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/7ERa7vBmLag"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "810velocity", "url": "https://810velocity.com/product-category/fun-stuff/"},
                {"label": "ursa-sec", "url": "https://ursa-sec.com/product/new-22lr-mp5-frt-umarex"}
              ]
            }
          ]
        },
        {
          "text": "Duality Arms Co released their 3D printed solution",
          "links": [
            {"kind": "link", "label": "Show Link", "url": "https://cults3d.com/en/3d-model/gadget/duality-arms-co-hk-mp5-22lr-mamba"}
          ]
        },
        {
          "text": "Released by Advanced Reset Tech.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/mp522.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/mp5-22-a-r-t-lever-with-adjustable-buffer-system/"}
          ]
        }
      ]
    },
    {
      "name": "MPA Defender",
      "status": "released",
      "added": "2026-01-27",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Advanced Reset Tech releases 3 position FRT",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/MPAThreePOS.mp4"},
            {
              "kind": "link",
              "label": "Show Product Link",
              "url": "https://advancedresettech.com/3-positions-mpa-defender-a-r-t-hardened-steel-active-reset-trigger-system/"
            }
          ]
        },
        {
          "text": "3 position printable component on Odyssey",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://guncadindex.com/@ToadLicker556:d/The-Twitch-V3.0-Beta:4"}
          ]
        },
        {
          "text": "2 position metal versions are available",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/MPAART.mp4"},
            {
              "kind": "vendors",
              "label": "Recommended Vendors",
              "vendors": [
                {"label": "810velocity", "url": "https://810velocity.com"}
              ]
            }
          ]
        }
      ]
    },
    {
      "name": "FN PS90",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": ["5.7x28"],
      "items": [
        {
          "text": "Dorin Technologies version is available now.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/_pj4cnZZWFg"},
            {"kind": "link", "label": "Show Product Link", "url": "https://fnspecialties.com/xprt90/"}
          ]
        },
        {
          "text": "2 position solution exists, is available now by @BSquaredMfg",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/PS90.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://bsquaredarms.com/"}
          ]
        },
        {
          "text": "Printable three position version is available called the WD90.",
          "links": [
            {"kind": "video", "label": "Show Footage by Perfect-Educator-512 on reddit.com", "url": "https://kg2g.github.io/FRTINFO/Footage/wd90printedfrt.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://odysee.com/WD90-FRT-for-PS90:c"}
          ]
        },
        {
          "text": "Metal versions of the WD90 are available on gunbroker from Izhmash Arms.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/PS90FRT-IzhmashArms.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.gunbroker.com/all/search?keywords=ps90%20frt&sort=13&includesellers=3741297&pagesize=48"}
          ]
        },
        {
          "text": "Duality Arms Co. version is available",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/PS90-RATL-R.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://duality-arms.com/ps90-ratl-r/"}
          ]
        }
      ]
    },
    {
      "name": "Ruger PC Charger/Carbine/PC9",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": ["9mm", ".40"],
      "items": [
        {
          "text": "Available by Mars Trigger.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/Ce4Odvha2hw"},
            {"kind": "link", "label": "Show Product Link", "url": "https://marstrigger.com"}
          ]
        },
        {
          "text": "Available by Advanced Reset Tech.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/RUGERPC9FRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/ruger-pc9-a-r-t-reset-lever-kit-with-three-rate-limiting-cams/"}
          ]
        },
        {
          "text": "In development by @Show me ordnance on YT",
          "note": true,
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/TW95c8s6cMs"}
          ]
        }
      ]
    },
    {
      "name": "DB9 Alloy",
      "status": "released",
      "added": "2026-01-28",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Mac 11 upper with 3D printed lower which allows for AR-15 FCG and super safety capability.",
          "links": [
            {"kind": "video", "label": "Show Footage by @G Money Tactical on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/DB9FRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "HK G36/SL8",
      "status": "released",
      "added": "2026-02-02",
      "type": ["rifle"],
      "caliber": ["5.56/.223"],
      "items": [
        {
          "text": "3 position separate 3D printed trigger pack by gdi-3d.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/G36.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://gdi-3d.com/products/g36-sl8-frt-trigger-pack"}
          ]
        },
        {
          "text": "In development by @BSquaredMfg. 3 position Cassette/drop in trigger for factory G36 lowers. No modification to receivers. Works in converted SL8s and TG36's. Uses the factory trigger sear for a near identical feeling trigger.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/G36DROPIN.mp4"},
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/G36DROPIN2.mp4"}
          ]
        },
        {
          "text": "In development by @s3igu2; 3 position.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/s3igu2G36FRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/g36/"}
          ]
        }
      ]
    },
    {
      "name": "HK UMP (HKP Kit/S5 Tactical, Clones, and USC conversions)",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": [".45 ACP", "9mm", ".40"],
      "items": [
        {
          "text": "Separate 3D printed trigger pack by gdi-3d that allows for super safety usage.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/UMP45.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://gdi-3d.com/collections/all"}
          ]
        },
        {
          "text": "ASDesigns is working on it. https://activesafetydesigns.com/ump/",
          "note": true,
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/ump/"}
          ]
        },
        {"text": "@BSquaredMfg is developing a FRT that uses the factory housing.", "note": true}
      ]
    },
    {
      "name": "MG42",
      "status": "released",
      "added": "2026-03-13",
      "type": ["lmg"],
      "caliber": ["8mm Mauser", ".308"],
      "items": [
        {
          "text": "Requires a bolt extension mod and a gripstick mod to fit a rare breed trigger. This is considered a BRP conversion. All footage is by @MakoMakt on x.com",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/MG42-1.mp4"},
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/MG42-2.mp4"},
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/MG42-3.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Thompson",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": [".45 ACP"],
      "items": [
        {
          "text": "Released by Kinetic Crossfire",
          "links": [
            {"kind": "video", "label": "Show Footage by @Dallan Silver on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/ThompsonFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.kinetic-crossfire.com/"}
          ]
        },
        {
          "text": "One of the ASDesigns developers @_009515 showed footage of their FRT for the platform, unsure if ASDesigns will take it up as a project",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/Thompson.mp4"}
          ]
        },
        {"text": "Duality Arms Co is working on a solution for the Auto Ordnance 1927A1", "note": true}
      ]
    },
    {
      "name": "Beretta CX4 Storm",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Available now by brellosolutions.us, requires modification of the bolt.",
          "links": [
            {"kind": "video", "label": "Show Footage by @brellosolutions.us on IG", "url": "https://kg2g.github.io/FRTINFO/Footage/Beretta-CX4.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://brellosolutions.us/products/beretta-cx4-storm-forced-reset-trigger"}
          ]
        }
      ]
    },
    {
      "name": "Genesis Gen-12",
      "status": "released",
      "added": "2026-03-08",
      "type": ["shotgun"],
      "caliber": ["12 ga"],
      "items": [
        {
          "text": "East Valley Tactical has a service which allows for FRT usage. Requires machining of the firearm.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/Genesis-Gen-12.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.eastvalleytactical.com/services"}
          ]
        },
        {
          "text": "s3igu2 developing lever that works with the ARC Fire and Gen-12 without any machining.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/GEN12ARC1.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/genesis-12/"}
          ]
        }
      ]
    },
    {
      "name": "Grand Power Stribog platform",
      "status": "released",
      "added": "2026-01-30",
      "type": ["pcc"],
      "caliber": ["9mm", "10mm", ".45 ACP", ".40"],
      "items": [
        {
          "text": "Allows for Super Safety/Atrius/ARC Fire. This requires a cut in the upper, a trip and a <a href=\"https://lingleindustries.com/products/grand-power-stribog/\">Lingle lower</a>. There are services available for this work to be done as well as printable trips and instructions for the cut yourself.",
          "links": [
            {"kind": "video", "label": "Show Footage by CaptainCrack3r on reddit.com", "url": "https://kg2g.github.io/FRTINFO/Footage/SP9A3LINGLEFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.skunkwerksmachinewerks.com/services-store"}
          ]
        },
        {
          "text": "ASDesigns is working on a different option, which requires a separate lower and no machining or cuts in the upper.",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/STRIBOG.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/stribog/"}
          ]
        }
      ]
    },
    {
      "name": "Matador Arms AR9 uppers",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Matador Arms offers a trip slip that works for several frt trigger solutions.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/MatadorArms.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://matadorarms.com/product/frt-trip-sled/"}
          ]
        }
      ]
    },
    {
      "name": "SKS",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["7.62x39"],
      "items": [
        {
          "text": "Texas Trigger USA has available a FRT for Norinco SKSs, no permanent modification required.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/SKSFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://texastriggerusa.com/product/norinco-sks-7-62x39-frt"}
          ]
        },
        {"text": "Hush Holsters are working on it."}
      ]
    },
    {
      "name": "Free State Gun Co. SAS-9",
      "status": "released",
      "added": "2026-01-29",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "FRT kit is available now.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/SAS9.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://freestateguncompany.com/db-9-sas-9-super-safety-and-trip-bar-kit/"}
          ]
        }
      ]
    },
    {
      "name": "LWRC SMG 45",
      "status": "released",
      "added": "2026-01-29",
      "type": ["pcc"],
      "caliber": [".45 ACP"],
      "items": [
        {
          "text": "Frankenstein Armory released a trip that allows for a cassette style FRT trigger functionality.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/LWRC-SMG45.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://frankensteinarmory.com/products/frankenstein-tsb-smg"}
          ]
        }
      ]
    },
    {
      "name": "Panzer Arms Han9",
      "status": "released",
      "added": "2026-06-21",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Metal trips by Wiseman Industry, allows for lever based FRTs",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://wisemanindustry.com/products.html?item=han9-trip-slip"}
          ]
        },
        {
          "text": "Printable trips are released in beta that allows for Hoffman's Trigger Kicker, ARC Fire and Casette style FRT usage. Limited testing, please use caution.",
          "links": [
            {"kind": "video", "label": "Show Footage by SpaghettiNorth on reddit.com", "url": "https://kg2g.github.io/FRTINFO/Footage/HAN9FRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://odysee.com/$/search?q=han%209"}
          ]
        }
      ]
    },
    {
      "name": "B&T TP9",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Released by Midnight Machine. Separate upper.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://midnightmachine.store/products/b-t-tp9-fr9-kit"}
          ]
        },
        {
          "text": "Released by Cloak Industries, developed by marksman guns and ammo. Two position, 3 position in development.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/Ra9jjKY_reA"},
            {"kind": "link", "label": "Show Product Link", "url": "https://cloak-industries.com/product/cloak-industries-assisted-reset-lever-kit-for-bt-tp9/"}
          ]
        },
        {
          "text": "In development by 009515 on reddit/x.com",
          "note": true,
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/TP9.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://muffintoptactical.com/tp9"}
          ]
        },
        {"text": "Duality Arms Co is working on a solution.", "note": true},
        {"text": "Gigliotti Rifleworks developing a FRT that works with their popular trigger", "note": true}
      ]
    },
    {
      "name": "Recession Ruger R3",
      "status": "released",
      "added": "2026-07-15",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Printable trip for super safety usage is available by @Espionage",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/RecessionRugerFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://odysee.com/@Espionage:e/Recession-Ruger-FRT-Trip-Bar:e"}
          ]
        }
      ]
    },
    {
      "name": "SIG P320",
      "status": "released",
      "added": "2026-01-10",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Texas Triggers's solution is released",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/P320FRTTexasTriggers.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://texastriggerusa.com/product/sig-p320-forced-reset-trigger-frt/"}
          ]
        },
        {
          "text": "Duality Arms Co. released a printable FRT for P320 for the community to manage and perfect. Currently is not considered reliable.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://cults3d.com/en/3d-model/gadget/duality-arms-co-p320-m17-m18-mamba-community-project"}
          ]
        },
        {
          "text": "An anon in the thread has a working model that's easily removable when needed.",
          "links": [
            {"kind": "video", "label": "Show Footage by @Fish_Will_Roll on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/P320.mp4"}
          ]
        }
      ]
    },
    {
      "name": "G-Force Blade",
      "status": "released",
      "added": "2026-08-16",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Trip for FRT usage is available by @tucks.prints on IG",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/gforceblade.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Walther PDP/PPQ",
      "status": "released",
      "added": "2026-08-11",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Released by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/waltherpdp.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/walther-pdp-ppq-a-r-t-reset-lever-kit/"}
          ]
        }
      ]
    },
    {
      "name": "M1919 Browning",
      "status": "released",
      "added": "2026-08-14",
      "type": ["lmg"],
      "caliber": [".308", ".30-06"],
      "items": [
        {
          "text": "Service available by @2acguns on IG",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/1919frt.mp4"},
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/1919frt2.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.2acguns.com/"}
          ]
        },
        {
          "text": "Developed and purchasable by Appalachian Arms, also works with M1917",
          "links": [
            {"kind": "videolink", "label": "Show Footage", "url": "https://player.odycdn.com/v6/streams/759def849c7b8e4bcf798190e296e90186966fad/615b14.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://apparmsco.com/product/browning-frt/"}
          ]
        }
      ]
    },
    {
      "name": "FN FS2000",
      "status": "released",
      "added": "2026-08-05",
      "type": ["rifle"],
      "caliber": ["5.56/.223"],
      "items": [
        {
          "text": "Available by Izhmash Arms on Gunbroker.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/f2000frt.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.gunbroker.com/all/search?keywords=uragan&sort=13&includesellers=3741297"}
          ]
        }
      ]
    },
    {
      "name": "HK G36 22LR",
      "status": "released",
      "added": "2026-06-29",
      "type": ["rifle"],
      "caliber": [".22 LR"],
      "items": [
        {
          "text": "Developed by Duality Arms Co.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/G3622LRFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://duality-arms.com/hk-g36-22lr-mamba-trigger/"}
          ]
        }
      ]
    },
    {
      "name": "Galil ACE",
      "status": "released",
      "added": "2026-05-28",
      "type": ["rifle"],
      "caliber": ["7.62x39", "5.56/.223"],
      "items": [
        {
          "text": "2 Position FRT by Karmic Tactical called \"Galil ACE SST\".",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/GALILFRT.mp4"},
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/sd3SrPSTa7U"},
            {"kind": "link", "label": "Show Product Link", "url": "https://karmictactical.com/products.html"}
          ]
        },
        {
          "text": "Gen 1 3 position FRT in development by D-lahhh on reddit.com",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/D-lahhhgalilACE.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Taurus RPC",
      "status": "released",
      "added": "2026-08-11",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Released by by Duality Arms Co, 3 position. The trip is on their website, but you have to 3D print the other components.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/taurusrpc.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://duality-arms.com/taurus-rcp-trip/"}
          ]
        },
        {
          "added": "2026-12-16",
          "text": "Complete kit released by smokeyprints2a",
          "links": [
            {"kind": "video", "label": "Show Footage by Richard Pierce on YT", "url": "https://kg2g.github.io/FRTINFO/Footage/TaurusRPCsmokeypoint2a.webm"},
            {"kind": "link", "label": "Show Product Link", "url": "https://smokeypoint2a.com/?product=taurus-rpc-active-trigger-reset"}
          ]
        }
      ]
    },
    {
      "name": "MAC 11/12 | Cobray | VMAC9",
      "status": "released",
      "added": "2026-08-09",
      "type": ["pcc"],
      "caliber": ["9mm", ".380 ACP"],
      "items": [
        {
          "text": "2 position version is released by Advanced reset tech. 3 position coming soon.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/advancedresettechmac11.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/mac-11-vmac9-mpa-2-position-a-r-t-system/"}
          ]
        }
      ]
    },
    {
      "name": "Daewoo Precision Industries USAS-12",
      "status": "released",
      "added": "2026-07-23",
      "type": ["shotgun"],
      "caliber": ["12 ga"],
      "items": [
        {
          "text": "@motusdevs on x.com developed a trip kit that allows for Atrius usage.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/USASFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://motusdevs.com/shop/p/product-5-f98ry-4ll53-cageg-cxhs5-hwk8w"}
          ]
        }
      ]
    },
    {
      "name": "Keltec CP33/CP30",
      "status": "released",
      "added": "2026-01-27",
      "type": ["pistol"],
      "caliber": [".22 LR", ".22 WMR"],
      "items": [
        {
          "text": "Released by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/CP33.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/art-33-active-reset-trigger-bar-keltec-cp33/"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/art-30c-cmr-30-active-reset-trigger-bar/"}
          ]
        }
      ]
    },
    {
      "name": "Taurus GX2/GX4",
      "status": "released",
      "added": "2026-10-25",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Released by Wiseman Industry",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://wisemanindustry.com/products.html?item=gx2-gx4-forced-reset-trigger"}
          ]
        },
        {
          "text": "Released by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/Taurus9mmFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/taurus-gx2-gx4-active-reset-trigger-system-for-taurus-gx-series/"}
          ]
        }
      ]
    },
    {
      "name": "Keltec CMR30/PMR30",
      "status": "released",
      "added": "2026-02-19",
      "type": ["pistol", "rifle"],
      "caliber": [".22 WMR"],
      "items": [
        {
          "text": "Released by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/PMR30-CMR30.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://advancedresettech.com/art-30-p-active-reset-trigger-bar-for-keltec-pmr-30/"}
          ]
        }
      ]
    },
    {
      "name": "MAC IX",
      "status": "released",
      "added": "2026-03-22",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Developed by 009515 on reddit/x.com; slip for usage of the ARC V2.",
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/MACIX.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/mac-ix/mac-ix-slip-trip-kit/"}
          ]
        }
      ]
    },
    {
      "name": "CMMG Dissent platform",
      "status": "released",
      "added": "2026-01-10",
      "type": ["rifle", "pcc"],
      "caliber": ["5.56/.223", ".300 BLK", "5.7x28", ".45 ACP", "9mm", ".308", "6.5 CM", "8.6 BLK"],
      "items": [
        {
          "text": "Slip trip kit available by ASDesigns.",
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/CMMGDISSENT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/dissent/"}
          ]
        }
      ]
    },
    {
      "name": "BCA PCC Uppers",
      "status": "released",
      "added": "2026-12-08",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Trip kit available by smokeypoint2a.",
          "links": [
            {
              "kind": "link",
              "label": "Show Product Link",
              "url": "https://smokeypoint2a.com/?product=bca-bufferless-pcc-kabuto-trip-kit-complete-drop-in-kit-with-hammer-kabuto"
            }
          ]
        }
      ]
    },
    {
      "name": "AP53",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["5.56/.223"],
      "items": [
        {
          "text": "ASDesigns is working on a drop in variant that works in standard HK lowers.",
          "links": [
            {"kind": "video", "label": "Show Footage by @s3igu2 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/ARKHAP53.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/arhk/"}
          ]
        },
        {
          "text": "Parabellum Combat Systems is working on a drop in variant that works in standard lowers.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://www.youtube.com/embed/jw7RiAgzTFY"}
          ]
        }
      ]
    },
    {
      "name": "HK G3/91",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": [".308"],
      "items": [
        {
          "text": "ASDesigns is working on a drop in variant that works in standard HK lowers.",
          "links": [
            {"kind": "video", "label": "Show Footage by @s3igu2 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/ARHKG3.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/arhk/"}
          ]
        }
      ]
    },
    {
      "name": "BRN-180",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["5.56/.223", ".300 BLK"],
      "items": [
        {
          "text": "ASDesigns is working on a slip trip.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/brn/brn-180-slip-trip-kit/"}
          ]
        },
        {
          "text": "Dark Star Defense is working on a slip trip solution as well.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://www.darkstardefense.us/products/brn-180-trip-for-frt"}
          ],
          "hidden": true
        }
      ]
    },
    {
      "name": "CZ Scorpion",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "Nexus Firearms is working on it to allow function with the Rarebreed trigger.",
          "links": [
            {"kind": "youtube", "label": "Show Footage", "url": "https://youtu.be/RsGceOia_D4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://nexusfirearms.com/frt-sc3/"}
          ]
        },
        {"text": "Teased by Duality Arms Co"}
      ]
    },
    {
      "name": "CZ BREN 2",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["5.56/.223", "7.62x39", ".300 BLK"],
      "items": [
        {
          "text": "Nexus Firearms is working on it to allow function with the Rarebreed trigger, this is a separate lower.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/CZBREN2.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://nexusfirearms.com/frt-bren-2-lower-receiver/"}
          ]
        },
        {
          "text": "Teaser store page confirming development, developed by @_009515. Separate lower that uses lever style FRTs like the ARC Fire.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/bren2_009515.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://muffintoptactical.com/cz-bren-2-ms-assisted-reset.html"}
          ]
        }
      ]
    },
    {
      "name": "FN M249S",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["lmg"],
      "caliber": ["5.56/.223"],
      "items": [
        {
          "text": "ASDesigns is working on it; requires separate lower.",
          "links": [
            {"kind": "video", "label": "Show Footage by @s3igu2 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/M249.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://activesafetydesigns.com/m249-saw/"}
          ]
        },
        {"text": "In development by Triggered Company (Partisan Triggers)"},
        {"text": "3D printed version in development"},
        {
          "text": "@motusdevs on x.com confirmed development for the platform as well",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/motusm249.mp4"}
          ]
        },
        {
          "text": "Reddit user Omnia_Dynamica developing a FRT for the platform",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/249SFRTHACKSAW.mp4"}
          ]
        }
      ]
    },
    {
      "name": "B&T KH9",
      "status": "dev",
      "hidden": true,
      "added": "2026-01-24",
      "items": [
        {"text": "East Valley Tactical will release support soon."}
      ]
    },
    {
      "name": "VZ58",
      "status": "dev",
      "hidden": true,
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": ["7.62x39"],
      "items": [
        {"text": "An anon in the thread is working on it, 3 position as well."}
      ]
    },
    {
      "name": "FAL",
      "status": "dev",
      "added": "2026-01-10",
      "type": ["rifle"],
      "caliber": [".308"],
      "items": [
        {"text": "In development by Triggered Company (Partisan Triggers)"}
      ]
    },
    {
      "name": "FN M240",
      "status": "dev",
      "added": "2026-01-30",
      "type": ["lmg"],
      "caliber": [".308"],
      "items": [
        {
          "text": "By @motusdevs on x.com",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/m240_2.mp4"},
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/m240_1.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Ruger Mini-14",
      "status": "dev",
      "added": "2026-01-28",
      "type": ["rifle"],
      "caliber": ["5.56/.223"],
      "items": [
        {
          "text": "One of the ASDesigns developers @_009515 showed footage of their FRT for the platform, unsure if ASDesigns will take it up as a project.",
          "links": [
            {"kind": "video", "label": "Show Footage by @_009515 on x.com", "url": "https://kg2g.github.io/FRTINFO/Footage/MINI14FRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://muffintoptactical.com/ruger-mini-14-assisted-reset.html"}
          ]
        }
      ]
    },
    {
      "name": "RPD",
      "status": "dev",
      "added": "2026-02-13",
      "type": ["lmg"],
      "caliber": ["7.62x39"],
      "items": [
        {"text": "Developed by Niche Tactical, looks to be a separate lower that allows for super safety usage. Images shown by @nichetactical on IG."}
      ]
    },
    {
      "name": "Panzer Arms AK12",
      "status": "dev",
      "added": "2026-03-27",
      "type": ["shotgun"],
      "caliber": ["12 ga"],
      "items": [
        {
          "text": "In development by Duality Arms Co.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/PanzerArmsAK12.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Beretta PMX",
      "status": "dev",
      "added": "2026-03-30",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "In development by Duality Arms Co, 3 position.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/dualitypmxfrt.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Intratec TEC-9",
      "status": "dev",
      "added": "2026-06-11",
      "type": ["pistol"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "In development by Mod_Sum on reddit.com",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/TEC9FRT1.mp4"},
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/TEC9FRT2.mp4"}
          ],
          "hidden": true
        },
        {
          "text": "In development by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/TEC9ART.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Norinco Tokarev",
      "status": "dev",
      "added": "2026-06-26",
      "type": ["pistol"],
      "caliber": ["7.62x25"],
      "items": [
        {
          "text": "In development by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/NorincoTokarevFRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "IWI Tavor X95",
      "status": "dev",
      "added": "2026-07-11",
      "type": ["rifle"],
      "caliber": ["5.56/.223", "9mm", ".308"],
      "items": [
        {
          "text": "In development by by D-lahhh on reddit.com, 9mm and .308 version also works.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/Tavorx95frt.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Ruger MK IV 22/45",
      "status": "dev",
      "added": "2026-07-27",
      "type": ["pistol"],
      "caliber": [".22 LR"],
      "items": [
        {
          "text": "Teaser store page confirming development.",
          "links": [
            {"kind": "link", "label": "Show Product Link", "url": "https://muffintoptactical.com/ruger-mk-iv-2245-assisted-reset.html"}
          ]
        }
      ]
    },
    {
      "name": "HK SP7 | Tommybuilt T7/NT7",
      "status": "dev",
      "hidden": true,
      "added": "2026-08-10",
      "type": ["pcc"],
      "caliber": ["4.6x30"],
      "items": [
        {
          "text": "3 position FRT in development by Dark Star Defense.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/sp7frt.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://www.darkstardefense.us/products/mp7-t7-nt7"}
          ]
        }
      ]
    },
    {
      "name": "M3A1 Grease Gun",
      "status": "dev",
      "added": "2026-09-27",
      "type": ["pcc"],
      "caliber": [".45 ACP"],
      "items": [
        {
          "text": "Announced by KineticTechProjects, allows for super safety usage. Works on reproduction models.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/m3a1greasegun.mp4"}
          ]
        }
      ]
    },
    {
      "name": "HK 416 22LR",
      "status": "dev",
      "added": "2026-10-01",
      "type": ["rifle"],
      "caliber": [".22 LR"],
      "items": [
        {"text": "Announced by Duality Arms Co."}
      ]
    },
    {
      "name": "Pistollo 77",
      "status": "dev",
      "added": "2026-10-07",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "FRT in development for the Pistollo 77 by jcjr1004 on reddit.com, 3 position lever in development.",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/Pistollo77FRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "PPS43",
      "status": "dev",
      "hidden": true,
      "added": "2026-10-16",
      "type": ["pcc"],
      "caliber": ["7.62x25"],
      "items": [
        {"text": "In development by reddit user @SolidYesterday1301"}
      ]
    },
    {
      "name": "Browning automatic rifle (BAR)",
      "status": "dev",
      "added": "2026-10-29",
      "type": ["lmg"],
      "caliber": [".30-06"],
      "items": [
        {
          "text": "In development by reddit user @SonOfDirtFarmer",
          "links": [
            {"kind": "image", "label": "Show Image", "url": "https://kg2g.github.io/FRTINFO/Images/BARFRT.jpeg"},
            {"kind": "link", "label": "Show Content Link", "url": "https://old.reddit.com/r/gunsmithing/comments/1xi56yx/bar_frt/"}
          ]
        }
      ]
    },
    {
      "name": "UZI",
      "status": "dev",
      "added": "2026-11-20",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "In development by Advanced Reset Tech",
          "links": [
            {"kind": "image", "label": "Show Image", "url": "https://kg2g.github.io/FRTINFO/Images/artuzi.png"}
          ]
        },
        {
          "added": "2026-12-26",
          "text": "In development by @Stubbs_GunGuy on x.com",
          "links": [
            {"kind": "image", "label": "Show Image", "url": "https://kg2g.github.io/FRTINFO/Images/uzi2.png"}
          ]
        }
      ]
    },
    {
      "name": "Taurus TXM",
      "status": "released",
      "added": "2026-11-26",
      "type": ["pistol"],
      "caliber": ["5.7x28", ".22 WMR"],
      "items": [
        {
          "text": "Developed by excess_arms",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/txmFRT.mp4"},
            {"kind": "link", "label": "Show Product Link", "url": "https://excessarms.com/rapid-disconnector-for-taurus-txm/"}
          ]
        }
      ]
    },
    {
      "name": "S&W Bodyguard 2.0",
      "status": "dev",
      "added": "2026-12-08",
      "type": ["pistol"],
      "caliber": [".380 ACP"],
      "items": [
        {
          "text": "In development by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/bodyguardFRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Hi-Point",
      "status": "dev",
      "added": "2026-12-10",
      "type": ["pistol", "pcc"],
      "caliber": ["9mm", ".45 ACP", ".380 ACP"],
      "items": [
        {
          "text": "In development by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/hipointFRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "Phoenix Arms Raven",
      "status": "dev",
      "added": "2026-12-11",
      "type": ["pistol"],
      "caliber": [".25 ACP"],
      "items": [
        {
          "text": "In development by Advanced Reset Tech",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/PhoenixArmsRavenFRT.mp4"}
          ]
        }
      ]
    },
    {
      "name": "GSG MP40",
      "status": "dev",
      "added": "2026-12-17",
      "type": ["pcc"],
      "caliber": ["9mm"],
      "items": [
        {
          "text": "In development by Big-Development7889 on reddit.com",
          "links": [
            {"kind": "video", "label": "Show Footage", "url": "https://kg2g.github.io/FRTINFO/Footage/gsgmp40frt.mp4"}
          ]
        }
      ]
    }
  ]
};
