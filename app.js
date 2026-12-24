// Elsewhere — app logic. Plain script, no build step. Read AGENTS.md before changing things.
{
  "use strict";

  // ---------- data ----------
  const C = window.CONFIG || {};
  const PH = window.PHOTOS || {};
  const W = window.WORLD;
  const ORDER = window.SCHEDULE || [];
  const rank = id => { const i = ORDER.indexOf(id); return i < 0 ? 1e6 : i; };
  const PLACES = (window.PLACES || [])
    .map((p, i) => ({ p, i }))
    .filter(({ p }) => PH[p.id])                       // a place ships only once it has a photo
    .sort((a, b) => rank(a.p.id) - rank(b.p.id) || a.i - b.i)
    .map(({ p }) => p);                                // PLACES is now in daily order (data/schedule.js)
  const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const pad = n => String(n).padStart(2, "0");
  function localISO(d = new Date()) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
  function parseLocal(s) { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
  function dayIndex(d = new Date()) { return Math.round((parseLocal(localISO(d)) - parseLocal(C.launchDate || localISO())) / 864e5); }
  function hash(str) { let h = 2166136261; for (const ch of str) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; }
  function seededShuffle(arr, seed) { const a = arr.slice(); let h = hash(seed); for (let i = a.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const fmtCoords = p => `${Math.abs(p.lat).toFixed(3)}°${p.lat >= 0 ? "N" : "S"}  ${Math.abs(p.lng).toFixed(3)}°${p.lng >= 0 ? "E" : "W"}`;
  const mapsLink = p => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.maps || `${p.name}, ${p.country}`)}`;
  const mapEmbed = p => `https://maps.google.com/maps?q=${p.lat},${p.lng}&t=k&z=${p.zoom || 12}&output=embed`;
  const isTouch = matchMedia("(pointer: coarse)").matches;

  const I = {
    heart: '<svg viewBox="0 0 24 24" class="heart" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20.3s-7.4-4.5-9.2-9.2C1.5 7.6 3.7 4 7.3 4c2 0 3.6 1.1 4.7 2.8C13.1 5.1 14.7 4 16.7 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.7-9.2 9.2-9.2 9.2z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v11M7.8 7.7 12 3.5l4.2 4.2M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-6.5-6.1-6.5-11.1a6.5 6.5 0 1 1 13 0C18.5 14.9 12 21 12 21z"/><circle cx="12" cy="9.9" r="2.3"/></svg>',
    story: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 5.5c2.8-1.2 5.6-1.2 8.5 1v13c-2.9-2.2-5.7-2.2-8.5-1zM20.5 5.5c-2.8-1.2-5.6-1.2-8.5 1v13c2.9-2.2 5.7-2.2 8.5-1z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="9" rx="2"/><rect x="13.5" y="3.5" width="7" height="5" rx="2"/><rect x="3.5" y="15.5" width="7" height="5" rx="2"/><rect x="13.5" y="11.5" width="7" height="9" rx="2"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.6 5.4 3.6 8.5s-1.1 5.9-3.6 8.5c-2.5-2.6-3.6-5.4-3.6-8.5S9.5 6.1 12 3.5z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/></svg>'
  };

  // ---------- state (this device only) ----------
  const KEY = "elsewhere.v1";
  // A friend's challenge link looks like ?c=23 (the day it was sent). Read it, then drop it from the
  // address bar so a reload or a home-screen bookmark doesn't count as another arrival.
  const query = new URLSearchParams(location.search);
  const challengeDay = parseInt(query.get("c"), 10) || 0;
  if (query.has("reset")) { try { localStorage.removeItem(KEY); } catch { /* storage blocked */ } }
  if (challengeDay || query.has("reset")) history.replaceState(null, "", location.pathname + location.hash);
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { stored = {}; }
  const S = Object.assign({
    saved: [],          // [{id, at}] newest first; ids are permanent
    guesses: {},        // id -> {pick, correct, at}
    revealed: {},       // id -> time "Just tell me" was used (older saves stored true)
    seen: {},           // id -> first time its name was shown (for "places seen" on My map)
    onboarded: false,
    mystery: C.mysteryDefault !== false,
    device: "", firstVisit: "", sessions: 0, actions: 0,
    survey: {}          // {pmf, homescreen}
  }, stored);
  if (!S.device) S.device = rid();
  if (!S.firstVisit) S.firstVisit = localISO();
  S.sessions += 1;
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* private mode */ } };
  persist();
  const session = rid();
  const isSaved = id => S.saved.some(s => s.id === id);

  // ---------- where is this running? ----------
  // server.py runs on this computer or the home Wi-Fi and records anonymous test events and the waitlist.
  // Anywhere else (the public site) there is no server: nothing is sent, and the test-only parts hide.
  const onTestServer = /^(localhost|127(\.\d+){3}|\[::1\]|10(\.\d+){3}|192\.168(\.\d+){2}|172\.(1[6-9]|2\d|3[01])(\.\d+){2}|[\w-]+\.local)$/.test(location.hostname);
  document.body.classList.toggle("public", !onTestServer);

  // ---------- anonymous test events (only when served by server.py) ----------
  let api = !!C.collectTestData && onTestServer;
  function track(name, props = {}) {
    if (!api) return;
    fetch("/api/event", {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ name, props, device: S.device, session })
    }).then(r => { if (r.status === 404 || r.status === 405 || r.status === 501) api = false; }).catch(() => { api = false; });
  }

  // ---------- which place is today? ----------
  // YOUR CALL — this decides what every person sees each morning.
  // Default: one shared calendar. Day 1 = CONFIG.launchDate, then places in data/schedule.js order, looping.
  // Everyone sees the same place on the same day, so the app matches the daily TikTok / Reel and
  // friends can talk about "today's place".
  // Alternatives worth testing:
  //   • personal start: everyone begins at PLACES[0] on their first visit (best first impression)
  //   • skip places this person already saved
  //   • weight "hidden" places higher on weekends when people daydream more
  function pickToday(places, date, state) {
    const n = dayIndex(date);
    return places[((n % places.length) + places.length) % places.length];
  }
  const today = PLACES.length ? pickToday(PLACES, new Date(), S) : null;
  const dayNum = dayIndex() + 1;

  // ---------- small UI pieces ----------
  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 2600);
  }
  function bump() { S.actions += 1; persist(); maybeSurvey(); }
  for (const el of $$("[data-icon]")) el.innerHTML = I[el.dataset.icon] || "";
  $("#back").innerHTML = I.back;
  $(".modal-x").innerHTML = I.close;
  $(".survey-x").innerHTML = I.close;
  if (!C.showDiscover) $("#tab-discover").hidden = true;
  $$(".wordmark").forEach(w => { w.textContent = C.appName || "Elsewhere"; });

  function updateBadge() {
    const n = S.saved.filter(s => byId[s.id]).length, b = $("#badge");
    b.hidden = !n; b.textContent = n;
  }

  // ---------- lock screen clock ----------
  function tick() {
    const d = new Date();
    const time = new Intl.DateTimeFormat([], { hour: "numeric", minute: "2-digit" }).formatToParts(d)
      .filter(x => x.type !== "dayPeriod").map(x => x.value).join("").trim();
    const date = d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
    $("#lock-time").textContent = time; $("#lock-date").textContent = date;
    $("#mock-time").textContent = time; $("#mock-date").textContent = date;
  }

  // ---------- views & routing ----------
  const VIEWS = ["today", "discover", "map", "get", "stats", "studio"];
  let current = null, mode = "today", navList = [], lastList = [];

  function setView(name) {
    for (const v of VIEWS) $("#view-" + v).classList.toggle("on", v === name);
    const tab = name === "today" && mode !== "today" ? (mode === "map" ? "map" : "discover") : name;
    $$(".tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === tab));
    document.body.dataset.view = name;
    closeSheet(); closeModal();
    if (name !== "today") window.scrollTo(0, 0);
  }

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!PLACES.length) return noPhotos();
    if (h.startsWith("place/")) {
      const id = h.slice(6);
      if (byId[id]) {
        const list = lastList.includes(id) ? lastList : PLACES.map(p => p.id);
        return showViewer(byId[id], lastMode || "discover", list);
      }
    }
    let v = VIEWS.includes(h) ? h : "today";
    // #stats and #studio are tools for the owner; #studio lists every day's answer. Test server only.
    if (!onTestServer && (v === "stats" || v === "studio")) { v = "today"; history.replaceState(null, "", location.pathname + "#today"); }
    if (v === "today") return showViewer(today, "today", []);
    mode = v;
    setView(v);
    ({ discover: renderDiscover, map: renderMap, get: renderGet, stats: renderStats, studio: renderStudio })[v]();
  }
  let lastMode = "discover";

  function noPhotos() {
    document.body.innerHTML = `<div class="page"><h1>Photos missing</h1><p>Run <code>python3 tools/fetch_photos.py</code> to download the photo set, then reload.</p></div>`;
  }

  // ---------- viewer ----------
  function mysteryOn() { return mode === "today" && S.mystery && !S.guesses[current.id] && !S.revealed[current.id]; }

  function showViewer(p, m, list) {
    current = p; mode = m; navList = list;
    setView("today");
    const ph = PH[p.id], img = $("#photo-img");
    $("#photo-bg").style.backgroundImage = `url("${ph.thumb}")`;
    img.classList.remove("ready");
    img.onload = () => img.classList.add("ready");
    img.style.objectPosition = ph.pos || "50% 50%";
    img.src = ph.src;
    if (img.complete && img.naturalWidth) requestAnimationFrame(() => img.classList.add("ready"));
    $("#back").hidden = m === "today";
    $("#daychip").textContent = m === "today" ? `Day ${dayNum}` : (m === "map" ? "My map" : `${navList.indexOf(p.id) + 1} of ${navList.length}`);
    if (m !== "today" && navList.length > 1 && !S.swipeHintSeen) {
      S.swipeHintSeen = true; persist();
      setTimeout(() => toast(isTouch ? "Swipe left or right for more places" : "Use the ← → keys for more places"), 900);
    }
    renderCaption();
    preloadAround();
    track("place_view", { id: p.id, mode: m });
  }

  function renderCaption(animate) {
    const p = current, cap = $("#caption");
    cap.classList.toggle("mystery", mysteryOn());
    cap.classList.toggle("reveal", !!animate);
    $("#photo-img").alt = mysteryOn() ? "Today's mystery place" : `${p.name}, ${p.region}`;
    if (mysteryOn()) {
      const opts = seededShuffle(p.choices, p.id + localISO());
      cap.innerHTML = `<p class="kicker">Day ${dayNum} · Where on Earth is this?</p>
        <p class="hook">${esc(p.hook)}</p>
        <div class="choices" id="choices">${opts.map(c => `<button class="choice" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>
        <button class="skip" data-act="reveal">Just tell me</button>`;
      $("#actions").hidden = true;
      return;
    }
    if (!S.seen[p.id]) { S.seen[p.id] = Date.now(); persist(); }
    const g = S.guesses[p.id];
    const kicker = mode === "today"
      ? `Today · Day ${dayNum}${g ? (g.correct ? " · You guessed it" : ` · You said ${g.pick}`) : ""}`
      : (p.tags.includes("hidden") ? "Hidden gem" : "Iconic");
    const played = mode === "today" && (g || S.revealed[p.id]);
    cap.innerHTML = `<p class="kicker">${esc(kicker)}</p><h1 class="name">${esc(p.name)}</h1>
      <p class="region">${esc(p.region)}</p><p class="hook">${esc(p.hook)}</p>
      ${played ? `<button class="challenge-btn" data-act="challenge">${I.share}<span>Challenge a friend</span></button>` : ""}`;
    $("#actions").hidden = false;
    $("#btn-story").innerHTML = `${I.story}<span>Story &amp; map</span>`;
    $("#btn-share").innerHTML = I.share;
    refreshSave();
  }

  function refreshSave() {
    if (!current) return;
    const on = isSaved(current.id);
    const b = $("#btn-save");
    b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", on ? "Saved to your map" : "Save to your map");
    b.innerHTML = `${I.heart}<span>${on ? "Saved" : "Save"}</span>`;
    const sb = $('#sheet [data-act="save"]');
    if (sb) { sb.setAttribute("aria-pressed", on); sb.querySelector("span").textContent = on ? "Saved to your map" : "Save to my map"; }
    updateBadge();
  }

  function guess(btn) {
    const p = current, pick = btn.dataset.c, ok = pick === p.country;
    for (const b of $$(".choice")) {
      b.disabled = true;
      if (b.dataset.c === p.country) b.classList.add("right");
      else if (b === btn) b.classList.add("wrong");
    }
    S.guesses[p.id] = { pick, correct: ok, at: Date.now() };
    persist(); bump();
    const all = Object.values(S.guesses), right = all.filter(g => g.correct).length;
    track("guess", { id: p.id, correct: ok, pick });
    toast(ok ? (all.length > 1 ? `Yes! ${right} of ${all.length} right so far.` : "Yes! Nice eye.") : `Not quite. It's ${p.country}.`);
    setTimeout(() => renderCaption(true), 1000);
  }

  function step(dir) {
    if (mode === "today" || navList.length < 2) return;
    const i = navList.indexOf(current.id), next = navList[(i + dir + navList.length) % navList.length];
    history.replaceState(null, "", "#place/" + next);
    showViewer(byId[next], mode, navList);
  }

  function preloadAround() {
    if (mode === "today" || navList.length < 2) return;
    const i = navList.indexOf(current.id);
    for (const d of [1, -1]) { const id = navList[(i + d + navList.length) % navList.length]; new Image().src = PH[id].src; }
  }

  // swipe between places (Discover / My map)
  let tx = 0, ty = 0;
  $("#view-today").addEventListener("touchstart", e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  $("#view-today").addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
  }, { passive: true });

  // ---------- story sheet ----------
  function tagsLine(p) {
    const label = { hidden: "Hidden gem", iconic: "Iconic", surreal: "Unreal", water: "Water", desert: "Desert", colorful: "Colorful", cold: "Cold", ancient: "Ancient", town: "Town", nature: "Nature", coast: "Coast" };
    return p.tags.map((t, i) => `<span class="pill${i === 0 && t === "hidden" ? " hot" : ""}">${esc(label[t] || t)}</span>`).join("");
  }

  function openSheet(p = current) {
    const ph = PH[p.id], on = isSaved(p.id);
    $("#sheet-body").innerHTML = `
      <div class="handle"></div>
      <button class="icon-btn close" data-act="close" aria-label="Close">${I.close}</button>
      <p class="tags">${tagsLine(p)}</p>
      <h2 class="s-name">${esc(p.name)}</h2>
      <p class="s-region">${esc(p.region)}</p>
      <p class="s-hook">${esc(p.hook)}</p>
      <p class="s-story">${esc(p.story)}</p>
      <div class="s-fact"><span>Wait, really?</span><p>${esc(p.fact)}</p></div>
      <div class="s-best"><span class="lbl">When to go</span><p>${esc(p.best)}</p></div>
      <div class="s-map">
        <canvas class="locator" aria-label="${esc(p.name)} on the world map"></canvas>
        ${navigator.onLine === false ? `<p class="map-off">Connect to the internet for the satellite map.</p>`
          : `<iframe title="Satellite map of ${esc(p.name)}" loading="lazy" src="${mapEmbed(p)}" referrerpolicy="no-referrer-when-downgrade"></iframe>`}
      </div>
      <div class="s-btns">
        <a class="btn dark" href="${mapsLink(p)}" target="_blank" rel="noopener" data-track="maps_open">${I.pin} Open in Google Maps</a>
        <button class="btn primary" data-act="save" aria-pressed="${on}">${I.heart}<span>${on ? "Saved to your map" : "Save to my map"}</span></button>
        <button class="btn outline" data-act="postcard">${I.share} Send as a postcard</button>
      </div>
      <p class="coords">${fmtCoords(p)}</p>
      <p class="credit">Photo: ${esc(ph.credit)} · <a href="${esc(ph.source)}" target="_blank" rel="noopener">${esc(ph.license)}</a>, via Wikimedia Commons</p>`;
    const sheet = $("#sheet");
    sheet.classList.add("open"); sheet.setAttribute("aria-hidden", "false"); sheet.scrollTop = 0;
    $("#backdrop").classList.add("on"); document.body.classList.add("sheet-open");
    requestAnimationFrame(() => drawLocator($(".locator", sheet), p));
    track("story_open", { id: p.id, mode }); bump();
  }
  function closeSheet() {
    const sheet = $("#sheet");
    if (!sheet.classList.contains("open")) return;
    sheet.classList.remove("open"); sheet.setAttribute("aria-hidden", "true");
    $("#backdrop").classList.remove("on"); document.body.classList.remove("sheet-open");
    setTimeout(() => { if (!sheet.classList.contains("open")) $("#sheet-body").innerHTML = ""; }, 420); // stops the map iframe
  }

  // ---------- saving ----------
  function toggleSave(p, src) {
    const i = S.saved.findIndex(s => s.id === p.id);
    if (i >= 0) { S.saved.splice(i, 1); track("place_unsave", { id: p.id }); toast("Removed from your map"); }
    else {
      S.saved.unshift({ id: p.id, at: Date.now() });
      track("place_save", { id: p.id, src, mode });
      const n = S.saved.filter(s => byId[s.id]).length;
      toast(n === 1 ? "Saved. Your map has its first pin." : `Saved · ${n} places on your map`);
      bump();
    }
    persist(); refreshSave();
    const b = $("#btn-save"); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  }

  // ---------- world map drawing (dot grid) ----------
  function drawWorld(ctx, x, y, w, h, pins, o = {}) {
    const cw = w / W.cols, ch = h / W.rows, r = Math.max(.55, Math.min(cw, ch) * (o.dot || .32));
    ctx.fillStyle = o.land || "rgba(255,255,255,.2)";
    ctx.beginPath();
    for (let row = 0; row < W.rows; row++) {
      const line = W.hex[row];
      for (let c = 0; c < W.cols; c++) {
        if ((parseInt(line[c >> 2], 16) >> (3 - (c & 3))) & 1) {
          const cx = x + (c + .5) * cw, cy = y + (row + .5) * ch;
          ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, 6.2832);
        }
      }
    }
    ctx.fill();
    const R = o.pin || Math.max(3.2, cw * 1.15);
    for (const p of pins) {
      const px = x + (p.lng - W.lon0) / W.step * cw, py = y + (W.lat0 - Math.max(-57, Math.min(77, p.lat))) / W.step * ch;
      ctx.fillStyle = o.glow || "rgba(255,77,109,.28)";
      ctx.beginPath(); ctx.arc(px, py, R * 2.4, 0, 6.2832); ctx.fill();
      ctx.fillStyle = o.accent || "#ff4d6d";
      ctx.beginPath(); ctx.arc(px, py, R, 0, 6.2832); ctx.fill();
      ctx.lineWidth = Math.max(1.2, R * .38); ctx.strokeStyle = "#fff"; ctx.stroke();
    }
  }
  function fitCanvas(cv, ratio) {
    const w = cv.clientWidth || cv.parentElement.clientWidth || 320, dpr = Math.min(window.devicePixelRatio || 1, 2), h = Math.round(w * ratio);
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = h + "px";
    const ctx = cv.getContext("2d"); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    return [ctx, w, h];
  }
  function drawLocator(cv, p) {
    if (!cv) return;
    const [ctx, w, h] = fitCanvas(cv, W.rows / W.cols * 1.0);
    drawWorld(ctx, 8, 8, w - 16, h - 16, [p], { land: "rgba(255,255,255,.22)" });
  }

  // ---------- discover ----------
  const FILTERS = [["all", "All"], ["hidden", "Hidden gems"], ["iconic", "Iconic"], ["surreal", "Unreal"], ["water", "Water"], ["desert", "Desert"], ["colorful", "Colorful"], ["cold", "Cold"], ["ancient", "Ancient"], ["town", "Towns"]];
  let filter = "all";
  // Until today's mystery is played, its answer stays out of Discover; a blurred card leads to the guess instead.
  const todayLocked = () => !!today && S.mystery && !S.guesses[today.id] && !S.revealed[today.id];
  // The next week's places stay out too, so browsing never meets an upcoming mystery early. Same rule in the apps.
  const UPCOMING_HIDDEN = 7;
  function upcomingIds() {
    const ids = new Set();
    if (S.mystery) for (let k = 1; k <= UPCOMING_HIDDEN; k++) ids.add(pickToday(PLACES, dateOfDay(dayNum + k), S).id);
    if (today) ids.delete(today.id);       // today follows todayLocked() instead
    return ids;
  }
  function renderDiscover() {
    const locked = todayLocked(), upcoming = upcomingIds();
    const list = PLACES.filter(p => (filter === "all" || p.tags.includes(filter)) && !(locked && p.id === today.id) && !upcoming.has(p.id));
    $("#filters").innerHTML = FILTERS.filter(([k]) => k === "all" || PLACES.some(p => p.tags.includes(k)))
      .map(([k, l]) => `<button class="fchip" data-filter="${k}" aria-pressed="${k === filter}">${l}</button>`).join("");
    const teaser = locked && filter === "all" ? `<a class="card teaser" href="#today" aria-label="Today's mystery place: guess it first">
        <img loading="lazy" decoding="async" src="${PH[today.id].thumb}" alt="" style="object-position:${PH[today.id].pos || "50% 50%"}">
        <span class="c-meta"><b>Today's mystery</b><small>Guess it to unlock</small></span></a>` : "";
    $("#grid").innerHTML = teaser + list.map(p => `<a class="card" href="#place/${p.id}">
        <img loading="lazy" decoding="async" src="${PH[p.id].thumb}" alt="" style="object-position:${PH[p.id].pos || "50% 50%"}">
        <span class="c-meta"><b>${esc(p.name)}</b><small>${esc(p.country)}</small></span>
        ${isSaved(p.id) ? `<span class="c-saved" aria-label="Saved">${I.heart}</span>` : ""}</a>`).join("");
    lastList = list.map(p => p.id); lastMode = "discover";
  }

  // ---------- my map ----------
  function savedPlaces() { return S.saved.map(s => byId[s.id]).filter(Boolean); }
  function renderMap() {
    const saved = savedPlaces(), countries = new Set(saved.map(p => p.country));
    $("#map-stats").textContent = saved.length
      ? `${saved.length} place${saved.length > 1 ? "s" : ""} · ${countries.size} countr${countries.size > 1 ? "ies" : "y"}`
      : "Nothing saved yet";
    $("#map-list").innerHTML = saved.length ? saved.map(p => `
      <li class="row">
        <a class="row-main" href="#place/${p.id}"><img src="${PH[p.id].thumb}" alt=""><span><b>${esc(p.name)}</b><small>${esc(p.region)}</small></span></a>
        <a class="icon-btn" href="${mapsLink(p)}" target="_blank" rel="noopener" data-track="maps_open" aria-label="Open ${esc(p.name)} in Google Maps">${I.pin}</a>
        <button class="icon-btn" data-act="unsave" data-id="${p.id}" aria-label="Remove ${esc(p.name)}">${I.close}</button>
      </li>`).join("")
      : `<li class="empty">Tap the heart on any place you'd actually go. Over time this becomes your travel list, without ever sitting down to plan a trip. <a href="#discover">Find a place</a></li>`;
    renderProgress(countries.size);
    $("#share-map").disabled = !saved.length;
    lastList = saved.map(p => p.id); lastMode = "map";
    requestAnimationFrame(drawMapCanvas);
  }
  // Totals that only grow, never a streak: a broken streak makes people quit (see the growth report).
  function progressCounts() {
    const ids = new Set([...Object.keys(S.seen), ...S.saved.map(s => s.id), ...Object.keys(S.guesses), ...Object.keys(S.revealed)]);
    const days = new Set([...Object.values(S.guesses).map(g => g && g.at), ...Object.values(S.revealed)]
      .filter(t => typeof t === "number").map(t => localISO(new Date(t))));
    const right = Object.keys(S.guesses).filter(id => byId[id] && S.guesses[id].correct).length;
    return { seen: [...ids].filter(id => byId[id]).length, days: days.size, right };
  }
  function nextGoal(countries) {
    if (!countries) return "";   // the empty-list card below already says how to save
    const goal = [5, 10, 25, 50, 100, 195].find(n => n > countries);
    const left = goal - countries;
    return goal ? `Save places in ${left} more countr${left === 1 ? "y" : "ies"} to reach ${goal} on your map.` : "Every country on Earth. Legend.";
  }
  function renderProgress(countries) {
    const c = progressCounts(), tile = (n, one, many) => `<div class="kpi"><b>${n}</b><span>${n === 1 ? one : many}</span></div>`;
    $("#map-progress").hidden = !c.seen;   // a row of zeros on day one reads as failure
    $("#map-progress").innerHTML = tile(c.seen, "place seen", "places seen") + tile(c.days, "day played", "days played") + tile(c.right, "guessed right", "guessed right");
    $("#map-goal").textContent = nextGoal(countries); $("#map-goal").hidden = !countries;
  }
  function drawMapCanvas() {
    const cv = $("#map-canvas");
    if (!cv || !$("#view-map").classList.contains("on")) return;
    const [ctx, w, h] = fitCanvas(cv, W.rows / W.cols);
    drawWorld(ctx, 0, 0, w, h, savedPlaces(), { land: "rgba(255,255,255,.3)" });
  }
  const ro = new ResizeObserver(() => drawMapCanvas());
  ro.observe($("#map-canvas"));

  // ---------- get the app ----------
  function renderGet() {
    const p = today, ph = PH[p.id];
    $("#mock-lock-img").src = ph.src; $("#mock-lock-img").style.objectPosition = ph.pos || "50% 50%";
    $("#mock-widget-img").src = ph.thumb; $("#mock-widget-img").style.objectPosition = ph.pos || "50% 50%";
    $("#mock-widget-name").textContent = todayLocked() ? "Where on Earth?" : p.name;   // no spoiler before the guess
    $("#mock-notif").textContent = p.hook;
    $("#social-handle").textContent = C.socialHandle || "";
    const links = [["TikTok", C.tiktokUrl], ["Instagram", C.instagramUrl]].filter(([, u]) => u && /^https:\/\//.test(u));
    $("#social-links").innerHTML = links.map(([n, u]) => `<a class="btn outline" href="${esc(u)}" target="_blank" rel="noopener">${n}</a>`).join("");
    // The handle is a placeholder until it's claimed: in public, show it only once a real profile link is set.
    $("#follow").hidden = !onTestServer && !links.length;
    renderInstall();
  }
  $("#waitlist").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("#wl-email").value.trim(), msg = $("#wl-msg");
    msg.className = "form-msg";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) { msg.textContent = "That email doesn't look right."; msg.classList.add("err"); return; }
    msg.textContent = "Saving…";
    try {
      const r = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, device: S.device }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "The test server isn't running, so this couldn't be saved.");
      msg.textContent = "You're on the list. Thank you!"; msg.classList.add("ok");
      $("#wl-email").value = "";
      track("waitlist_join", {});
    } catch (err) {
      msg.textContent = err.message.includes("fetch") ? "The test server isn't running, so this couldn't be saved." : err.message;
      msg.classList.add("err");
    }
  });

  // ---------- stats (host computer only) ----------
  let statsTimer;
  async function renderStats() {
    clearTimeout(statsTimer);
    const sub = $("#stats-sub"), body = $("#stats-body");
    try {
      const r = await fetch("/api/stats", { cache: "no-store" });
      const j = await r.json();
      if (!r.ok) { sub.textContent = j.error || "Not available."; body.innerHTML = ""; return; }
      sub.textContent = `${j.testers} tester${j.testers === 1 ? "" : "s"} · ${j.events} events · updates every 10 seconds`;
      const max = Math.max(1, ...j.funnel.map(f => f.people));
      const pmf = j.survey || {}, pmfN = (pmf.very || 0) + (pmf.somewhat || 0) + (pmf.not || 0);
      const pct = n => pmfN ? Math.round(100 * (n || 0) / pmfN) : 0;
      const home = j.homescreen || {}, homeN = (home.yes || 0) + (home.maybe || 0) + (home.no || 0);
      const hPct = n => homeN ? Math.round(100 * (n || 0) / homeN) : 0;
      const names = list => list.map(([id, n]) => `<div class="bar"><span>${esc(byId[id]?.name || id)}</span><span class="bar-track"><i style="width:${Math.round(100 * n / Math.max(1, list[0][1]))}%"></i></span><em>${n}</em></div>`).join("") || `<p class="muted">Nothing yet.</p>`;
      body.innerHTML = `
        <div class="kpis">
          <div class="kpi"><b>${j.testers}</b><span>testers</span></div>
          <div class="kpi"><b>${j.returning}</b><span>came back another day</span></div>
          <div class="kpi"><b>${j.per_tester.saves}</b><span>saves per tester, not counting the ${j.per_tester.onboarding_picks} onboarding picks</span></div>
          <div class="kpi hot"><b>${pmfN ? pct(pmf.very) + "%" : "–"}</b><span>"very disappointed" (${pmfN} answer${pmfN === 1 ? "" : "s"})</span></div>
        </div>
        <div class="block"><h2>Funnel</h2><div class="bars">${j.funnel.map(f => `<div class="bar"><span>${esc(f.step)}</span><span class="bar-track"><i style="width:${Math.round(100 * f.people / max)}%"></i></span><em>${f.people}</em></div>`).join("")}</div></div>
        <div class="block"><h2>Would they miss it?</h2>
          <div class="bars">${[["very", "Very disappointed"], ["somewhat", "Somewhat disappointed"], ["not", "Not disappointed"]].map(([k, l]) => `<div class="bar"><span>${l}</span><span class="bar-track"><i style="width:${pct(pmf[k])}%"></i></span><em>${pct(pmf[k])}%</em></div>`).join("")}</div>
          <p class="note">Rule of thumb: if 40% or more say "very disappointed", people really want this. Under 20% means the hook isn't landing yet. With fewer than 20 answers, treat it as a hint, not a verdict.</p></div>
        <div class="block"><h2>Home screen?</h2>
          <div class="bars">${[["yes", "Yes, I'd use that"], ["maybe", "Maybe"], ["no", "No"]].map(([k, l]) => `<div class="bar"><span>${l}</span><span class="bar-track"><i style="width:${hPct(home[k])}%"></i></span><em>${hPct(home[k])}%</em></div>`).join("")}</div>
          <p class="note">${homeN} answer${homeN === 1 ? "" : "s"}. Promising if half or more say yes: that's the widget bet.</p></div>
        <div class="block"><h2>Guessing game</h2><p>${j.per_tester.guesses} guesses per tester${j.guess_accuracy != null ? ` · ${j.guess_accuracy}% right` : ""} · ${j.per_tester.stories} stories opened per tester · ${j.per_tester.challenges ?? 0} challenges sent per tester</p></div>
        <div class="block"><h2>Most saved</h2><div class="bars">${names(j.top_saved)}</div></div>
        <div class="block"><h2>Most opened stories</h2><div class="bars">${names(j.top_opened)}</div></div>
        <div class="block"><h2>Waitlist (${j.waitlist.length})</h2>${j.waitlist.length ? `<table class="tbl"><tbody>${j.waitlist.map(w => `<tr><td>${esc(w.email)}</td><td>${new Date(w.at * 1000).toLocaleString()}</td></tr>`).join("")}</tbody></table>` : `<p class="muted">No sign-ups yet.</p>`}</div>`;
      statsTimer = setTimeout(() => { if ($("#view-stats").classList.contains("on")) renderStats(); }, 10000);
    } catch {
      sub.textContent = "Start the test server to see results: python3 server.py";
      body.innerHTML = "";
    }
  }

  // ---------- challenge a friend (spoiler-free) ----------
  // Wordle's loop: the day's number, how you did, and a link, never the answer. The friend lands on
  // today's mystery (photo and three choices) and can send their own result back.
  function dateOfDay(n) { const d = parseLocal(C.launchDate || localISO()); d.setDate(d.getDate() + n - 1); return d; }
  function dayResult(n) {              // n = day number; returns "right" | "wrong" | "skip" | null (didn't play)
    const date = dateOfDay(n), iso = localISO(date), p = pickToday(PLACES, date, S);
    const g = S.guesses[p.id], r = S.revealed[p.id];
    // Places repeat once the list loops, so a result only counts on the day it was made.
    if (g && localISO(new Date(g.at)) === iso) return g.correct ? "right" : "wrong";
    if (r && (typeof r === "number" ? localISO(new Date(r)) === iso : n === dayNum)) return "skip";
    return null;
  }
  function weekResults() {             // up to 7 days, oldest first, ending today
    const out = [];
    for (let n = Math.max(1, dayNum - 6); n <= dayNum; n++) out.push(dayResult(n));
    return out.length ? out : [dayResult(dayNum)];
  }
  function challengeUrl() {
    // The public site when there is one, so links sent from the home-Wi-Fi test still open for friends.
    const base = /^https:\/\//.test(C.publicUrl || "") ? C.publicUrl : location.origin + location.pathname;
    return `${base.replace(/[?#].*$/, "")}?c=${dayNum}`;
  }

  // The challenge message. This text is the growth loop: it has to make a friend tap the link without
  // giving the place away. shareChallenge() puts the link on its own line after it.
  //   day      today's number, like 23
  //   result   today: "right", "wrong" or "skip" (used "Just tell me")
  //   week     up to 7 results, oldest first, ending with today; null = didn't play that day
  //   appName  "Elsewhere"
  // It must never contain the place's name, country or anything else that identifies it.
  // Example, after 5 days of playing:
  //   Elsewhere #23: I got it ✅
  //   🟩🟩🟥⬜🟩 3/4 this week
  //   Where on Earth is today's place? Your turn 👇
  function challengeText({ day, result, week, appName }) {
    const how = { right: "I got it ✅", wrong: "I missed it ❌", skip: "it stumped me 🤷" }[result] || "your turn";
    const lines = [`${appName} #${day}: ${how}`];
    // The week row: three choices make one right answer weak bragging, a run of days isn't.
    // Days before this person's first game are left off, so a new player doesn't get a row of blanks.
    const start = week.findIndex(r => r !== null), shown = start < 0 ? [] : week.slice(start);
    const played = shown.filter(Boolean).length, right = shown.filter(r => r === "right").length;
    if (played >= 2) lines.push(`${shown.map(r => ({ right: "🟩", wrong: "🟥" })[r] || "⬜").join("")} ${right}/${played} this week`);
    lines.push("Where on Earth is today's place? Your turn 👇");
    return lines.join("\n");
  }

  async function shareChallenge() {
    const week = weekResults(), result = dayResult(dayNum);
    const message = `${challengeText({ day: dayNum, result, week, appName: C.appName || "Elsewhere" })}\n${challengeUrl()}`;
    track("share_challenge", { day: dayNum, result, right: week.filter(r => r === "right").length, played: week.filter(Boolean).length });
    bump();
    if (navigator.share && isTouch) {
      // One text field, link included: some apps keep only one of text and url when given both.
      try { await navigator.share({ text: message }); track("challenge_share_done", { day: dayNum }); return; }
      catch (err) { if (err && err.name === "AbortError") return; }
    }
    openModal(`<p class="m-title">Challenge a friend</p>
      <p class="m-msg">${esc(message).replace(/\n/g, "<br>")}</p>
      <p class="m-hint">It says how you did, never where. Paste it in a group chat.</p>
      <div class="m-btns"><button class="btn primary" data-act="copy-share">Copy message</button></div>`);
    modalShare = { text: message };
  }

  // ---------- share images ----------
  const SERIF = '"Instrument Serif", Georgia, serif', SANS = 'Inter, -apple-system, "Segoe UI", sans-serif';
  async function fontsReady() {
    try { await Promise.all([`400 90px ${SERIF}`, `italic 400 44px ${SERIF}`, `600 30px ${SANS}`, `500 30px ${SANS}`].map(f => document.fonts.load(f))); } catch { /* fallback fonts */ }
  }
  const imgCache = {};
  function loadImg(src) {
    return imgCache[src] || (imgCache[src] = new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("Photo failed to load")); im.src = src; }));
  }
  function cover(ctx, im, x, y, w, h, pos = "50% 50%") {
    const [fx, fy] = pos.split(" ").map(v => parseFloat(v) / 100);
    const s = Math.max(w / im.naturalWidth, h / im.naturalHeight), sw = w / s, sh = h / s;
    ctx.drawImage(im, (im.naturalWidth - sw) * fx, (im.naturalHeight - sh) * fy, sw, sh, x, y, w, h);
  }
  function wrap(ctx, text, maxW) {
    const lines = []; let line = "";
    for (const word of text.split(/\s+/)) {
      const t = line ? line + " " + word : word;
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = word; } else line = t;
    }
    if (line) lines.push(line);
    return lines;
  }
  function fitFont(ctx, text, maxW, size, min, weight, family) {
    for (let s = size; s >= min; s -= 2) { ctx.font = `${weight} ${s}px ${family}`; if (ctx.measureText(text).width <= maxW) return s; }
    return min;
  }
  function shade(ctx, w, h, from, to, a1, a2) {
    const g = ctx.createLinearGradient(0, from, 0, to);
    g.addColorStop(0, `rgba(0,0,0,${a1})`); g.addColorStop(1, `rgba(0,0,0,${a2})`);
    ctx.fillStyle = g; ctx.fillRect(0, Math.min(from, to), w, Math.abs(to - from));
  }
  // CC BY / BY-SA need attribution wherever the photo goes, so every exported image carries it.
  const creditLine = id => PH[id] ? `Photo: ${PH[id].credit} · ${PH[id].license} · Wikimedia Commons · modified` : "";
  function drawCredit(ctx, id, x, y, maxW, color, size = 22) {
    const t = creditLine(id); if (!t) return;
    ctx.save(); ctx.fillStyle = color;
    const s = fitFont(ctx, t, maxW, size, 14, 500, SANS);
    // Narrow spaces (3-column map tiles): wrap downward rather than cut off the author or license.
    const lines = ctx.measureText(t).width <= maxW ? [t] : wrap(ctx, t, maxW);
    lines.forEach((l, i) => ctx.fillText(l, x, y + i * Math.round(s * 1.3)));
    ctx.restore();
  }
  function brand(ctx, x, y, color, align = "left") {
    ctx.textAlign = align; ctx.fillStyle = color; ctx.font = `400 46px ${SERIF}`; ctx.fillText(C.appName || "Elsewhere", x, y); ctx.textAlign = "left";
  }

  async function renderCard(kind, p) {
    await fontsReady();
    const ph = PH[p.id], im = await loadImg(ph.src);
    const [w, h] = kind === "postcard" ? [1080, 1350] : [1080, 1920];
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const ctx = cv.getContext("2d"); ctx.textBaseline = "alphabetic";
    if (kind === "postcard") {
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h);
      cover(ctx, im, 40, 40, w - 80, 880, ph.pos);
      ctx.fillStyle = "#11141a"; fitFont(ctx, p.name, w - 160, 96, 54, 400, SERIF); ctx.fillText(p.name, 80, 1030);
      ctx.fillStyle = "#5b6270"; ctx.font = `500 30px ${SANS}`; ctx.fillText(p.region, 80, 1082);
      ctx.fillStyle = "#11141a"; ctx.font = `italic 400 42px ${SERIF}`;
      wrap(ctx, p.hook, w - 160).slice(0, 2).forEach((l, i) => ctx.fillText(l, 80, 1158 + i * 50));
      ctx.fillStyle = "#8a909c"; ctx.font = `500 24px ${SANS}`; ctx.fillText(fmtCoords(p), 80, h - 52);
      drawCredit(ctx, p.id, 80, h - 98, w - 160, "#9aa0ab", 20);
      brand(ctx, w - 80, h - 48, "#11141a", "right");
    } else if (kind === "hook") {
      cover(ctx, im, 0, 0, w, h, ph.pos);
      shade(ctx, w, h, 0, 420, .45, 0); shade(ctx, w, h, 820, h, 0, .82);
      ctx.fillStyle = "#fff"; ctx.font = `600 34px ${SANS}`; ctx.fillText("Where on Earth is this?", 80, 1120);
      ctx.font = `400 92px ${SERIF}`;
      const lines = wrap(ctx, p.hook, 880).slice(0, 4);
      lines.forEach((l, i) => ctx.fillText(l, 80, 1230 + i * 98));
      ctx.font = `500 30px ${SANS}`; ctx.globalAlpha = .9; ctx.fillText("Answer in the next frame", 80, 1230 + lines.length * 98 + 40); ctx.globalAlpha = 1;
      brand(ctx, 80, 150, "#fff");
      drawCredit(ctx, p.id, 80, 198, w - 160, "rgba(255,255,255,.8)");
    } else {
      cover(ctx, im, 0, 0, w, h, ph.pos);
      shade(ctx, w, h, 0, 420, .45, 0); shade(ctx, w, h, 760, h, 0, .86);
      ctx.fillStyle = "#fff"; ctx.font = `600 32px ${SANS}`; ctx.fillText(p.country, 80, 1060);
      fitFont(ctx, p.name, 900, 124, 64, 400, SERIF); ctx.fillText(p.name, 80, 1180);
      ctx.font = `500 32px ${SANS}`; ctx.globalAlpha = .92; ctx.fillText(p.region, 80, 1236); ctx.globalAlpha = 1;
      ctx.font = `400 40px ${SANS}`;
      wrap(ctx, p.fact, 900).slice(0, 4).forEach((l, i) => ctx.fillText(l, 80, 1330 + i * 54));
      ctx.font = `500 26px ${SANS}`; ctx.globalAlpha = .8; ctx.fillText(fmtCoords(p), 80, 1580); ctx.globalAlpha = 1;
      brand(ctx, 80, 150, "#fff");
      drawCredit(ctx, p.id, 80, 198, w - 160, "rgba(255,255,255,.8)");
    }
    return cv;
  }

  async function renderMapCard() {
    await fontsReady();
    const saved = savedPlaces(), countries = new Set(saved.map(p => p.country));
    const w = 1080, h = 1920, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#0c0f14"; ctx.fillRect(0, 0, w, h);
    brand(ctx, 80, 170, "rgba(255,255,255,.8)");
    ctx.fillStyle = "#fff"; ctx.font = `400 104px ${SERIF}`; ctx.fillText("Where I want to go", 80, 330);
    ctx.font = `500 34px ${SANS}`; ctx.fillStyle = "rgba(255,255,255,.75)";
    ctx.fillText(`${saved.length} place${saved.length > 1 ? "s" : ""} · ${countries.size} countr${countries.size > 1 ? "ies" : "y"}`, 80, 395);
    drawWorld(ctx, 40, 450, 1000, 1000 * W.rows / W.cols, saved, { land: "rgba(255,255,255,.26)", pin: 9 });
    // photo tiles: 1 big, 2 side by side, or a 3-column grid of up to 6
    const tiles = saved.slice(0, 6), n = tiles.length, cols = n <= 1 ? 1 : (n <= 2 || n === 4) ? 2 : 3, rows = Math.ceil(n / cols);
    const gap = 20, top = 880, bottom = h - 170, tw = (1000 - (cols - 1) * gap) / cols;
    const th = Math.min((bottom - top - (rows - 1) * gap) / rows, tw * 1.3);
    const ims = await Promise.all(tiles.map(p => loadImg(PH[p.id].src).catch(() => null)));
    tiles.forEach((p, i) => {
      const x = 40 + (i % cols) * (tw + gap), y = top + Math.floor(i / cols) * (th + gap);
      ctx.save(); ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x, y, tw, th, 28); else ctx.rect(x, y, tw, th);
      ctx.clip();
      ctx.fillStyle = "#1a1e26"; ctx.fillRect(x, y, tw, th);
      if (ims[i]) cover(ctx, ims[i], x, y, tw, th, PH[p.id].pos);
      const g = ctx.createLinearGradient(0, y + th * .55, 0, y + th); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,0,0,.75)");
      ctx.fillStyle = g; ctx.fillRect(x, y, tw, th);
      ctx.fillStyle = "#fff"; fitFont(ctx, p.name, tw - 40, cols === 3 ? 38 : 56, 24, 400, SERIF); ctx.fillText(p.name, x + 20, y + th - (cols === 3 ? 54 : 70));
      ctx.font = `600 ${cols === 3 ? 22 : 28}px ${SANS}`; ctx.globalAlpha = .85; ctx.fillText(p.country, x + 20, y + th - (cols === 3 ? 22 : 30)); ctx.globalAlpha = 1;
      const th2 = cols === 3 ? 110 : 64; // narrow tiles wrap the credit onto 2–3 lines
      const tg = ctx.createLinearGradient(0, y, 0, y + th2); tg.addColorStop(0, "rgba(0,0,0,.6)"); tg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = tg; ctx.fillRect(x, y, tw, th2);
      drawCredit(ctx, p.id, x + 18, y + 32, tw - 36, "rgba(255,255,255,.85)", cols === 3 ? 15 : 18);
      ctx.restore();
    });
    ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.font = `500 28px ${SANS}`;
    ctx.fillText(saved.length > 6 ? `+ ${saved.length - 6} more on my map  ·  ${C.tagline || ""}` : (C.tagline || ""), 80, h - 90);
    return cv;
  }

  let modalShare = null;
  function openModal(html) { $("#modal-body").innerHTML = html; $("#modal").hidden = false; }
  function closeModal() { $("#modal").hidden = true; $("#modal-body").innerHTML = ""; modalShare = null; }

  async function shareImage(kind, p) {
    openModal(`<p class="m-title">Making your ${kind === "map" ? "map" : "postcard"}…</p>`);
    try {
      const cv = kind === "map" ? await renderMapCard() : await renderCard("postcard", p);
      const blob = await new Promise(r => cv.toBlob(r, "image/jpeg", .92));
      const url = URL.createObjectURL(blob);
      const fname = kind === "map" ? "my-elsewhere-map.jpg" : `elsewhere-${p.id}.jpg`;
      const text = kind === "map"
        ? `My travel map so far: ${savedPlaces().length} places I want to go. Found on ${C.appName}.`
        : `${p.hook}\n${p.name}, ${p.region}. We should go.`;
      const file = new File([blob], fname, { type: "image/jpeg" });
      const canShare = !!(navigator.canShare && navigator.canShare({ files: [file] }));
      modalShare = { file, text };
      openModal(`<p class="m-title">${kind === "map" ? "Your map" : "Send it to someone you'd go with"}</p>
        <img src="${url}" alt="${kind === "map" ? "Your saved places on a world map" : `Postcard of ${esc(p.name)}`}">
        <p class="m-hint">${isTouch ? "Press and hold the image to save it." : "Download it and send it."}</p>
        <div class="m-btns">
          ${canShare ? `<button class="btn primary" data-act="native-share">${I.share} Share</button>` : ""}
          <a class="btn ${canShare ? "outline" : "primary"}" href="${url}" download="${fname}">Download</a>
          <button class="btn outline" data-act="copy-share">Copy message</button>
        </div>`);
      track(kind === "map" ? "share_map" : "share_postcard", { id: p ? p.id : "", n: savedPlaces().length });
      bump();
    } catch (err) {
      openModal(`<p class="m-title">That didn't work</p><p>${esc(err.message)}</p>`);
    }
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; }
    catch {
      const ta = document.createElement("textarea"); ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch { ok = false; }
      ta.remove(); return ok;
    }
  }

  // ---------- studio ----------
  let studioReady = false;
  function studioCaption(p) {
    const tag = p.country.toLowerCase().replace(/[^a-z]/g, "");
    // No spoilers: the caption sits under a "where is this?" video. The answer lives in the last frame
    // (and in your first comment: "It's ${name}, ${region}").
    return `${p.hook} Where do you think this is?\n\nAnswer in the last frame. I get one place like this on my phone every morning, and I'm building my travel list without even trying. Follow for tomorrow's.\n\n#travel #wanderlust #placesthatdontlookreal #${tag} #traveltok\n\n${creditLine(p.id)}\n\nFirst comment: It's ${p.name}, ${p.region}. ${p.fact}`;
  }
  async function drawStudio() {
    const p = byId[$("#st-place").value], kind = $('input[name="kind"]:checked').value;
    const src = await renderCard(kind, p), cv = $("#st-canvas");
    cv.width = src.width; cv.height = src.height; cv.getContext("2d").drawImage(src, 0, 0);
    const a = $("#st-download");
    a.href = cv.toDataURL("image/png"); a.download = `${p.id}-${kind}.png`;
    $("#st-caption").value = studioCaption(p);
  }
  function renderStudio() {
    if (!studioReady) {
      $("#st-place").innerHTML = PLACES.map((p, i) => `<option value="${p.id}">Day ${i + 1} · ${esc(p.name)}</option>`).join("");
      $("#st-place").value = today.id;
      $("#st-place").addEventListener("change", drawStudio);
      $$('input[name="kind"]').forEach(r => r.addEventListener("change", drawStudio));
      studioReady = true;
    }
    drawStudio().catch(err => toast(err.message));
  }

  // ---------- onboarding ----------
  const PICKS = ["moraine-lake", "santorini", "fushimi-inari", "salar-de-uyuni", "cappadocia", "ha-long-bay", "plitvice", "petra", "lencois", "hallstatt", "zhangjiajie", "machu-picchu"]
    .filter(id => byId[id] && id !== (today && today.id)).slice(0, 9);
  const picked = new Set();
  function startOnboarding() {
    document.body.classList.add("onboarding");
    $("#onboard").hidden = false;
    // A sharp, famous-looking photo that is NOT today's place, so the first screen sells the idea
    // without spoiling today's guess. Step 2 blurs it behind the picker.
    const hero = ["moraine-lake", "santorini", "zhangjiajie", "fly-geyser"].find(id => PH[id] && id !== today.id) || today.id;
    $("#ob-bg").style.backgroundImage = `url("${PH[hero].src}")`;
    $("#ob-bg").style.backgroundPosition = PH[hero].pos || "center";
    track("onboard_start");
  }
  function onboardStep2() {
    $("#ob-1").hidden = true; $("#ob-2").hidden = false; $("#ob-bg").classList.add("soft");
    $("#ob-grid").innerHTML = PICKS.map(id => `<button class="ob-pick" data-pick="${id}" aria-pressed="false">
      <img src="${PH[id].thumb}" alt="" style="object-position:${PH[id].pos || "50% 50%"}"><span>${esc(byId[id].name)}</span><i class="tick">${I.check}</i></button>`).join("");
    updatePickBtn();
  }
  function updatePickBtn() { $("#ob-done").textContent = picked.size ? `Start my map · ${picked.size} picked` : "Start my map"; }
  function finishOnboarding(skipped) {
    const now = Date.now();
    [...picked].reverse().forEach((id, i) => { if (!isSaved(id)) S.saved.unshift({ id, at: now - i }); });
    S.onboarded = true; persist(); updateBadge();
    $("#onboard").hidden = true; document.body.classList.remove("onboarding");
    track("onboard_done", { picked: picked.size, skipped: !!skipped });
    for (const id of picked) track("place_save", { id, src: "onboarding" });
    if (picked.size) toast(`${picked.size} place${picked.size > 1 ? "s" : ""} on your map. Now, today's place.`);
  }

  // ---------- tester survey (Sean Ellis "how disappointed" test) ----------
  let surveyShown = false;
  function maybeSurvey() {
    if (!api || surveyShown || S.survey.pmf || !S.onboarded || S.actions < 5) return;
    surveyShown = true; setTimeout(showSurvey, 1400);
  }
  function showSurvey() {
    if (!$("#modal").hidden || $("#sheet").classList.contains("open")) { setTimeout(showSurvey, 4000); return; }
    $("#survey-body").innerHTML = `<h3>Quick question for our first testers</h3>
      <p>How would you feel if you could no longer use ${esc(C.appName)}?</p>
      <div class="opts">
        <button class="btn outline" data-pmf="very">Very disappointed</button>
        <button class="btn outline" data-pmf="somewhat">Somewhat disappointed</button>
        <button class="btn outline" data-pmf="not">Not disappointed</button>
      </div>`;
    $("#survey").hidden = false;
    track("survey_shown");
  }
  function surveyStep2() {
    $("#survey-body").innerHTML = `<h3>Would you put this on your home screen or lock screen?</h3>
      <p>As a widget or wallpaper that changes every morning.</p>
      <div class="opts">
        <button class="btn outline" data-home="yes">Yes, I'd use that</button>
        <button class="btn outline" data-home="maybe">Maybe</button>
        <button class="btn outline" data-home="no">No</button>
      </div>`;
  }

  // ---------- one click handler for everything ----------
  document.addEventListener("click", e => {
    const t = e.target.closest("button, a");
    if (!t) {
      if (e.target.closest("#view-today") && !e.target.closest(".caption, .actions, .topbar")) {
        if (mysteryOn()) { const c = $("#choices"); if (c) { c.classList.remove("nudge"); void c.offsetWidth; c.classList.add("nudge"); } }
        else openSheet();
      }
      if (e.target.id === "modal") closeModal();
      return;
    }
    if (t.dataset.track) track(t.dataset.track, { id: current ? current.id : "" });
    if (t.classList.contains("choice")) return guess(t);
    if (t.dataset.filter) { filter = t.dataset.filter; return renderDiscover(); }
    if (t.dataset.pick) {
      const on = !picked.has(t.dataset.pick);
      on ? picked.add(t.dataset.pick) : picked.delete(t.dataset.pick);
      t.setAttribute("aria-pressed", on); updatePickBtn(); return;
    }
    if (t.dataset.pmf) { S.survey.pmf = t.dataset.pmf; persist(); track("survey_pmf", { answer: t.dataset.pmf }); return surveyStep2(); }
    if (t.dataset.home) {
      S.survey.homescreen = t.dataset.home; persist(); track("survey_homescreen", { answer: t.dataset.home });
      $("#survey-body").innerHTML = `<h3>Thank you!</h3><p>That genuinely helps decide what gets built next.</p>`;
      return setTimeout(() => { $("#survey").hidden = true; }, 1800);
    }
    if (t.id === "back") { e.preventDefault(); return history.length > 1 ? history.back() : (location.hash = mode === "map" ? "map" : "discover"); }
    switch (t.dataset.act) {
      case "story": return openSheet();
      case "close": return closeSheet();
      case "save": return toggleSave(current, t.closest("#sheet") ? "sheet" : "viewer");
      case "postcard": return shareImage("postcard", current);
      case "challenge": return shareChallenge();
      case "share-map": return shareImage("map");
      case "reveal":
        S.revealed[current.id] = Date.now(); persist(); track("reveal_skip", { id: current.id });
        return renderCaption(true);
      case "unsave": {
        const p = byId[t.dataset.id];
        if (p) { S.saved = S.saved.filter(s => s.id !== p.id); persist(); track("place_unsave", { id: p.id, src: "map" }); updateBadge(); renderMap(); }
        return;
      }
      case "close-modal": return closeModal();
      case "native-share":
        if (modalShare) navigator.share({ files: [modalShare.file], text: modalShare.text }).then(() => track("native_share_done")).catch(() => {});
        return;
      case "copy-share": if (modalShare) copyText(modalShare.text).then(ok => toast(ok ? "Copied" : "Couldn't copy")); return;
      case "copy-studio": copyText($("#st-caption").value).then(ok => toast(ok ? "Caption copied" : "Couldn't copy")); return;
      case "ob-next": return onboardStep2();
      case "ob-done": return finishOnboarding(false);
      case "ob-skip": picked.clear(); return finishOnboarding(true);
      case "survey-close": $("#survey").hidden = true; track("survey_dismiss"); return;
      case "install": return installApp();
      case "reset":
        try { localStorage.removeItem(KEY); } catch { /* ignore */ }
        location.href = location.pathname; return;
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (!$("#modal").hidden) closeModal(); else closeSheet(); }
    if (document.body.dataset.view === "today" && !$("#sheet").classList.contains("open") && !e.target.closest("input, textarea, select")) {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
  });

  // ---------- install as an app ----------
  // Android/desktop Chrome offers a real install prompt; iPhone needs Safari's Share > Add to Home Screen.
  const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let installPrompt = null;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); installPrompt = e; renderInstall(); });
  addEventListener("appinstalled", () => { installPrompt = null; track("app_installed", {}); renderInstall(); });
  function renderInstall() {
    const body = $("#install-body"); if (!body) return;
    const how = `It opens full screen from its own icon${onTestServer ? "" : ", and today's place opens even without signal"}.`;
    body.innerHTML = standalone() ? `<p>You're using the app. A new place is waiting every morning.</p>`
      : installPrompt ? `<p>${how}</p><button class="btn primary" data-act="install">Install Elsewhere</button>`
      : isIOS ? `<ol class="install-steps"><li>Open this page in <b>Safari</b>.</li><li>Tap the Share button <span class="ico">${I.share}</span>.</li>
          <li>Choose <b>Add to Home Screen</b>, then <b>Add</b>.</li></ol><p class="muted">${how}</p>`
      : `<p><b>Android:</b> open it in Chrome, tap the ⋮ menu, then <b>Install app</b> or <b>Add to Home screen</b>.</p>
         <p><b>iPhone:</b> open it in Safari, tap Share, then <b>Add to Home Screen</b>.</p><p class="muted">${how}</p>`;
  }
  async function installApp() {
    if (!installPrompt) return renderInstall();
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice.catch(() => ({ outcome: "error" }));
    track("install_prompt", { outcome }); installPrompt = null; renderInstall();
  }
  function startOffline() {
    // Public site only: the test server must always serve fresh code and never cache /api.
    if (onTestServer || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("sw.js").catch(() => {});
    navigator.serviceWorker.ready.then(() => {
      // Save today's photo (on a first visit it loaded before this helper started) and tomorrow's, so the
      // next morning opens instantly, even offline. Both come from this site only.
      const next = pickToday(PLACES, dateOfDay(dayNum + 1), S);
      const ids = [...new Set([today.id, next && next.id].filter(Boolean))];
      const idle = window.requestIdleCallback || (f => setTimeout(f, 4000));
      idle(() => setTimeout(() => ids.forEach(id => fetch(PH[id].src).catch(() => {})), 3000));
    });
  }

  // ---------- boot ----------
  if (!PLACES.length) { noPhotos(); }
  else {
    // Redraw as each minute starts, so the big clock turns over with the phone's own clock.
    (function minutely() { tick(); setTimeout(minutely, 60000 - Date.now() % 60000 + 50); })();
    updateBadge();
    track("app_open", {
      date: localISO(), day: dayNum, session_n: S.sessions, w: innerWidth,
      standalone: matchMedia("(display-mode: standalone)").matches || navigator.standalone === true,
      returning: S.firstVisit !== localISO()
    });
    addEventListener("hashchange", route);
    route();
    startOffline();
    const h = location.hash.slice(1);
    if (challengeDay) {
      // A friend came to play: straight to today's mystery. Onboarding waits for their next visit.
      const played = !!dayResult(dayNum);
      track("challenge_open", { day: challengeDay, today: dayNum, played, onboarded: S.onboarded });
      if (!h || h === "today") setTimeout(() => toast(played ? `You've played Day ${dayNum} already. Send yours back!`
        : challengeDay === dayNum ? "A friend challenged you. Where on Earth is this?"
        : `That challenge was Day ${challengeDay}. Here's today's place.`), 700);
    } else if (!S.onboarded && !["stats", "studio"].includes(h)) startOnboarding();
  }
}
