/* FRTINFO test page.
 * Builds the page from data/frtinfo.js (window.FRTINFO), then turns each
 * platform into a card and adds search (typo tolerant, with highlighting), type and
 * caliber filters, sorting, collapsing, glossary tooltips, "what's new" and sharing.
 *
 * Optional attributes on each platform heading:
 *   <h3 data-added="2026-12-11" data-type="pistol" data-caliber="9mm, .45 ACP">Name</h3>
 *   data-added   date added: "Recently added" sort, NEW badge, "What's new" (missing = newest)
 *   data-type    comma list of: rifle, pistol, pcc, shotgun, lmg (see TYPES below)
 *   data-caliber comma list, free text; the Caliber menu is built from whatever is used
 */
(() => {
  "use strict";
  const PREVIEW = new URLSearchParams(location.search).has("preview");   // used by editor.html

  const run = DATA => {

  /* ======================================================================
   * Settings you may want to edit
   * ==================================================================== */
  const NEW_DAYS = 30;        // how long a platform shows the NEW badge
  const WHATS_NEW_COUNT = 6;  // how many platforms the "What's new" row shows

  // Platform types (set per platform with <h3 data-type="rifle,pcc">).
  const TYPES = {
    rifle: "Rifle",
    pistol: "Pistol",
    pcc: "PCC / SMG-style",
    shotgun: "Shotgun",
    lmg: "Belt-fed / LMG",
  };

  // Glossary. `match` finds the term in the text (first use per card gets a tooltip).
  const GLOSSARY = [
    { term: "FRT", match: /\bFRTs?\b/, def: "Forced reset trigger. Uses the gun's cycling action to push the trigger forward (reset) after each shot. You still pull the trigger for every shot." },
    { term: "Super safety", match: /\bsuper safet(?:y|ies)\b/i, def: "A 3-position AR-15 safety (safe / semi / forced reset), originally by Hoffman Tactical. It's a push-button safety, not a traditional lever-style selector. Adds forced reset through the safety instead of a full trigger pack." },
    { term: "Trip", match: /\btrips?\b/i, def: "The part the bolt carrier pushes on to force the trigger to reset. Many platforms need one added to work with an FRT." },
    { term: "Cassette", match: /\bcassette\b/i, def: "A self-contained trigger unit that drops into the lower as one piece." },
    { term: "Drop in", match: /\bdrop[- ]in\b/i, def: "Installs without permanently modifying the gun (no cutting or drilling)." },
    { term: "FCG", match: /\bFCG\b/, def: "Fire control group: the trigger, hammer, disconnector and their springs." },
    { term: "BCG", match: /\bBCGs?\b/, def: "Bolt carrier group. \"Full auto / M16 profile\" carriers have a longer rear section, which most forced reset parts need." },
    { term: "Low shelf", match: /\blow shelf\b/i, def: "Refers to the shelf at the back of an AR lower's trigger pocket. Some systems need a lower where it's cut low to make room for their parts." },
    { term: "Trigger cut", match: /\btrigger cut\b/i, def: "Some systems need part of the trigger cut or ground away to clear their parts." },
    { term: "2 / 3 position", match: /\b[23][- ]position\b/i, def: "Selector positions. 2 position: safe / forced reset. 3 position: safe / semi / forced reset." },
    { term: "Separate lower", match: /\bseparate lower\b/i, def: "A replacement lower or trigger housing made for FRT use, instead of modifying the original." },
    { term: "Milspec", match: /\bmil-?spec\b/i, def: "Standard military-spec dimensions, e.g. standard AR-15 trigger parts." },
  ];

  /* ======================================================================
   * Helpers
   * ==================================================================== */
  const $ = id => document.getElementById(id);
  const slug = s => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const host = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return url; } };
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } },
  };
  const fmtDate = d => d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  const today = new Date();
  const daysAgo = t => Math.floor((today - t) / 86400000);
  const ago = t => {
    const d = daysAgo(t);
    return d <= 0 ? "today" : d === 1 ? "yesterday" : d < 30 ? `${d} days ago` : fmtDate(new Date(t));
  };

  let toastTimer;
  const toast = msg => {
    const el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2200);
  };
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* ignore */ }
    ta.remove();
    return ok;
  };

  /* ======================================================================
   * 0. Build the content from the data
   * ==================================================================== */
  // Text may contain simple formatting; only <a href>, <b>, <i>, <br> are kept.
  const safeHtml = html => {
    const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
    const clean = node => [...node.childNodes].map(n => {
      if (n.nodeType === 3) return esc(n.nodeValue);
      if (n.nodeType !== 1) return "";
      const tag = n.tagName.toLowerCase(), inner = clean(n);
      if (tag === "br") return "<br>";
      if (tag === "b" || tag === "strong") return `<b>${inner}</b>`;
      if (tag === "i" || tag === "em") return `<i>${inner}</i>`;
      if (tag === "a") {
        const href = n.getAttribute("href") || "";
        return /^https?:\/\//i.test(href) ? `<a href="${esc(href)}" target="_blank" rel="noopener">${inner}</a>` : inner;
      }
      return inner;
    }).join("");
    return clean(doc.body.firstChild);
  };

  const LINK_TYPES = { youtube: "youtube", video: "video/mp4", videolink: "videolink", image: "image", link: "external", vendors: "linklist" };
  const buttonsHtml = (links, title) => {
    const ok = (links || []).filter(l => LINK_TYPES[l.kind]);
    return ok.map(l => {
      const extra = l.kind === "vendors"
        ? ` data-links="${esc(JSON.stringify((l.vendors || []).map(v => ({ label: v.label || host(v.url), url: v.url }))))}"`
        : ` data-src="${esc(l.url || "")}"`;
      return `<button class="video-toggle" data-type="${LINK_TYPES[l.kind]}" data-title="${esc(title)}"${extra}>${esc(l.label || "Show")}</button>`;
    }).join("") + ok.map(() => '<div class="video-embed" hidden></div>').join("");
  };

  // Products added to an existing platform carry their own date ("added"); mark them for
  // the NEW badge and "What's new". Name = heading, or the start of the bullet text.
  const plain = html => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.replace(/\s+/g, " ").trim(); };
  const shortName = it => {
    if (it.title) return it.title.trim();
    const words = plain(it.text || "").split(" ");
    return words.slice(0, 6).join(" ") + (words.length > 6 ? "…" : "");
  };
  const addedAttrs = it => (/^\d{4}-\d{2}-\d{2}$/.test(it.added || "")
    ? ` data-item-added="${esc(it.added)}" data-item-name="${esc(shortName(it))}"` : "");

  const shown = items => (items || []).filter(x => x && !x.hidden);   // "hidden": true = keep in file, don't show

  const itemHtml = (it, title, top = false) => {
    const text = safeHtml(it.text || "");
    const btns = buttonsHtml(it.links, title);
    const inner = text + (text && btns ? "<br>" : "") + btns;
    const sub = shown(it.items).length ? `<ul>${shown(it.items).map(x => itemHtml(x, title)).join("")}</ul>` : "";
    return `<li${top ? addedAttrs(it) : ""}>${it.note ? `<span class="note">${inner}</span>` : inner}${sub}</li>`;
  };

  const bodyHtml = (items, title) => {
    let html = "", pending = [];
    const flush = () => { if (pending.length) html += `<ul>${pending.map(x => itemHtml(x, title, true)).join("")}</ul>`; pending = []; };
    shown(items).forEach(it => {
      if (!it.title) { pending.push(it); return; }
      flush();
      html += `<b${addedAttrs(it)}>- ${esc(it.title)}</b>`;
      if (it.links && it.links.length) html += `<ul class="links-only"><li style="list-style: none;">${buttonsHtml(it.links, title)}</li></ul>`;
      if (it.text) html += `<div class="group-text">${safeHtml(it.text)}</div>`;
      if (shown(it.items).length) html += `<ul>${shown(it.items).map(x => itemHtml(x, title)).join("")}</ul>`;
    });
    flush();
    return html;
  };

  // Platform-wide info shown in its own box at the top of the card.
  const notesHtml = notes => {
    const list = (notes || []).map(n => String(n).trim()).filter(Boolean);
    return list.length ? `<div class="general-notes"><span class="general-notes-title">General notes</span><ul>${list.map(n => `<li>${safeHtml(n)}</li>`).join("")}</ul></div>` : "";
  };

  const colFor = { released: document.querySelector(".column-left"), dev: document.querySelector(".column-right") };
  (DATA.platforms || []).forEach(p => {
    if (p.hidden || !p.name) return;
    const col = colFor[p.status === "dev" ? "dev" : "released"];
    if (!col) return;
    const card = document.createElement("div");
    const h3 = document.createElement("h3");
    h3.textContent = p.name;
    if (p.added) h3.dataset.added = p.added;
    if (p.type && p.type.length) h3.dataset.type = [].concat(p.type).join(",");
    if (p.caliber && p.caliber.length) h3.dataset.caliber = [].concat(p.caliber).join(", ");
    const body = document.createElement("div");
    body.innerHTML = notesHtml(p.notes) + bodyHtml(p.items, p.name);
    card.append(h3, body);
    col.append(card);
  });

  /* ======================================================================
   * 1. Turn every platform into a card
   * ==================================================================== */
  const columns = [
    { el: document.querySelector(".column-left"), kind: "released", label: "Released" },
    { el: document.querySelector(".column-right"), kind: "dev", label: "In development" },
  ].filter(c => c.el);

  const cards = [];
  const usedIds = new Set();

  columns.forEach(col => {
    const h1 = col.el.querySelector(":scope > h1");
    if (h1) {
      h1.classList.add("column-title", `column-title--${col.kind}`);
      h1.insertAdjacentHTML("beforeend", ' <span class="count"></span>');
    }

    col.el.querySelectorAll("h3").forEach(h3 => {
      let card;
      if (h3.parentElement === col.el) {
        // Heading sits directly in the column (e.g. AR-15): wrap it with its following block.
        card = document.createElement("div");
        const next = h3.nextElementSibling;
        h3.before(card);
        card.append(h3);
        if (next && next.tagName !== "H3") card.append(next);
      } else {
        card = h3.parentElement;
      }

      card.classList.add("platform");
      card.dataset.kind = col.kind;

      const name = h3.textContent.trim();
      let id = slug(name) || "platform";
      while (usedIds.has(id)) id += "-2";
      usedIds.add(id);
      card.id = id;

      const body = h3.nextElementSibling;
      if (body) {
        body.removeAttribute("style");
        body.classList.add("platform-body");
        body.id = `${id}-body`;
      }

      h3.classList.add("platform-title");
      h3.innerHTML =
        `<button type="button" class="collapse-toggle" aria-expanded="true" aria-controls="${id}-body">` +
        `<span class="chev" aria-hidden="true"></span><span class="name">${esc(name)}</span></button>` +
        (PREVIEW
          ? `<a class="anchor" href="#${id}" title="Edit this platform" aria-label="Edit ${esc(name)}">#</a>`
          : `<a class="anchor" href="#${id}" title="Copy link to this platform" aria-label="Copy link to ${esc(name)}">#</a>`) +
        '<button type="button" class="card-top" title="Back to the top of the page">↑ Top</button>';

      // Hidden ✎ in the card's bottom-right corner: shows only when the mouse is right on it.
      // Opens this platform in the editor (not shown inside the editor's own preview).
      card.style.position = "relative";
      if (!PREVIEW) {
        card.insertAdjacentHTML("beforeend",
          `<a class="edit-corner" href="editor.html?edit=${encodeURIComponent(name)}" tabindex="-1" title="Edit in the editor" aria-label="Edit ${esc(name)}">✎</a>`);
      }

      const types = (h3.dataset.type || "").split(",").map(t => t.trim()).filter(t => TYPES[t]);
      const calibers = (h3.dataset.caliber || "").split(",").map(t => t.trim()).filter(Boolean);
      const tagText = [...types.map(t => TYPES[t]), ...calibers].join(" ").toLowerCase();

      // Text for searching: visible text + vendor names/URLs hidden in buttons.
      const visible = card.textContent.toLowerCase().replace(/\s+/g, " ");
      const vendorText = [...card.querySelectorAll("[data-links]")]
        .map(b => { try { return JSON.parse(b.dataset.links).map(l => l.label + " " + l.url).join(" "); } catch { return ""; } })
        .join(" ");
      const srcText = [...card.querySelectorAll("[data-src]")].map(b => b.dataset.src).join(" ");
      const text = (visible + " " + tagText + " " + vendorText + " " + srcText).toLowerCase();
      const words = [...new Set(text.split(/[^a-z0-9]+/).filter(w => w.length >= 3))];

      const added = h3.dataset.added ? new Date(h3.dataset.added + "T00:00:00") : null;
      const addedOk = added && !isNaN(added);
      const meta = document.createElement("span");
      meta.className = "meta";
      meta.innerHTML =
        `<span class="match-count" hidden></span>` +
        (addedOk && daysAgo(added) <= NEW_DAYS ? '<span class="badge-new">New</span>' : "") +
        (addedOk ? `<span class="added" title="Added to the list">Added ${esc(fmtDate(added))}</span>` : "");
      h3.append(meta);

      if (types.length || calibers.length) {
        const tags = document.createElement("div");
        tags.className = "tags";
        tags.innerHTML =
          types.map(t => `<span class="tag tag-type">${esc(TYPES[t])}</span>`).join("") +
          calibers.map(cal => `<span class="tag">${esc(cal)}</span>`).join("");
        h3.after(tags);
      }

      // Products added later than the platform itself (own "added" date).
      const platformTime = addedOk ? added.getTime() : -Infinity;
      const products = [...card.querySelectorAll("[data-item-added]")].map(el => {
        const t = new Date(el.dataset.itemAdded + "T00:00:00").getTime();
        return { el, name: el.dataset.itemName, added: t };
      }).filter(p => !isNaN(p.added) && p.added > platformTime);
      products.forEach(p => {
        if (daysAgo(p.added) > NEW_DAYS) return;
        const badge = Object.assign(document.createElement("span"), { className: "badge-new badge-item", textContent: "New", title: `Added ${fmtDate(new Date(p.added))}` });
        if (p.el.tagName === "B") p.el.append(" ", badge); else p.el.prepend(badge, " ");
      });
      const latest = Math.max(addedOk ? added.getTime() : -Infinity, ...products.map(p => p.added));

      cards.push({
        card, name, id, kind: col.kind, text, visible, words, body, types, calibers, products,
        order: cards.length,
        added: addedOk ? added.getTime() : Infinity,
        latest: isFinite(latest) ? latest : Infinity,     // newest of platform + its products
        toggle: h3.querySelector(".collapse-toggle"),
        matchCount: meta.querySelector(".match-count"),
      });
    });
  });

  document.querySelectorAll(".platform li").forEach(li => {
    if (li.querySelector(":scope > .note")) li.classList.add("has-note");
  });

  const cardById = id => cards.find(c => c.id === id);

  /* ======================================================================
   * 2. Collapse / expand
   * ==================================================================== */
  const setCollapsed = (c, collapsed) => {
    c.card.classList.toggle("collapsed", collapsed);
    c.toggle.setAttribute("aria-expanded", String(!collapsed));
  };
  cards.forEach(c => c.toggle.addEventListener("click", () => setCollapsed(c, !c.card.classList.contains("collapsed"))));

  const setAll = collapsed => {
    cards.forEach(c => setCollapsed(c, collapsed));
    store.set("frtinfo-view", collapsed ? "compact" : "expanded");
  };
  $("collapse-all").addEventListener("click", () => setAll(true));
  $("expand-all").addEventListener("click", () => setAll(false));
  if (store.get("frtinfo-view") === "compact") cards.forEach(c => setCollapsed(c, true));

  // Inside the editor's preview: clicking a card (anywhere that isn't a button, link or
  // player) opens that platform in the editor. Dragging to select text doesn't count.
  if (PREVIEW) {
    document.addEventListener("click", e => {
      const card = e.target.closest(".platform");
      if (!card || e.target.closest("a, button, input, select, textarea, summary, video, audio, iframe, label, abbr")) return;
      if (String(window.getSelection?.() || "").trim()) return;
      window.parent.postMessage({ type: "frtinfo-edit", name: card.querySelector(".platform-title .name").textContent }, "*");
    });
  }

  // "#" next to a title copies a direct link.
  document.addEventListener("click", async e => {
    const a = e.target.closest(".platform-title .anchor");
    if (!a) return;
    e.preventDefault();
    if (PREVIEW) {
      // Inside the editor's preview: "#" opens this platform in the editor instead.
      window.parent.postMessage({ type: "frtinfo-edit", name: a.closest(".platform").querySelector(".platform-title .name").textContent }, "*");
      return;
    }
    const url = location.href.split("#")[0].split("?")[0] + a.getAttribute("href");
    history.replaceState(null, "", a.getAttribute("href"));
    toast((await copy(url)) ? "Link copied" : url);
  });

  /* ======================================================================
   * 3. Glossary (panel + tooltips on first use in each card)
   * ==================================================================== */
  $("glossary").innerHTML = GLOSSARY.map(g => `<dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd>`).join("");

  const TERM_SKIP = "button, a, h3, abbr, script, style";
  cards.forEach(c => {
    if (!c.body) return;
    GLOSSARY.forEach(g => {
      const walker = document.createTreeWalker(c.body, NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.parentElement.closest(TERM_SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
      });
      while (walker.nextNode()) {
        const node = walker.currentNode;
        const m = g.match.exec(node.nodeValue);
        if (!m) continue;
        const after = node.splitText(m.index);
        after.nodeValue = after.nodeValue.slice(m[0].length);
        const abbr = document.createElement("abbr");
        abbr.className = "term";
        abbr.tabIndex = 0;
        abbr.dataset.def = g.def;
        abbr.textContent = m[0];
        after.before(abbr);
        break; // first use only
      }
    });
  });

  const tip = $("tooltip");
  let tipFor = null;
  const showTip = el => {
    tipFor = el;
    tip.textContent = el.dataset.def;
    tip.hidden = false;
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth, h = tip.offsetHeight;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8);
    let top = r.bottom + 8;
    if (top + h > window.innerHeight - 8) top = r.top - h - 8;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
  };
  const hideTip = () => { tip.hidden = true; tipFor = null; };
  document.addEventListener("mouseover", e => { const t = e.target.closest(".term"); if (t) showTip(t); });
  document.addEventListener("mouseout", e => { if (e.target.closest(".term")) hideTip(); });
  document.addEventListener("focusin", e => { const t = e.target.closest(".term"); if (t) showTip(t); });
  document.addEventListener("focusout", e => { if (e.target.closest(".term")) hideTip(); });
  document.addEventListener("click", e => {
    const t = e.target.closest(".term");
    if (t) { if (tipFor === t && !tip.hidden) hideTip(); else showTip(t); }
    else if (!tip.hidden) hideTip();
  });
  window.addEventListener("scroll", () => { if (!tip.hidden) hideTip(); }, { passive: true });

  /* ======================================================================
   * 4. Typo-tolerant matching
   * ==================================================================== */
  // Optimal string alignment distance (Levenshtein + swapped neighbours), stops early above max.
  const distance = (a, b, max) => {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev2 = null, prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let rowMin = i;
      for (let j = 1; j <= b.length; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, prev2[j - 2] + 1);
        cur[j] = v;
        if (v < rowMin) rowMin = v;
      }
      if (rowMin > max) return max + 1;
      prev2 = prev; prev = cur;
    }
    return prev[b.length];
  };
  const allowedTypos = term => (term.length >= 8 ? 2 : term.length >= 4 ? 1 : 0);

  // Short terms only use close matches when they appear nowhere on the page exactly
  // (so "glock" doesn't also pull in "blocker").
  const matchTerm = (c, term, fuzzyOk) => {
    const exact = c.text.includes(term);
    const max = allowedTypos(term);
    if (!fuzzyOk || !max || /[^a-z0-9]/.test(term)) return exact ? { needles: [term] } : null;
    const hits = c.words.filter(w =>
      distance(term, w, max) <= max ||
      // still typing: compare against the start of longer words
      (w.length > term.length && distance(term, w.slice(0, term.length), max) <= max));
    if (exact) return { needles: [term, ...hits.filter(w => !w.includes(term))] };
    return hits.length ? { needles: hits } : null;
  };

  /* ======================================================================
   * 5. Highlighting
   * ==================================================================== */
  const HL_SKIP = "script, style, mark, .meta, .anchor, select, option";

  const clearHighlights = root => {
    root.querySelectorAll("mark.hit").forEach(m => {
      const parent = m.parentNode;
      m.replaceWith(document.createTextNode(m.textContent));
      parent.normalize();
    });
    root.querySelectorAll(".hit-hidden").forEach(b => { b.classList.remove("hit-hidden"); b.removeAttribute("title"); });
  };

  const highlight = (root, re) => {
    if (!re) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: n => (!n.nodeValue.trim() || n.parentElement.closest(HL_SKIP)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
      const str = node.nodeValue;
      re.lastIndex = 0;
      if (!re.test(str)) return;
      re.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0, m;
      while ((m = re.exec(str))) {
        if (!m[0]) { re.lastIndex++; continue; }
        frag.append(str.slice(last, m.index));
        const mark = document.createElement("mark");
        mark.className = "hit";
        mark.textContent = m[0];
        frag.append(mark);
        last = m.index + m[0].length;
      }
      frag.append(str.slice(last));
      node.replaceWith(frag);
    });
  };

  // Buttons whose hidden content (vendor list / URL) matched get an outline.
  const markHiddenHits = (card, re) => {
    if (!re) return;
    card.querySelectorAll(".video-toggle").forEach(b => {
      if (b.getAttribute("aria-expanded") === "true") return;
      let hidden = b.dataset.src || "";
      if (b.dataset.links) { try { hidden += " " + JSON.parse(b.dataset.links).map(l => l.label + " " + l.url).join(" "); } catch { /* ignore */ } }
      re.lastIndex = 0;
      if (re.test(hidden)) { b.classList.add("hit-hidden"); b.title = "Your search matches something inside"; }
    });
  };

  /* ======================================================================
   * 6. Media / link toggles (same pairing rules as the main page)
   * ==================================================================== */
  const iconFor = type => (type === "linklist" ? "🛒" : type === "external" ? "🔗" : type === "image" ? "🖼" : "▶");

  document.querySelectorAll("li").forEach(li => {
    const buttons = [...li.querySelectorAll(".video-toggle")].filter(b => b.closest("li") === li);
    const boxes = [...li.querySelectorAll(".video-embed")].filter(b => b.closest("li") === li);

    buttons.forEach((button, i) => {
      const box = boxes[i];
      if (!box) return;
      const type = button.dataset.type || "";
      const label = button.textContent.trim();
      button.type = "button";
      button.classList.add(`kind-${type.startsWith("video/") || type === "youtube" || type === "videolink" ? "video" : type}`);
      button.innerHTML = `<span class="ico" aria-hidden="true">${iconFor(type)}</span><span>${esc(label)}</span>`;
      button.setAttribute("aria-expanded", "false");

      button.addEventListener("click", () => {
        const card = button.closest(".platform");
        if (button.getAttribute("aria-expanded") === "true") {
          box.hidden = true;
          box.innerHTML = "";          // stops any playing video
          button.setAttribute("aria-expanded", "false");
          if (card) markHiddenHits(card, card._hitRe);
          return;
        }

        let src = button.dataset.src || "";
        const title = esc(button.dataset.title || "");

        if (type === "youtube") {
          const m = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/);
          if (m) src = `https://www.youtube-nocookie.com/embed/${m[1]}`;
        }

        if (type === "image") {
          box.innerHTML = `<a class="image-wrap" href="${esc(src)}" target="_blank" rel="noopener" title="Open full size"><img src="${esc(src)}" alt="${title}"></a>`;
        } else if (type === "videolink") {
          // Footage hosted elsewhere (Instagram, X, Rumble, Vimeo...): most of those sites block embedding, so link out.
          box.innerHTML = `<ul class="link-list"><li><a href="${esc(src)}" target="_blank" rel="noopener">▶ Watch on ${esc(host(src))} ↗<span class="url">${esc(src)}</span></a></li></ul>`;
        } else if (type === "external") {
          box.innerHTML = `<ul class="link-list"><li><a href="${esc(src)}" target="_blank" rel="noopener">${esc(host(src))}<span class="url">${esc(src)}</span></a></li></ul>`;
        } else if (type === "linklist") {
          let links = [];
          try { links = JSON.parse(button.dataset.links); } catch { /* bad JSON in data-links */ }
          box.innerHTML = `<ul class="link-list link-grid">${links.map(l =>
            `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(host(l.url))}</a></li>`).join("")}</ul>`;
        } else if (type.startsWith("video/")) {
          box.innerHTML = `<div class="embed-wrap"><video controls playsinline preload="metadata" src="${esc(src)}" title="${title}"></video></div>`;
        } else {
          box.innerHTML = `<div class="embed-wrap"><iframe src="${esc(src)}" title="${title}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
        }
        box.hidden = false;
        button.setAttribute("aria-expanded", "true");
        button.classList.remove("hit-hidden");
        button.removeAttribute("title");
        if (card) highlight(box, card._hitRe);
      });
    });
  });

  /* ======================================================================
   * 7. Jump-to index and "What's new"
   * ==================================================================== */
  const index = $("index");
  const chipLists = {};
  columns.forEach(col => {
    const list = cards.filter(c => c.kind === col.kind);
    const group = document.createElement("div");
    group.className = `index-group index-group--${col.kind}`;
    group.innerHTML = `<h4>${col.label} <span>${list.length}</span></h4>` +
      `<div class="chips">${list.map(c => `<a class="chip" href="#${c.id}" data-for="${c.id}">${esc(c.name)}</a>`).join("")}</div>`;
    index.append(group);
    chipLists[col.kind] = group.querySelector(".chips");
  });
  const chipFor = id => index.querySelector(`[data-for="${id}"]`);

  // Newest platforms and newest products (added to an existing platform), mixed by date.
  const newest = [
    ...cards.filter(c => c.added !== Infinity).map(c => ({ c, added: c.added })),
    ...cards.flatMap(c => c.products.map(p => ({ c, p, added: p.added }))),
  ].sort((a, b) => b.added - a.added).slice(0, WHATS_NEW_COUNT);
  if (newest.length) {
    $("wn-list").innerHTML = newest.map((n, k) =>
      `<a class="wn-item wn-item--${n.c.kind}" href="#${n.c.id}"${n.p ? ` data-wn="${k}"` : ""}><span class="dot"></span>` +
      (n.p ? `<span class="wn-name">${esc(n.p.name)}</span><span class="wn-in">in ${esc(n.c.name)}</span>`
           : `<span class="wn-name">${esc(n.c.name)}</span>`) +
      `<span class="wn-when">${n.c.kind === "dev" ? "In dev · " : ""}${esc(ago(n.added))}</span></a>`).join("");
    $("whats-new").hidden = false;
    // Product entries: open the platform and scroll to the product itself.
    $("wn-list").addEventListener("click", e => {
      const a = e.target.closest("[data-wn]");
      if (!a) return;
      e.preventDefault();
      const { c, p } = newest[Number(a.dataset.wn)];
      reveal(c.id);
      history.replaceState(null, "", `#${c.id}`);
      p.el.scrollIntoView({ block: "center" });
      p.el.classList.remove("flash");
      void p.el.offsetWidth;
      p.el.classList.add("flash");
    });
  }

  /* ======================================================================
   * 8. Last updated (asks GitHub when hosted on github.io)
   * ==================================================================== */
  const updated = $("updated");
  const latestAdded = newest[0]?.added;
  const showUpdated = (label, date) => {
    updated.textContent = `${label} ${fmtDate(date)}`;
    updated.hidden = false;
  };
  (async () => {
    if (location.hostname.endsWith(".github.io")) {
      const owner = location.hostname.split(".")[0];
      const parts = location.pathname.split("/").filter(Boolean);
      const repo = parts.shift();
      parts.pop();                                   // drop the page name
      const path = [...parts, "data/frtinfo.js"].join("/");   // content lives in the data file
      const key = `frtinfo-updated:${path}`;
      try {
        let iso = sessionStorage.getItem(key);
        if (!iso) {
          const r = await fetch(`https://api.github.com/repos/${owner}/${repo}/commits?path=${encodeURIComponent(path)}&per_page=1`);
          if (r.ok) iso = (await r.json())[0]?.commit?.committer?.date;
          if (iso) sessionStorage.setItem(key, iso);
        }
        if (iso) { showUpdated("Updated", new Date(iso)); return; }
      } catch { /* offline or rate limited: fall through */ }
    }
    if (latestAdded) showUpdated("Latest addition", new Date(latestAdded));
  })();

  /* ======================================================================
   * 9. Search, filters (type/caliber narrow each other), sort, shareable URL
   * ==================================================================== */
  const search = $("search");
  const sortSelect = $("sort");
  const filterButtons = [...document.querySelectorAll(".filter")];
  let filter = "all";

  const typeSel = $("type-filter");
  const calSel = $("cal-filter");
  const allTypes = Object.keys(TYPES).filter(t => cards.some(c => c.types.includes(t)));
  const allCalibers = [...new Set(cards.flatMap(c => c.calibers))];
  const typeOk = c => !typeSel.value || c.types.includes(typeSel.value);
  const calOk = c => !calSel.value || c.calibers.includes(calSel.value);

  // Rebuild a dropdown so it only offers choices that still have results.
  // `pool` = platforms matching everything except this dropdown itself.
  const fillSelect = (sel, anyLabel, values, label, pool, key, sortByCount) => {
    const counts = new Map();
    pool.forEach(c => c[key].forEach(v => counts.set(v, (counts.get(v) || 0) + 1)));
    let list = values.filter(v => counts.has(v) || v === sel.value);
    if (sortByCount) list.sort((a, b) => (counts.get(b) || 0) - (counts.get(a) || 0) || a.localeCompare(b, undefined, { numeric: true }));
    const keep = sel.value;
    sel.innerHTML = `<option value="">${anyLabel}</option>` +
      list.map(v => `<option value="${esc(v)}">${esc(label(v))} (${counts.get(v) || 0})</option>`).join("");
    sel.value = keep;
  };

  const sorters = {
    page: (a, b) => a.order - b.order,
    newest: (a, b) => b.latest - a.latest || a.order - b.order,
    oldest: (a, b) => a.added - b.added || a.order - b.order,
    az: (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" }),
    za: (a, b) => b.name.localeCompare(a.name, undefined, { numeric: true, sensitivity: "base" }),
  };
  const applySort = () => {
    const cmp = sorters[sortSelect.value] || sorters.page;
    columns.forEach(col => {
      cards.filter(c => c.kind === col.kind).sort(cmp).forEach(c => {
        col.el.append(c.card);                 // h1 stays first; cards follow in sorted order
        chipLists[col.kind].append(chipFor(c.id));
      });
    });
  };

  // Keep the address bar in sync so the current view can be shared.
  const syncUrl = () => {
    const p = new URLSearchParams();
    if (search.value.trim()) p.set("q", search.value.trim());
    if (filter !== "all") p.set("show", filter);
    if (typeSel.value) p.set("type", typeSel.value);
    if (calSel.value) p.set("cal", calSel.value);
    if (sortSelect.value !== "page") p.set("sort", sortSelect.value);
    const qs = p.toString();
    history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  };

  const apply = () => {
    const terms = [...new Set(search.value.toLowerCase().trim().split(/\s+/).filter(Boolean))];
    // Long words (7+ letters) always allow close matches; short ones only when nothing matches exactly.
    const fuzzyOk = Object.fromEntries(terms.map(t => [t, t.length >= 7 || !cards.some(c => c.text.includes(t))]));
    const shown = { released: 0, dev: 0 };
    const fuzzyWords = new Set();

    cards.forEach(c => {
      clearHighlights(c.card);
      c.card._hitRe = null;

      // base = Released/In development + search; type/caliber are applied on top.
      let ok = filter === "all" || filter === c.kind;
      const needles = [];
      if (ok) {
        for (const t of terms) {
          const m = matchTerm(c, t, fuzzyOk[t]);
          if (!m) { ok = false; break; }
          needles.push(...m.needles);
          m.needles.filter(w => w !== t && !w.includes(t)).forEach(w => fuzzyWords.add(w));
        }
      }
      c.base = ok;
      ok = ok && typeOk(c) && calOk(c);

      c.card.hidden = !ok;
      const chip = chipFor(c.id);
      if (chip) chip.hidden = !ok;
      c.matchCount.hidden = true;
      if (!ok) return;
      shown[c.kind]++;

      if (needles.length) {
        const parts = [...new Set(needles.map(n => n.toLowerCase()))].sort((a, b) => b.length - a.length).map(reEsc);
        c.card._hitRe = new RegExp(parts.join("|"), "gi");
        highlight(c.card, c.card._hitRe);
        markHiddenHits(c.card, c.card._hitRe);
        // Collapsed cards show how many matches they're hiding.
        const n = (c.body?.querySelectorAll("mark.hit").length || 0) + c.card.querySelectorAll(".hit-hidden").length;
        if (n) { c.matchCount.textContent = `${n} match${n === 1 ? "" : "es"}`; c.matchCount.hidden = false; }
      }
    });

    columns.forEach(col => {
      col.el.hidden = shown[col.kind] === 0;
      const count = col.el.querySelector(".column-title .count");
      if (count) count.textContent = shown[col.kind];
    });
    document.querySelector(".two-columns")?.classList.toggle("single", columns.filter(c => !c.el.hidden).length < 2);

    filterButtons.forEach(x => x.classList.toggle("is-active", x.dataset.filter === filter));
    fillSelect(typeSel, "Any type", allTypes, t => TYPES[t], cards.filter(c => c.base && calOk(c)), "types", false);
    fillSelect(calSel, "Any caliber", allCalibers, v => v, cards.filter(c => c.base && typeOk(c)), "calibers", true);

    const total = shown.released + shown.dev;
    const filtering = terms.length || filter !== "all" || typeSel.value || calSel.value;
    typeSel.classList.toggle("is-active", !!typeSel.value);
    calSel.classList.toggle("is-active", !!calSel.value);
    $("no-results").hidden = total > 0;
    let html = filtering
      ? `Showing <b>${total}</b> of ${cards.length} platforms`
      : `<b>${cards.filter(c => c.kind === "released").length}</b> released · <b>${cards.filter(c => c.kind === "dev").length}</b> in development`;
    if (fuzzyWords.size && total) {
      const list = [...fuzzyWords].slice(0, 6).map(w => `<span class="fuzzy">${esc(w)}</span>`).join(", ");
      html += ` <span class="fuzzy-note">· including close matches: ${list}${fuzzyWords.size > 6 ? "…" : ""}</span>`;
    }
    $("stats").innerHTML = html;
    syncUrl();
  };

  const clearAll = () => {
    search.value = "";
    filter = "all";
    typeSel.value = "";
    calSel.value = "";
    apply();
  };

  let timer;
  search.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(apply, 120); });
  filterButtons.forEach(b => b.addEventListener("click", () => { filter = b.dataset.filter; apply(); }));
  typeSel.addEventListener("change", apply);
  calSel.addEventListener("change", apply);
  sortSelect.addEventListener("change", () => { store.set("frtinfo-sort", sortSelect.value); applySort(); syncUrl(); });
  $("clear-all").addEventListener("click", clearAll);
  $("share").addEventListener("click", async () => {
    syncUrl();
    const url = location.href.split("#")[0];
    toast((await copy(url)) ? "Link to this view copied" : url);
  });

  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== search && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)) {
      e.preventDefault(); search.focus();
    } else if (e.key === "Escape") {
      if (!tip.hidden) hideTip();
      if (document.activeElement === search) { search.value = ""; apply(); search.blur(); }
    }
  });

  // Going to a platform (index, What's new, shared #link) un-hides and expands it.
  const reveal = id => {
    const c = cardById(id);
    if (!c) return;
    if (c.card.hidden) clearAll();
    setCollapsed(c, false);
  };
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]:not(.anchor)');
    if (a && cardById(a.getAttribute("href").slice(1))) reveal(a.getAttribute("href").slice(1));
  });
  window.addEventListener("hashchange", () => reveal(location.hash.slice(1)));

  /* ======================================================================
   * 10. Theme
   * ==================================================================== */
  const themeBtn = $("theme");
  const paintThemeBtn = () => {
    const light = document.documentElement.dataset.theme === "light";
    themeBtn.textContent = light ? "☾" : "☀";
    themeBtn.title = light ? "Switch to dark theme" : "Switch to light theme";
  };
  themeBtn.addEventListener("click", () => {
    const light = document.documentElement.dataset.theme !== "light";
    document.documentElement.dataset.theme = light ? "light" : "dark";
    store.set("frtinfo-theme", light ? "light" : "dark");
    paintThemeBtn();
  });
  paintThemeBtn();

  /* ======================================================================
   * 11. Start: read the URL (shared links), then saved preferences
   * ==================================================================== */
  const params = new URLSearchParams(location.search);
  const savedSort = store.get("frtinfo-sort");
  if (params.get("sort") && sorters[params.get("sort")]) sortSelect.value = params.get("sort");
  else if (savedSort && sorters[savedSort]) sortSelect.value = savedSort;
  if (params.get("q")) search.value = params.get("q");
  if (["released", "dev"].includes(params.get("show"))) filter = params.get("show");
  // Options are built inside apply(), so add the shared value first, then let apply() tidy up.
  const preset = (sel, v, ok) => { if (v && ok) { sel.add(new Option(v, v)); sel.value = v; } };
  preset(typeSel, params.get("type"), allTypes.includes(params.get("type")));
  preset(calSel, params.get("cal"), allCalibers.includes(params.get("cal")));

  applySort();
  apply();
  if (location.hash) {
    reveal(location.hash.slice(1));
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }

  /* ======================================================================
   * 12. Back to top
   * ==================================================================== */
  const toTop = $("to-top");
  const onScroll = () => { toTop.hidden = window.scrollY < 800; };
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.addEventListener("click", e => { if (e.target.closest(".card-top")) window.scrollTo({ top: 0, behavior: "smooth" }); });
  onScroll();

  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("preload")));
  };

  /* ======================================================================
   * Start: normally from data/frtinfo.js; in preview mode, from editor.html
   * ==================================================================== */
  if (PREVIEW) {
    document.documentElement.classList.add("is-preview");   // "#" always visible: click to edit
    let started = false;
    window.addEventListener("message", e => {
      if (started || !e.data || e.data.type !== "frtinfo-preview") return;
      started = true;
      run(e.data.data);
      // Jump to the platform being edited.
      const target = [...document.querySelectorAll(".platform")]
        .find(c => c.querySelector(".platform-title .name")?.textContent === e.data.focus);
      if (target) {
        target.classList.remove("collapsed");
        document.documentElement.style.scrollBehavior = "auto";
        target.scrollIntoView({ block: "start" });
      }
    });
    window.parent.postMessage({ type: "frtinfo-preview-ready" }, "*");
  } else if (window.FRTINFO && Array.isArray(window.FRTINFO.platforms)) {
    run(window.FRTINFO);
  } else {
    document.getElementById("load-error").hidden = false;
    document.documentElement.classList.remove("preload");
  }
})();
