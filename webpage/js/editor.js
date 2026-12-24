/* FRTINFO editor: edit data/frtinfo.js with forms, preview live, copy the result to GitHub.
 * Everything stays in this browser (no accounts, no uploads). */
(() => {
  "use strict";

  /* ---------------------------------------------------------------- setup */
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const host = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return ""; } };
  const today = () => new Date().toISOString().slice(0, 10);
  const DRAFT_KEY = "frtinfo-editor-draft";
  // Short fingerprint of a file's text, to tell whether the draft was made from the current file.
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) | 0; return `${s.length}:${h >>> 0}`; };

  const TYPES = { rifle: "Rifle", pistol: "Pistol", pcc: "PCC / SMG-style", shotgun: "Shotgun", lmg: "Belt-fed / LMG" };
  const KINDS = {
    youtube: { label: "YouTube footage", def: "Show Footage", ph: "https://youtu.be/…" },
    video:   { label: "Video file",      def: "Show Footage", ph: "file name in Footage/, e.g. GlockFRT.mp4 — or a full https:// link" },
    image:   { label: "Image",           def: "Show Image",   ph: "file name in Images/, e.g. ar15-lower.jpg — or a full https:// link" },
    videolink: { label: "Video link (other site)", def: "Show Footage", ph: "https://… (Instagram, X, Rumble, Vimeo, TikTok…)" },
    link:    { label: "Product link",    def: "Show Product Link", ph: "https://…" },
    vendors: { label: "Vendor list",     def: "Recommended Vendors" },
  };

  let data = null;          // { platforms: [...] }
  let sentText = null;      // file text last copied/downloaded for saving to GitHub
  let original = "";        // file text as loaded (to know if anything changed)
  let current = null;       // selected platform object

  let toastTimer;
  const toast = msg => {
    const el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
  };

  /* ---------------------------------------------------------------- file format */
  const HEADER = `/*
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
`;

  // Same layout as the converter: small objects on one line, everything else indented.
  const fmt = (v, ind = 0) => {
    const pad = "  ".repeat(ind);
    const flat = x => x === null || typeof x !== "object";
    if (Array.isArray(v)) {
      if (v.every(flat)) return "[" + v.map(x => JSON.stringify(x)).join(", ") + "]";
      return "[\n" + v.map(x => `${pad}  ${fmt(x, ind + 1)}`).join(",\n") + "\n" + pad + "]";
    }
    if (v && typeof v === "object") {
      const one = "{" + Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${JSON.stringify(x)}`).join(", ") + "}";
      if (Object.values(v).every(flat) && one.length < 160) return one;
      return "{\n" + Object.entries(v).map(([k, x]) => `${pad}  ${JSON.stringify(k)}: ${fmt(x, ind + 1)}`).join(",\n") + "\n" + pad + "}";
    }
    return JSON.stringify(v);
  };

  // Clean copy in a fixed key order, dropping empty fields.
  const tidyLink = l => {
    const o = { kind: l.kind, label: (l.label || "").trim() || KINDS[l.kind]?.def || "Show" };
    if (l.kind === "vendors") o.vendors = (l.vendors || []).filter(v => v.url).map(v => ({ label: v.label || host(v.url), url: v.url }));
    else o.url = (l.url || "").trim();
    return o;
  };
  const tidyItem = it => {
    const o = {};
    if ((it.title || "").trim()) o.title = it.title.trim();
    if ((it.text || "").trim()) o.text = it.text.trim();
    if (it.note) o.note = true;
    const links = (it.links || []).map(tidyLink).filter(l => l.kind === "vendors" ? l.vendors.length : l.url);
    if (links.length) o.links = links;
    const items = (it.items || []).map(tidyItem).filter(x => Object.keys(x).length);
    if (items.length) o.items = items;
    if (it.hidden && Object.keys(o).length) o.hidden = true;   // kept in the file, not shown on the page
    // Date a product was added to an existing platform (top-level bullets/headings only).
    if (/^\d{4}-\d{2}-\d{2}$/.test(it.added || "") && Object.keys(o).length) {
      const { title, ...rest } = o;
      return title !== undefined ? { title, added: it.added, ...rest } : { added: it.added, ...rest };
    }
    return o;
  };
  const tidyPlatform = p => {
    const o = { name: (p.name || "").trim(), status: p.status === "dev" ? "dev" : "released" };
    if (p.hidden) o.hidden = true;
    if (p.added) o.added = p.added;
    if (p.type?.length) o.type = p.type;
    if (p.caliber?.length) o.caliber = p.caliber;
    const notes = (p.notes || []).map(n => String(n).trim()).filter(Boolean);
    if (notes.length) o.notes = notes;
    o.items = (p.items || []).map(tidyItem).filter(x => Object.keys(x).length);
    return o;
  };
  const fileText = () => HEADER + "window.FRTINFO = " + fmt({ platforms: data.platforms.map(tidyPlatform) }) + ";\n";

  // Parse a pasted/loaded file. Throws an Error with a line number on mistakes.
  const parseFile = text => {
    const i = text.indexOf("window.FRTINFO");
    let body = i >= 0 ? text.slice(text.indexOf("=", i) + 1) : text;
    const offset = text.length - body.length;
    body = body.replace(/;\s*$/, "");
    try {
      const obj = JSON.parse(body);
      if (!Array.isArray(obj.platforms)) throw new Error('No "platforms" list found.');
      return obj;
    } catch (e) {
      const m = /position (\d+)/.exec(e.message) || /line (\d+) column (\d+)/.exec(e.message);
      let where = "";
      if (m && m.length === 2) {
        const pos = offset + Number(m[1]);
        const line = text.slice(0, pos).split("\n").length;
        where = ` (around line ${line}: "${text.split("\n")[line - 1].trim().slice(0, 80)}")`;
      } else if (m) {
        where = ` (around line ${Number(m[1]) + text.slice(0, offset).split("\n").length - 1})`;
      }
      throw new Error(`The file has a mistake${where}. Often it's a missing or extra comma, or a missing quote.`);
    }
  };

  /* ---------------------------------------------------------------- draft / status */
  let saveTimer, previewTimer;
  const changed = () => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      const text = fileText();
      try {
        if (text === original) localStorage.removeItem(DRAFT_KEY);
        else localStorage.setItem(DRAFT_KEY, JSON.stringify({ base: hash(original), text, sent: text === sentText }));
      } catch { /* storage blocked */ }
      updateStatus();
    }, 300);
    schedulePreview();
    renderList();
    renderWarnings();
  };
  const updateStatus = () => {
    const dirty = fileText() !== original;
    const sent = dirty && fileText() === sentText;
    $("status").textContent = sent ? "✓ Copied for GitHub — live a minute or two after you commit"
      : dirty ? "● Unsaved changes (kept in this browser)" : "No changes";
    $("status").classList.toggle("sent", sent);
    $("status").classList.toggle("dirty", dirty);
  };

  /* ---------------------------------------------------------------- warnings */
  const isUrl = u => /^https?:\/\/[^\s]+\.[^\s]+/i.test(u || "");
  const problems = p => {
    const out = [];
    if (!(p.name || "").trim()) out.push("Platform has no name.");
    if (data.platforms.filter(x => (x.name || "").trim().toLowerCase() === (p.name || "").trim().toLowerCase()).length > 1) out.push("Another platform has the same name.");
    if (!p.added) out.push("No \"added\" date (it will count as newest).");
    if (!(p.items || []).length) out.push("No bullet points yet.");
    // A normal bullet after a product heading shows up looking like part of that product.
    (p.items || []).forEach((it, i) => {
      const prev = p.items.slice(0, i).reverse().find(x => x.title !== undefined);
      if (it.title === undefined && prev && (it.text || "").trim())
        out.push(`Bullet ${i + 1} comes after the heading "${prev.title || "(no name)"}", so on the page it looks like part of it. If it's a new product, click "Make heading"; if it's general info, move it to General notes.`);
    });
    const walk = (items, path) => (items || []).forEach((it, i) => {
      const where = `${path}${i + 1}`;
      if (!(it.text || "").trim() && !(it.title || "").trim() && !(it.links || []).length && !(it.items || []).length) out.push(`Bullet ${where} is empty.`);
      (it.links || []).forEach(l => {
        if (l.kind === "vendors") {
          if (!(l.vendors || []).length) out.push(`Bullet ${where}: vendor list is empty.`);
          (l.vendors || []).forEach(v => { if (!isUrl(v.url)) out.push(`Bullet ${where}: "${v.url}" doesn't look like a web address.`); });
        } else if (!isUrl(l.url)) {
          out.push(`Bullet ${where}: ${KINDS[l.kind].label} "${l.url || "(empty)"}" doesn't look like a web address.`);
        } else if (l.kind === "youtube" && !/youtu\.?be/i.test(l.url)) {
          out.push(/\.(mp4|webm|mov)(\?|$)/i.test(l.url)
            ? `Bullet ${where}: that's a direct video file, not YouTube; use "Video file" so it plays on the page.`
            : `Bullet ${where}: that isn't a YouTube link; use "Video link (other site)" instead.`);
        } else if (l.kind === "image" && !/\.(jpe?g|png|webp|gif|avif)(\?|$)/i.test(l.url)) {
          out.push(`Bullet ${where}: an image link should end in .jpg, .png or .webp (a direct link to the picture).`);
        } else if (l.kind === "video" && !/\.(mp4|webm|mov)(\?|$)/i.test(l.url)) {
          out.push(`Bullet ${where}: a video file link should end in .mp4; for a video on another website use "Video link (other site)".`);
        }
      });
      walk(it.items, where + ".");
    });
    walk(p.items, "");
    return out;
  };

  /* ---------------------------------------------------------------- platform list */
  const listSearch = $("list-search");
  const renderList = () => {
    const q = listSearch.value.trim().toLowerCase();
    const groups = { released: "Released", dev: "In development" };
    $("list").innerHTML = Object.entries(groups).map(([st, label]) => {
      const rows = data.platforms
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => (p.status === "dev" ? "dev" : "released") === st && (!q || (p.name || "").toLowerCase().includes(q)));
      return `<h3 class="list-head list-head--${st}">${label} <span>${rows.length}</span></h3>` +
        rows.map(({ p, i }) => {
          const warn = problems(p).length;
          return `<button type="button" class="list-row${p === current ? " is-current" : ""}" data-i="${i}">` +
            `<span class="list-name">${esc(p.name || "(no name)")}</span>` +
            (p.hidden ? '<span class="pill">hidden</span>' : "") +
            (warn ? `<span class="pill warn" title="${warn} thing(s) to check">!</span>` : "") +
            `</button>`;
        }).join("");
    }).join("");
  };
  listSearch.addEventListener("input", renderList);
  $("list").addEventListener("click", e => {
    const row = e.target.closest(".list-row");
    if (row) select(data.platforms[Number(row.dataset.i)]);
  });

  $("btn-new").addEventListener("click", () => {
    const p = { name: "New platform", status: "released", added: today(), type: [], caliber: [], items: [{ text: "", links: [] }] };
    data.platforms.push(p);
    select(p);
    changed();
    const name = $("form").querySelector("[data-f=name]");
    name.focus();
    name.select();
  });

  /* ---------------------------------------------------------------- form */
  const footageBase = () => {
    // Most common folder used by existing video links, e.g. https://kg2g.github.io/FRTINFO/Footage/
    const counts = {};
    const walk = items => (items || []).forEach(it => {
      (it.links || []).forEach(l => { if (l.kind === "video" && l.url) { const b = l.url.replace(/[^/]*$/, ""); counts[b] = (counts[b] || 0) + 1; } });
      walk(it.items);
    });
    data.platforms.forEach(p => walk(p.items));
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
  };

  // The site's folders, e.g. https://kg2g.github.io/FRTINFO/ + Footage/ or Images/.
  const imagesBase = () => footageBase().replace(/Footage\/$/i, "Images/");
  // GitHub repository (owner/name) for the upload buttons: from this page's address on
  // github.io, otherwise from the site address the existing footage links use.
  const repoPath = () => {
    if (location.hostname.endsWith(".github.io")) {
      return `${location.hostname.split(".")[0]}/${location.pathname.split("/").filter(Boolean)[0]}`;
    }
    const m = /^https:\/\/([^./]+)\.github\.io\/([^/]+)\//i.exec(footageBase());
    return m ? `${m[1]}/${m[2]}` : "";
  };
  const setUploadLinks = () => {
    const repo = repoPath();
    [["up-footage", "Footage"], ["up-images", "Images"]].forEach(([id, dir]) => {
      const a = $(id);
      a.hidden = !repo;
      if (repo) a.href = `https://github.com/${repo}/upload/main/${dir}`;
    });
  };

  const allCalibers = () => [...new Set(data.platforms.flatMap(p => p.caliber || []))].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  // New bullets/products on an existing platform get today's date (for What's new).
  const newDate = () => (current.added && current.added < today() ? { added: today() } : {});

  const select = p => {
    current = p;
    renderForm();
    renderList();
    schedulePreview(true);
    // Phones: the form sits under the list, so bring it into view.
    if (window.innerWidth <= 700) $("form").scrollIntoView({ block: "start", behavior: "instant" });
  };

  const renderWarnings = () => {
    const box = $("form").querySelector(".warnings");
    if (!box || !current) return;
    const list = problems(current);
    box.hidden = !list.length;
    box.innerHTML = list.length ? `<b>Check:</b><ul>${list.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  };

  /* ---------------------------------------------------------------- calibers
   * Tags with ✕, plus a box that suggests calibers already on the site as you type.
   * A new caliber is offered in the list's style: ".45 ACP", ".300 BLK", "5.7x28", "10mm", "12 ga". */
  // Other names people type for calibers already on the list.
  const CAL_ALIASES = {
    "556": "556/223", "556nato": "556/223", "223": "556/223", "223rem": "556/223", "223remington": "556/223", "556x45": "556/223", "556223": "556/223",
    "9x19": "9mm", "9mmluger": "9mm", "9mmpara": "9mm", "9mmparabellum": "9mm", "9luger": "9mm",
    "40sw": "40", "40s&w": "40", "40cal": "40", "45auto": "45acp", "45": "45acp", "380auto": "380acp", "380": "380acp",
    "308win": "308", "762x51": "308", "762nato": "308", "22": "22lr", "12gauge": "12ga", "12g": "12ga",
  };
  const calKey = c => {
    const k = c.toLowerCase().replace(/×/g, "x").replace(/creedmo+re?|creedmoor/g, "cm").replace(/blackout/g, "blk")
      .replace(/(\d)x(\d+)mm\b/g, "$1x$2").replace(/gauge/g, "ga").replace(/[\s.]/g, "");
    return CAL_ALIASES[k] || k;
  };
  const calStyle = raw => {
    let c = raw.trim().replace(/\s+/g, " ").replace(/×/g, "x");
    c = c.replace(/(\d)\s*[xX]\s*(\d+)\s*mm\b/g, "$1x$2").replace(/(\d)\s*[xX]\s*(\d)/g, "$1x$2");   // 4.6 × 30mm -> 4.6x30
    c = c.replace(/^(\d+)\s*mm$/i, "$1mm");                                   // 10 MM -> 10mm
    c = c.replace(/^(\d+)\s*(?:ga|gauge|g)$/i, "$1 ga");                      // 12g / 12 gauge -> 12 ga
    c = c.replace(/creedmo+re?|creedmoor/i, "CM");
    const m = /^\.?(\d{2,3})\s*([a-z][a-z ]*)$/i.exec(c);                        // 45acp / 300 blk -> .45 ACP / .300 BLK
    if (m && !/^(ga|mm)$/i.test(m[2].trim())) {
      const word = m[2].trim();
      // Short abbreviations in capitals (ACP, BLK, WMR, SIG), names in title case (Legend, Fury).
      c = `.${m[1]} ${(word.length <= 3 && !/^(mag|win|rem)$/i.test(word)) || /^socom$/i.test(word) ? word.toUpperCase() : word.replace(/\b\w/g, ch => ch.toUpperCase())}`;
    }
    return c;
  };
  const calMatches = q => {
    const chosen = new Set((current.caliber || []).map(calKey));
    const all = allCalibers().filter(c => !chosen.has(calKey(c)));
    const k = calKey(q);
    if (!k) return all;
    return [...all.filter(c => calKey(c).startsWith(k)), ...all.filter(c => !calKey(c).startsWith(k) && calKey(c).includes(k))];
  };
  let calActive = 0;
  const renderCalChips = () => {
    const box = $("form").querySelector(".cal-chips");
    if (box) box.innerHTML = (current.caliber || []).map((c, i) =>
      `<span class="cal-chip">${esc(c)}<button type="button" data-act="cal-del" data-i="${i}" title="Remove ${esc(c)}" aria-label="Remove ${esc(c)}">✕</button></span>`).join("");
  };
  const renderCalMenu = () => {
    const input = $("form").querySelector(".cal-input"), menu = $("cal-menu");
    if (!input || !menu) return;
    const q = input.value.trim();
    const list = calMatches(q).slice(0, 8);
    const exact = q && allCalibers().some(c => calKey(c) === calKey(q));
    const opts = list.map(c => ({ value: c, html: esc(c) }));
    if (q && !exact) {
      const styled = calStyle(q);
      opts.push({ value: styled, html: `Add new: <b>${esc(styled)}</b>${styled !== q ? ` <small>(you typed “${esc(q)}”)</small>` : ""}`, isNew: true });
    }
    if (document.activeElement !== input || !opts.length) { menu.hidden = true; return; }
    calActive = Math.min(calActive, opts.length - 1);
    menu.innerHTML = opts.map((o, i) =>
      `<div class="cal-opt${i === calActive ? " active" : ""}${o.isNew ? " new" : ""}" role="option" data-value="${esc(o.value)}">${o.html}</div>`).join("") +
      (q && !exact ? '<div class="cal-tip">Style: <b>.45 ACP</b>, <b>.300 BLK</b>, <b>5.7x28</b>, <b>10mm</b>, <b>12 ga</b>. Pick an existing one if it\'s the same caliber.</div>' : "");
    menu.hidden = false;
  };
  const addCaliber = value => {
    const v = value.trim();
    const input = $("form").querySelector(".cal-input");
    if (!v) return;
    if ((current.caliber || []).some(c => calKey(c) === calKey(v))) {
      input.value = "";
      renderCalMenu();
      toast(`${resolveCaliber(v)} is already added.`);
      return;
    }
    current.caliber = [...(current.caliber || []), v];
    input.value = "";
    calActive = 0;
    renderCalChips();
    renderCalMenu();
    changed();
  };
  // Typed text -> existing spelling if there is one, otherwise the tidied new spelling.
  const resolveCaliber = q => allCalibers().find(c => calKey(c) === calKey(q)) || calStyle(q);

  const renderForm = () => {
    const f = $("form");
    const p = current;
    if (!p) { f.innerHTML = '<div class="ed-empty"><h2>Pick a platform from the list, or add a new one.</h2></div>'; return; }
    f.innerHTML = `
      <div class="form-head">
        <input class="name-input" data-f="name" value="${esc(p.name)}" placeholder="Platform name" aria-label="Platform name">
        <div class="row-tools">
          <button type="button" class="ed-btn" data-act="up" title="Move up in its column">↑</button>
          <button type="button" class="ed-btn" data-act="down" title="Move down in its column">↓</button>
          <button type="button" class="ed-btn" data-act="top" title="Move to top of its column">⤒</button>
          <button type="button" class="ed-btn danger" data-act="delete">Delete</button>
        </div>
      </div>
      <div class="warnings" hidden></div>
      <div class="grid">
        <label>Status
          <select data-f="status">
            <option value="released"${p.status !== "dev" ? " selected" : ""}>Released</option>
            <option value="dev"${p.status === "dev" ? " selected" : ""}>In development</option>
          </select>
        </label>
        <label>Added <input type="date" data-f="added" value="${esc(p.added || "")}"></label>
        <label class="check"><input type="checkbox" data-f="hidden"${p.hidden ? " checked" : ""}> Hidden (keep but don't show)</label>
      </div>
      <fieldset class="types"><legend>Type</legend>
        ${Object.entries(TYPES).map(([k, v]) => `<label class="check"><input type="checkbox" data-type="${k}"${(p.type || []).includes(k) ? " checked" : ""}> ${v}</label>`).join("")}
      </fieldset>
      <div class="block cal-block">Calibers <small>(type to pick from the list, Enter to add)</small>
        <div class="cal-field">
          <span class="cal-chips"></span>
          <input class="cal-input" placeholder="Add caliber…" autocomplete="off" aria-label="Add caliber" aria-autocomplete="list" aria-controls="cal-menu">
        </div>
        <div class="cal-menu" id="cal-menu" role="listbox" hidden></div>
      </div>
      <label class="block">General notes <small>(one per line; info about the whole platform, shown in a box at the top)</small>
        <textarea data-f="notes" rows="3" placeholder="e.g. Many 5.56 setups need an H2/H3 buffer to prevent bolt bounce">${esc((p.notes || []).join("\n"))}</textarea>
      </label>
      <h3 class="sec">Bullet points</h3>
      <p class="hint">A <b>product heading</b> (like "CAMSET 3P-15") is a bold name with its own buttons and bullets underneath. Use <b>+ Add product heading</b> for a new product, or <b>Make heading</b> on a bullet.</p>
      <div class="items" data-path=""></div>
      <button type="button" class="ed-btn" data-act="add-item" data-path="">+ Add bullet</button>
      <button type="button" class="ed-btn" data-act="add-group" data-path="" title="Bold product name with its own buttons and bullets, like AR-15 &quot;CAMSET 3P-15&quot;">+ Add product heading</button>
    `;
    f.querySelector('.items[data-path=""]').innerHTML = p.items.map((it, i) => itemForm(it, String(i), 0)).join("");
    renderCalChips();
    renderWarnings();
  };

  const itemForm = (it, path, depth) => `
    <div class="item${it.note ? " is-note" : ""}${it.hidden ? " is-hidden" : ""}${it.title !== undefined ? " is-heading" : ""}" data-path="${path}">
      <div class="item-head">
        <span class="item-num">${path.split(".").map(n => Number(n) + 1).join(".")}</span>
        ${it.title !== undefined ? `<span class="kind-tag">Product heading</span><input class="title-input" data-i="title" value="${esc(it.title)}" placeholder="Product / option name, e.g. CAMSET 3P-15">` : ""}
        ${depth === 0 ? (it.title !== undefined
          ? '<button type="button" class="ed-btn sm" data-act="to-bullet" title="Turn this heading back into a normal bullet">Make normal bullet</button>'
          : '<button type="button" class="ed-btn sm" data-act="to-heading" title="Turn this bullet into a bold product heading (its text becomes the name)">Make heading</button>') : ""}
        <label class="check small"><input type="checkbox" data-i="note"${it.note ? " checked" : ""}> In-development note</label>
        <label class="check small" title="Keep this bullet${it.title !== undefined ? " (and everything under it)" : ""} in the file but don't show it on the page"><input type="checkbox" data-i="hidden"${it.hidden ? " checked" : ""}> Hidden</label>
        ${depth === 0 ? `<label class="check small" title="When this was added. Products newer than the platform show a NEW badge and appear in What's new. Leave empty for older entries."><span>Added</span><input type="date" class="item-date" data-i="added" value="${esc(it.added || "")}"></label>` : ""}
        <span class="row-tools">
          <button type="button" class="ed-btn sm" data-act="item-up" title="Move up">↑</button>
          <button type="button" class="ed-btn sm" data-act="item-down" title="Move down">↓</button>
          <button type="button" class="ed-btn sm danger" data-act="item-del" title="Delete bullet">✕</button>
        </span>
      </div>
      <textarea data-i="text" rows="2" placeholder="${it.title !== undefined ? "Optional text under the sub-heading" : "Bullet text"}">${esc(it.text || "")}</textarea>
      <div class="links">${(it.links || []).map((l, j, all) => linkForm(l, j, all.length)).join("")}</div>
      <div class="item-tools">
        <button type="button" class="ed-btn sm" data-act="add-link">+ Link / footage</button>
        ${depth < 2 ? '<button type="button" class="ed-btn sm" data-act="add-sub">+ Sub-bullet</button>' : ""}
      </div>
      ${(it.items || []).length ? `<div class="items sub">${it.items.map((x, i) => itemForm(x, `${path}.${i}`, depth + 1)).join("")}</div>` : ""}
    </div>`;

  const vendorLines = l => (l.vendors || []).map(v => (v.label && v.label !== host(v.url) ? `${v.label} | ${v.url}` : v.url)).join("\n");

  const linkForm = (l, j, n) => `
    <div class="link" data-j="${j}">
      <select data-l="kind" aria-label="Kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}"${l.kind === k ? " selected" : ""}>${v.label}</option>`).join("")}</select>
      <input data-l="label" value="${esc(l.label || "")}" placeholder="${esc(KINDS[l.kind].def)}" aria-label="Button text">
      ${l.kind === "vendors"
        ? `<textarea data-l="vendors" rows="3" placeholder="One per line: https://shop.com   or   name | https://shop.com">${esc(vendorLines(l))}</textarea>`
        : `<input data-l="url" value="${esc(l.url || "")}" placeholder="${esc(KINDS[l.kind].ph)}" aria-label="Address">`}
      ${l.kind !== "vendors" && isUrl(l.url) ? `<a class="test-link" href="${esc(l.url)}" target="_blank" rel="noopener" title="Open to check">↗</a>` : ""}
      <span class="row-tools">
        <button type="button" class="ed-btn sm" data-act="link-up" title="Move this button up (earlier on the page)"${j === 0 ? " disabled" : ""}>↑</button>
        <button type="button" class="ed-btn sm" data-act="link-down" title="Move this button down (later on the page)"${j === n - 1 ? " disabled" : ""}>↓</button>
        <button type="button" class="ed-btn sm danger" data-act="link-del" title="Remove">✕</button>
      </span>
    </div>`;

  // Find an item object from its path ("2.0.1").
  const itemAt = path => path.split(".").reduce((acc, n, k) => (k === 0 ? current.items : acc.items)[Number(n)], null);
  const listOf = path => {
    if (!path.includes(".")) return current.items;
    return itemAt(path.slice(0, path.lastIndexOf("."))).items;
  };
  const move = (arr, i, d) => { const j = i + d; if (j < 0 || j >= arr.length) return; [arr[i], arr[j]] = [arr[j], arr[i]]; };

  // Typing: update the data without rebuilding the form (keeps cursor position).
  $("form").addEventListener("input", e => {
    const t = e.target;
    if (!current) return;
    if (t.classList.contains("cal-input")) { calActive = 0; renderCalMenu(); return; }
    if (t.dataset.f) {
      const f = t.dataset.f;
      if (f === "hidden") current.hidden = t.checked;
      else if (f === "notes") current.notes = t.value.split("\n").map(s => s.trim()).filter(Boolean);
      else current[f] = t.value;
    } else if (t.dataset.type) {
      current.type = Object.keys(TYPES).filter(k => $("form").querySelector(`[data-type="${k}"]`).checked);
    } else if (t.dataset.i) {
      const it = itemAt(t.closest(".item").dataset.path);
      if (t.dataset.i === "note") { it.note = t.checked; t.closest(".item").classList.toggle("is-note", t.checked); }
      else if (t.dataset.i === "hidden") { it.hidden = t.checked; t.closest(".item").classList.toggle("is-hidden", t.checked); }
      else it[t.dataset.i] = t.value;
    } else if (t.dataset.l) {
      const it = itemAt(t.closest(".item").dataset.path);
      const l = it.links[Number(t.closest(".link").dataset.j)];
      if (t.dataset.l === "vendors") {
        l.vendors = t.value.split("\n").map(s => s.trim()).filter(Boolean).map(s => {
          const [a, b] = s.includes("|") ? s.split("|").map(x => x.trim()) : [host(s), s];
          return { label: a || host(b), url: b };
        });
      } else if (t.dataset.l === "kind") {
        const old = l.kind;
        l.kind = t.value;
        if (!l.label || l.label === KINDS[old].def) l.label = KINDS[l.kind].def;
        if (l.kind === "vendors") { l.vendors = l.vendors || []; delete l.url; } else { l.url = l.url || ""; }
        renderForm();
      } else {
        l[t.dataset.l] = t.value;
      }
    }
    changed();
  });

  // Video file: a bare file name becomes the full Footage link when you leave the box.
  $("form").addEventListener("change", e => {
    const t = e.target;
    if (t.dataset.l !== "url") return;
    const it = itemAt(t.closest(".item").dataset.path);
    const l = it.links[Number(t.closest(".link").dataset.j)];
    if (l.kind === "video" && l.url && !/^https?:\/\//i.test(l.url) && footageBase()) {
      l.url = footageBase() + l.url.replace(/^\/+/, "").replace(/^Footage\//i, "");
      t.value = l.url;
      changed();
    }
    if (l.kind === "image" && l.url && !/^https?:\/\//i.test(l.url) && imagesBase()) {
      l.url = imagesBase() + l.url.replace(/^\/+/, "").replace(/^Images\//i, "");
      t.value = l.url;
      changed();
    }
    if (l.kind === "link" && /youtu\.?be/i.test(l.url || "")) { l.kind = "youtube"; if (l.label === KINDS.link.def) l.label = KINDS.youtube.def; renderForm(); changed(); }
    // refresh the ↗ "open to check" link without rebuilding the form
    const row = t.closest(".link");
    let a = row.querySelector(".test-link");
    if (isUrl(l.url)) {
      if (!a) { a = Object.assign(document.createElement("a"), { className: "test-link", target: "_blank", rel: "noopener", title: "Open to check", textContent: "↗" }); t.after(a); }
      a.href = l.url;
    } else if (a) a.remove();
  });

  // Caliber box: keyboard, focus and picking from the list.
  $("form").addEventListener("keydown", e => {
    const t = e.target;
    if (!t.classList.contains("cal-input") || !current) return;
    const opts = [...$("cal-menu").querySelectorAll(".cal-opt")];
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!opts.length) return;
      calActive = (calActive + (e.key === "ArrowDown" ? 1 : -1) + opts.length) % opts.length;
      renderCalMenu();
    } else if (e.key === "Enter" || e.key === "," || e.key === "Tab") {
      const q = t.value.trim();
      const pick = !$("cal-menu").hidden && opts[calActive] ? opts[calActive].dataset.value : q && resolveCaliber(q);
      if (!pick || (e.key === "Tab" && !q)) return;      // Tab with nothing typed: move on normally
      e.preventDefault();
      addCaliber(pick);
    } else if (e.key === "Escape") {
      $("cal-menu").hidden = true;
    } else if (e.key === "Backspace" && !t.value && current.caliber?.length) {
      current.caliber = current.caliber.slice(0, -1);
      renderCalChips();
      renderCalMenu();
      changed();
    }
  });
  $("form").addEventListener("focusin", e => { if (e.target.classList.contains("cal-input")) { calActive = 0; renderCalMenu(); } });
  $("form").addEventListener("focusout", e => {
    const t = e.target;
    if (!t.classList.contains("cal-input")) return;
    $("cal-menu").hidden = true;
    if (t.value.trim()) addCaliber(resolveCaliber(t.value));   // don't lose half-typed text
  });
  $("form").addEventListener("mousedown", e => {
    const o = e.target.closest(".cal-opt");
    if (o) { e.preventDefault(); addCaliber(o.dataset.value); return; }   // keep focus in the box
    if (e.target.closest(".cal-field") && !e.target.closest("button")) {
      e.preventDefault();
      $("form").querySelector(".cal-input").focus();
    }
  });

  $("form").addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (!b || !current) return;
    const act = b.dataset.act;
    if (act === "cal-del") {
      current.caliber = current.caliber.filter((_, i) => i !== Number(b.dataset.i));
      renderCalChips();
      changed();
      return;
    }
    const itemEl = b.closest(".item");
    const path = itemEl?.dataset.path;
    const sameCol = () => data.platforms.filter(x => (x.status === "dev") === (current.status === "dev"));

    if (act === "up" || act === "down") {
      const col = sameCol(), k = col.indexOf(current), other = col[k + (act === "up" ? -1 : 1)];
      if (!other) return;
      const a = data.platforms.indexOf(current), c = data.platforms.indexOf(other);
      [data.platforms[a], data.platforms[c]] = [data.platforms[c], data.platforms[a]];
    } else if (act === "top") {
      const first = sameCol()[0];
      if (first === current) return;
      data.platforms.splice(data.platforms.indexOf(current), 1);
      data.platforms.splice(data.platforms.indexOf(first), 0, current);
    } else if (act === "delete") {
      if (!confirm(`Delete "${current.name}"? (Tip: "Hidden" keeps it without showing it.)`)) return;
      data.platforms.splice(data.platforms.indexOf(current), 1);
      current = null;
      renderForm();
      changed();
      return;
    } else if (act === "add-item") {
      current.items.push({ ...newDate(), text: "", links: [] });
    } else if (act === "add-group") {
      current.items.push({ title: "", ...newDate(), text: "", links: [], items: [{ text: "", links: [] }] });
    } else if (act === "item-up" || act === "item-down") {
      const arr = listOf(path), i = Number(path.split(".").pop());
      move(arr, i, act === "item-up" ? -1 : 1);
    } else if (act === "item-del") {
      const it = itemAt(path);
      if ((it.text || it.title || (it.links || []).length) && !confirm("Delete this bullet?")) return;
      listOf(path).splice(Number(path.split(".").pop()), 1);
    } else if (act === "add-link") {
      const it = itemAt(path);
      (it.links = it.links || []).push({ kind: "youtube", label: KINDS.youtube.def, url: "" });
    } else if (act === "to-heading") {
      const it = itemAt(path);
      const name = (it.text || "").replace(/<[^>]*>/g, "").trim();
      it.title = name;
      it.text = name === (it.text || "").trim() ? "" : it.text;   // keep text only if it had links/markup
      it.items = it.items || [];
    } else if (act === "to-bullet") {
      const it = itemAt(path);
      it.text = [it.title, it.text].map(s => (s || "").trim()).filter(Boolean).join(" ");
      delete it.title;
    } else if (act === "add-sub") {
      const it = itemAt(path);
      (it.items = it.items || []).push({ text: "", links: [] });
    } else if (act === "link-up" || act === "link-down") {
      move(itemAt(path).links, Number(b.closest(".link").dataset.j), act === "link-up" ? -1 : 1);
    } else if (act === "link-del") {
      const it = itemAt(path);
      it.links.splice(Number(b.closest(".link").dataset.j), 1);
    } else {
      return;
    }
    renderForm();
    changed();
  });

  /* ---------------------------------------------------------------- preview */
  const frame = $("preview");
  let previewOn = window.innerWidth > 1100;
  const setPreview = on => {
    previewOn = on;
    $("layout").classList.toggle("no-preview", !on);
    $("btn-preview").setAttribute("aria-pressed", String(on));
    if (on) schedulePreview(true);
  };
  const schedulePreview = (now = false) => {
    if (!previewOn) return;
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => { frame.src = `FRTINFO.html?preview=1&t=${Date.now()}`; }, now ? 0 : 700);
  };
  window.addEventListener("message", e => {
    if (e.source === frame.contentWindow && e.data?.type === "frtinfo-preview-ready") {
      frame.contentWindow.postMessage({ type: "frtinfo-preview", data: { platforms: data.platforms.map(tidyPlatform) }, focus: current?.name?.trim() }, "*");
    }
    // Card (or its "#") clicked in the preview: open that platform here.
    if (e.source === frame.contentWindow && e.data?.type === "frtinfo-edit") {
      const p = data.platforms.find(x => (x.name || "").trim() === String(e.data.name || "").trim());
      if (!p || p === current) return;   // already open: leave the form where it is
      if (window.innerWidth <= 1100) setPreview(false);   // small screens: preview covers the form
      select(p);
      $("list").querySelector(".list-row.is-current")?.scrollIntoView({ block: "nearest" });
      $("form").scrollTop = 0;
    }
  });
  $("btn-preview").addEventListener("click", () => setPreview(!previewOn));
  $("btn-close-preview").addEventListener("click", () => setPreview(false));   // small screens: preview is full-screen

  /* ---------------------------------------------------------------- save / load */
  const saveDialog = $("save-dialog");
  // GitHub's edit page for the data file, e.g. https://github.com/KG2G/FRTINFO/edit/main/webpage/data/frtinfo.js
  const editUrl = () => {
    const repo = repoPath();
    if (!repo) return "";
    let dir = "webpage/";   // where editor.html lives in the repository
    if (location.hostname.endsWith(".github.io")) {
      const parts = location.pathname.split("/").filter(Boolean).slice(1, -1);
      dir = parts.length ? parts.join("/") + "/" : "";
    }
    return `https://github.com/${repo}/edit/main/${dir}data/frtinfo.js`;
  };
  // Copy/Download = about to save on GitHub: remember it, so reloading before GitHub has
  // published the new file says "waiting" instead of "restored unsaved changes".
  const markSent = () => {
    sentText = fileText();
    try { if (sentText !== original) localStorage.setItem(DRAFT_KEY, JSON.stringify({ base: hash(original), text: sentText, sent: true })); } catch { /* ignore */ }
    updateStatus();
  };
  // Copy right away (before GitHub's tab takes focus, which can block the clipboard).
  const copyFile = async () => {
    markSent();
    const text = fileText();
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    document.body.append(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* not allowed */ }
    ta.remove();
    if (!ok) try { await navigator.clipboard.writeText(text); ok = true; } catch { /* blocked */ }
    return ok;
  };

  // One click: copy the file and open GitHub's editor for it (a box only if something failed).
  $("btn-save").addEventListener("click", async () => {
    const all = data.platforms.flatMap(p => problems(p).filter(x => !/added|No bullet/.test(x)).map(x => `${p.name}: ${x}`));
    if (all.length && !confirm(`Some things look off:\n\n• ${all.slice(0, 8).join("\n• ")}${all.length > 8 ? "\n…" : ""}\n\nSave anyway?`)) return;
    const copied = await copyFile();
    const url = editUrl();
    const link = $("gh-link");
    link.hidden = !url;
    if (url) link.href = url;
    let opened = false;
    if (url) {
      const w = window.open(url, "_blank");   // (not "noopener": then it always returns null)
      if (w) { w.opener = null; opened = true; }
    }
    // Everything worked: GitHub's tab is open with the file on the clipboard, nothing more to show.
    if (copied && opened) { toast("Copied. In GitHub: Ctrl+A, Ctrl+V, Commit changes."); return; }
    $("save-status").textContent =
      !copied ? "Couldn't copy the file in this browser. Click \"Download file\", open it, copy everything, and paste it into GitHub's editor."
      : !url ? "The file is copied. Open webpage/data/frtinfo.js in the repository on GitHub and click the pencil (Edit)."
      : "The file is copied, but your browser blocked the new tab. Click \"Open GitHub's editor\".";
    saveDialog.showModal();
  });
  $("btn-close-save").addEventListener("click", () => saveDialog.close());
  $("btn-copy").addEventListener("click", async () => {
    toast((await copyFile()) ? "Copied. Now paste it into the file on GitHub." : "Couldn't copy here — use Download instead.");
  });
  $("btn-download").addEventListener("click", () => {
    markSent();
    const a = Object.assign(document.createElement("a"), {
      href: URL.createObjectURL(new Blob([fileText()], { type: "text/javascript" })),
      download: "frtinfo.js",
    });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });

  const loadDialog = $("load-dialog");
  const loadError = $("load-error");
  $("btn-load").addEventListener("click", () => { loadError.hidden = true; loadDialog.showModal(); });
  $("btn-close-load").addEventListener("click", () => loadDialog.close());

  // Clicking outside a dialog (on the dimmed background) closes it, like its Close button.
  // Only when the press also started outside, so dragging to select text inside doesn't close it.
  document.querySelectorAll("dialog").forEach(dlg => {
    const outside = e => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let downOutside = false;
    dlg.addEventListener("pointerdown", e => { downOutside = e.target === dlg && outside(e); });
    dlg.addEventListener("click", e => {
      if (downOutside && e.target === dlg && outside(e)) dlg.close();
      downOutside = false;
    });
  });
  const loadText = text => {
    try {
      const obj = parseFile(text);
      start(obj, fileTextOf(obj));
      loadDialog.close();
      toast(`Loaded ${obj.platforms.length} platforms.`);
    } catch (e) {
      loadError.textContent = e.message;
      loadError.hidden = false;
    }
  };
  $("btn-load-text").addEventListener("click", () => loadText($("load-text").value));
  $("load-file").addEventListener("change", e => {
    const f = e.target.files[0];
    if (!f) return;
    const r = new FileReader();
    r.onload = () => loadText(String(r.result));
    r.readAsText(f);
  });
  $("btn-discard").addEventListener("click", () => {
    if (!confirm("Forget all unsaved changes and go back to the file?")) return;
    try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
    location.reload();
  });

  /* ---------------------------------------------------------------- start */
  const clone = o => JSON.parse(JSON.stringify(o));
  const fileTextOf = obj => { const keep = data; data = obj; const t = fileText(); data = keep; return t; };

  const start = (obj, originalText) => {
    data = clone(obj);
    data.platforms.forEach(p => { p.items = p.items || []; p.type = p.type || []; p.caliber = p.caliber || []; });
    original = originalText;
    current = null;
    renderList();
    renderForm();
    updateStatus();
    schedulePreview(true);
  };

  if (!window.FRTINFO || !Array.isArray(window.FRTINFO.platforms)) {
    $("form").innerHTML = '<div class="ed-empty"><h2>Couldn\'t read data/frtinfo.js</h2><p>It may have a typo. Click <b>Load…</b> and paste the file\'s contents; the editor will point to the mistake.</p></div>';
    data = { platforms: [] };
  } else {
    const base = window.FRTINFO;
    const baseText = fileTextOf(base);
    let draft = null;
    try { draft = localStorage.getItem(DRAFT_KEY); } catch { /* ignore */ }
    let saved = null;
    try { saved = draft && draft.startsWith("{\"base\"") ? JSON.parse(draft) : draft && { base: null, text: draft }; } catch { /* ignore */ }
    if (saved && saved.text !== baseText && saved.sent && saved.base === hash(baseText)) {
      // Copied for GitHub, but the published file is still the old one: keep the copy, say so.
      try { start(parseFile(saved.text), baseText); } catch { start(base, baseText); }
      sentText = saved.text;
      updateStatus();
      toast("Waiting for GitHub to publish your last save (usually 1–2 minutes). Your changes are kept here.");
    } else if (saved && saved.text !== baseText) {
      // The file may have been changed since the draft was made (saved from here, edited on GitHub, ...).
      const sameBase = saved.base === hash(baseText);
      const ok = sameBase || confirm(
        "You have unsaved editor changes from before, but the page's file has been updated since then.\n\n" +
        "OK = keep working on your old unsaved copy (saving it would undo the newer changes).\n" +
        "Cancel = throw the old copy away and start from the current file (recommended).");
      if (ok) {
        try {
          start(parseFile(saved.text), baseText);
          toast("Restored your unsaved changes from last time.");
        } catch { start(base, baseText); }
      } else {
        try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
        start(base, baseText);
      }
    } else {
      if (saved) try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }   // draft already matches the file
      start(base, baseText);
      if (saved?.sent) toast("Your last save is live.");
    }
  }
  setUploadLinks();
  // Opened from a ✎ on the page: jump straight to that platform.
  const wanted = new URLSearchParams(location.search).get("edit");
  const target = wanted && data.platforms.find(p => (p.name || "").trim() === wanted.trim());
  if (target) {
    select(target);
    $("list").querySelector(".list-row.is-current")?.scrollIntoView({ block: "center" });
  }
  setPreview(previewOn);
  requestAnimationFrame(() => document.documentElement.classList.remove("preload"));
})();
