(function () {
  const $ = s => document.querySelector(s);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  let C = window.DEFAULT_CONTENT;

  function waNumber() { return String(C.whatsapp || "").replace(/\D/g, ""); }
  function waUrl(text) {
    const n = waNumber();
    return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent(text || "Hi Shivaajyothi, మీ digital marketing services గురించి తెలుసుకోవాలి.") : "#contact";
  }

  function render() {
    document.querySelectorAll("[data-k]").forEach(n => { const v = C[n.dataset.k]; if (v != null) n.textContent = v; });
    document.querySelectorAll("[data-src]").forEach(n => { const v = C[n.dataset.src]; if (v) n.src = v; });

    // Entry words
    const ew = $("#entryWords"); ew.innerHTML = "";
    String(C.entry_words || "").split(",").map(s => s.trim()).filter(Boolean).forEach((w, i, arr) => {
      const s = el("span", "", w); s.style.animationDelay = (0.9 + i * 0.4) + "s"; ew.appendChild(s);
      if (i < arr.length - 1) { const d = el("span", "dot", "•"); d.style.animationDelay = (1.1 + i * 0.4) + "s"; ew.appendChild(d); }
    });

    // Services
    const services = window.parseList(C.services);
    const sg = $("#servicesGrid"); sg.innerHTML = "";
    const sel = $("#fService"); sel.innerHTML = "";
    services.forEach((s, i) => {
      const card = el("div", "card reveal"); card.style.transitionDelay = (i % 4) * 0.08 + "s";
      card.append(el("div", "icon", s.icon || "✨"), el("h3", "", s.title), el("p", "", s.desc));
      const b = el("button", "price", "💬 " + (C.price_label || "Contact for Price"));
      b.onclick = e => { e.stopPropagation(); sel.value = s.title; location.hash = "#contact"; $("#fName").focus({ preventScroll: true }); };
      card.append(b, el("span", "more-link", "వివరాలు →")); sg.append(card);
      card.tabIndex = 0; card.setAttribute("role", "button"); card.style.cursor = "pointer";
      const open = () => openInfo({ icon: s.icon || "✨", img: SERVICE_IMG[i] ? C[SERVICE_IMG[i]] : "", title: s.title, desc: s.desc,
        heading: "ఇందులో ఏమేమి ఉంటాయి:", points: listPts(s.points, SERVICE_POINTS[i]),
        wa: "Hi Shivaajyothi 🙏 నాకు '" + s.title + "' service గురించి details & price కావాలి." });
      card.onclick = open; card.onkeydown = e => { if (e.key === "Enter") open(); };
      const o = el("option", "", s.title); o.value = s.title; sel.append(o);
    });
    const other = el("option", "", "Other / ఇంకా వేరే"); other.value = "Other"; sel.append(other);

    // Welcome women beside the house (namaste) — real photo if uploaded
    [["#ewL", "welcome_img_left", 0], ["#ewR", "welcome_img_right", 1]].forEach(([sel, key, i]) => {
      const box = $(sel); if (!box) return;
      const tag = () => box.append(el("div", "welcome-tag", i === 0 ? "🙏 స్వాగతం" : "🙏 Welcome"));
      const cartoon = () => { box.classList.remove("photo", "cutout"); box.innerHTML = window.womanFigure(i); tag(); };
      box.innerHTML = "";
      if (C[key]) {
        const im = el("img"); im.alt = "Welcome"; im.onerror = cartoon; im.src = C[key];
        box.classList.add(/\.png($|\?)/i.test(C[key]) ? "cutout" : "photo"); box.append(im); tag();
      } else cartoon();
    });

    // Small business women (animated)
    const BUBBLES = [["❤️ New Likes","🛍️ Sales"],["✂️ New Designs","⭐ Reviews"],["📲 WA Orders","🔥 Trending"],["📅 Bookings","✨ Offers"]];
    const HEARTS = ["❤️","💖","👍","⭐"];
    const wgr = $("#womenGrid"); wgr.innerHTML = "";
    window.parseList(C.women_items).forEach((s, i) => {
      const card = el("div", "w-card reveal"); card.style.transitionDelay = (i % 4) * 0.1 + "s";
      const stage = el("div", "w-stage");
      const real = C["women_img_" + (i + 1)];
      if (real) {
        const im = el("img", "real"); im.alt = s.title; stage.style.padding = "0";
        im.onerror = () => { im.remove(); stage.style.padding = ""; stage.insertAdjacentHTML("afterbegin", window.womenScene(i)); };
        im.src = real; stage.append(im);
      } else stage.innerHTML = window.womenScene(i);
      const hearts = el("div", "hearts");
      for (let h = 0; h < 4; h++) { const sp = el("span", "", HEARTS[(i + h) % 4]); sp.style.left = (55 + h * 10) + "%"; sp.style.animationDelay = (h * 0.75) + "s"; hearts.append(sp); }
      const bb = BUBBLES[i % 4];
      stage.append(hearts, el("div", "w-bubble wb1", bb[0]), el("div", "w-bubble wb2", bb[1]));
      const body = el("div", "w-body"); body.append(el("h3", "", s.title), el("p", "", s.desc), el("span", "more-link", "చూడండి →"));
      card.append(stage, body); wgr.append(card);
      card.tabIndex = 0; card.setAttribute("role", "button");
      const open = () => openInfo({ img: real, scene: !real ? window.womenScene(i) : "", title: s.title, desc: s.desc,
        heading: "మీ " + s.title + " business కోసం నేను చేసేవి:", points: listPts(s.points, WOMEN_POINTS[i % 4]),
        wa: "Hi Shivaajyothi 🙏 నా " + s.title + " business కి digital marketing plan కావాలి." });
      card.onclick = open; card.onkeydown = e => { if (e.key === "Enter") open(); };
    });

    // Why
    const wg = $("#whyGrid"); wg.innerHTML = "";
    window.parseList(C.why_items).forEach((s, i) => {
      const card = el("div", "card reveal"); card.style.transitionDelay = i * 0.08 + "s";
      card.append(el("div", "icon", s.icon || "🌸"), el("h3", "", s.title), el("p", "", s.desc)); wg.append(card);
    });

    // Journey
    const tl = $("#timeline"); tl.innerHTML = "";
    window.parseList(C.journey_items).forEach((s, i) => {
      const st = el("div", "t-step reveal"); st.style.transitionDelay = i * 0.15 + "s";
      st.append(el("div", "t-num", String(i + 1)), el("h3", "", s.title), el("p", "", s.desc)); tl.append(st);
    });

    // Consultation steps
    const cg = $("#consultGrid"); cg.innerHTML = "";
    window.parseList(C.consult_items).forEach((s, i) => {
      const st = el("div", "c-step reveal"); st.style.transitionDelay = i * 0.12 + "s";
      const ic = el("div", "icon", s.icon || "✨"); ic.style.animationDelay = (-i * 0.7) + "s";
      st.append(ic, el("h3", "", s.title), el("p", "", s.desc)); cg.append(st);
    });

    // Contact buttons (number / email not shown — click చేస్తే open అవుతుంది)
    const cb = $("#contactBtns"); cb.innerHTML = "";
    const addBtn = (cls, icon, label, sub, href, blank) => {
      const a = el("a", cls); a.href = href; if (blank) { a.target = "_blank"; a.rel = "noopener"; }
      const ic = el("span", "ic", icon); const t = el("span"); t.append(document.createTextNode(label), el("small", "", sub));
      a.append(ic, t); cb.append(a);
    };
    addBtn("cb-wa wa-link", "💬", "WhatsApp లో Chat చేయండి", "ఒక్క click తో message", waUrl(), !!waNumber());
    if (C.instagram) addBtn("cb-ig", "📸", "Instagram", "Follow & DM చేయండి", C.instagram, true);
    if (C.email) addBtn("cb-mail", "✉️", "Email పంపండి", "Details తో mail చేయండి", "mailto:" + C.email, false);
    if (C.youtube) addBtn("cb-yt", "▶️", "YouTube", "Tips videos చూడండి", C.youtube, true);
    if (C.facebook) addBtn("cb-fb", "👍", "Facebook", "Page Like చేయండి", C.facebook, true);

    document.querySelectorAll(".wa-link").forEach(a => {
      a.href = waUrl(a.dataset.wa);
      if (waNumber()) { a.target = "_blank"; a.rel = "noopener"; }
    });
    setupOffer();
    $("#yr").textContent = new Date().getFullYear();
    observeReveal();
  }

  // ---------- Detail popup (cards click) ----------
  const WOMEN_POINTS = [
    ["✨ కొత్త collection reels & photo posts", "🎉 Festival / offer posters", "📱 Instagram & Facebook page marketing", "🏷️ Boutique logo & brand labels"],
    ["✂️ మీ designs చూపించే reels", "🎨 Tailoring shop logo & branding", "💍 Wedding season offer posters", "📅 Monthly content plan"],
    ["🫙 Pickle jar labels & product posters", "📲 WhatsApp status & order posts", "🏷️ Brand name & logo", "🎵 AI music తో short reels"],
    ["💄 Bridal & mehendi package posters", "🎬 Work showcase reels", "📈 Instagram page growth", "💌 Booking offers & digital invitations"]
  ];
  const SERVICE_POINTS = [
    ["Post captions & reels scripts", "Hashtags & SEO keywords", "Telugu + English content", "మీ business కి తగ్గ ideas"],
    ["Logo design", "Brand colors & fonts", "Visiting card / product labels", "Social media profile look"],
    ["Shop opening / launch invitations", "Function & event invitations", "WhatsApp లో పంపడానికి ready image / video"],
    ["Page setup & bio", "Regular posting plan", "Audience growth & engagement", "Enquiries పెరిగేలా CTA posts"],
    ["Brand jingle", "Reels background music", "Ads కోసం custom music"],
    ["Offer & discount posters", "Festival greeting posts", "New arrival posters"],
    ["Monthly content calendar", "ఏమి, ఎప్పుడు post చేయాలో plan", "Growth review & improvements"]
  ];
  const SERVICE_IMG = { 0: "women_img_1", 1: "women_img_2", 5: "women_img_3", 3: "women_img_4" };
  function listPts(v, fb) { const a = String(v || "").split("\n").map(x => x.trim()).filter(Boolean); return a.length ? a : (fb || []); }
  function openInfo(o) {
    const m = $("#infoModal"), box = $("#infoBody"); box.innerHTML = "";
    const media = el("div", "info-media");
    if (o.img) { const im = el("img"); im.src = o.img; im.alt = o.title; media.append(im); }
    else if (o.scene) media.innerHTML = o.scene;
    else media.classList.add("no-img");
    if (o.icon) media.append(el("div", "info-icon", o.icon));
    const hearts = el("div", "hearts"); ["❤️", "👍", "⭐", "💖"].forEach((h, k) => { const sp = el("span", "", h); sp.style.left = (20 + k * 18) + "%"; sp.style.animationDelay = k * 0.6 + "s"; hearts.append(sp); });
    media.append(hearts);
    const txt = el("div", "info-text");
    txt.append(el("h3", "", o.title), el("p", "", o.desc), el("h4", "", o.heading));
    const ul = el("ul"); o.points.forEach((p, k) => { const li = el("li", "", p); li.style.animationDelay = (0.25 + k * 0.12) + "s"; ul.append(li); });
    const a = el("a", "btn btn-primary", "💬 WhatsApp లో అడగండి"); a.href = waUrl(o.wa); if (waNumber()) { a.target = "_blank"; a.rel = "noopener"; }
    txt.append(ul, a); box.append(media, txt);
    m.classList.remove("hidden");
  }
  $("#infoClose").onclick = () => $("#infoModal").classList.add("hidden");
  $("#infoModal").onclick = e => { if (e.target.id === "infoModal") $("#infoModal").classList.add("hidden"); };
  addEventListener("keydown", e => { if (e.key === "Escape") { $("#infoModal").classList.add("hidden"); $("#spinModal").classList.add("hidden"); $("#thanksModal").classList.add("hidden"); } });

  // ---------- Spin & Win offer ----------
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  let prizes = [], spinning = false, rot = 0;
  // Testing కోసం: website link చివర #reset-spin పెట్టి ఓపెన్ చేస్తే మళ్ళీ spin చేయవచ్చు
  if (location.hash === "#reset-spin") { try { localStorage.removeItem("sj_prize"); } catch (e) {} }
  function setupOffer() {
    const on = String(C.offer_enabled || "").toLowerCase() !== "no" && parseInt(C.offer_slots_left || "0", 10) > 0;
    prizes = window.parseList(C.offer_prizes).map(p => p.title).filter(Boolean);
    $("#giftBtn").classList.toggle("hidden", !on || prizes.length < 2);
    if (!on || prizes.length < 2) return;
    drawWheel();
    const won = store.get("sj_prize");
    if (won) showResult(won, false);
  }
  function drawWheel() {
    const n = prizes.length, seg = 360 / n, R = 150, cx = 150, cy = 150;
    const cols = ["#880E4F", "#EC407A", "#C2185B", "#F8BBD0", "#AD1457", "#FFD36B"];
    let svg = `<svg viewBox="0 0 300 300">`;
    prizes.forEach((p, i) => {
      const a0 = (i * seg - 90) * Math.PI / 180, a1 = ((i + 1) * seg - 90) * Math.PI / 180;
      const x0 = cx + R * Math.cos(a0), y0 = cy + R * Math.sin(a0), x1 = cx + R * Math.cos(a1), y1 = cy + R * Math.sin(a1);
      const col = cols[i % cols.length], light = col === "#F8BBD0" || col === "#FFD36B";
      const mid = i * seg + seg / 2;
      const safe = p.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
      const words = safe.split(" "), l1 = words.slice(0, Math.ceil(words.length / 2)).join(" "), l2 = words.slice(Math.ceil(words.length / 2)).join(" ");
      svg += `<path d="M${cx} ${cy} L${x0} ${y0} A${R} ${R} 0 ${seg > 180 ? 1 : 0} 1 ${x1} ${y1}Z" fill="${col}" stroke="#fff" stroke-width="2"/>`;
      svg += `<g transform="rotate(${mid} ${cx} ${cy})"><text x="${cx}" y="46" text-anchor="middle" font-family="Poppins,sans-serif" font-size="11" font-weight="700" fill="${light ? "#4A0E2E" : "#fff"}"><tspan x="${cx}" dy="0">${l1}</tspan><tspan x="${cx}" dy="13">${l2}</tspan></text></g>`;
    });
    svg += `</svg>`;
    $("#wheel").innerHTML = svg;
  }
  function openOffer() { $("#spinModal").classList.remove("hidden"); }
  function closeOffer() { $("#spinModal").classList.add("hidden"); }
  function showResult(prize, fresh) {
    const box = $("#spinResult"); box.innerHTML = "";
    if (!fresh) box.append(el("div", "spun-note", "ఈ phone నుండి మీరు ఇప్పటికే spin చేశారు (ఒక్కరికి ఒక్కసారి మాత్రమే)."));
    box.append(el("div", "win-text", (fresh ? "🎉 Congratulations! " : "🎁 మీ gift: ") + prize));
    const a = el("a", "btn btn-primary", "💬 WhatsApp లో Claim చేయండి");
    a.href = waUrl("Hi Shivaajyothi 🙏 నేను Spin & Win లో '" + prize + "' గెలిచాను. Claim చేయాలి.");
    if (waNumber()) { a.target = "_blank"; a.rel = "noopener"; }
    box.append(a);
    $("#spinBtn").disabled = true; $("#spinBtn").textContent = "✓";
  }
  function confetti() {
    const cols = ["#D81B60", "#FFD36B", "#EC407A", "#fff", "#880E4F"];
    for (let i = 0; i < 70; i++) {
      const c = el("span", "confetti"); c.style.left = Math.random() * 100 + "vw"; c.style.background = cols[i % 5];
      c.style.animationDelay = Math.random() * 0.8 + "s"; c.style.animationDuration = 2 + Math.random() * 1.5 + "s";
      document.body.append(c); setTimeout(() => c.remove(), 4500);
    }
  }
  $("#spinBtn").onclick = () => {
    if (spinning || store.get("sj_prize")) return;
    spinning = true;
    const n = prizes.length, seg = 360 / n, idx = Math.floor(Math.random() * n);
    const target = 360 - (idx * seg + seg / 2) + (Math.random() - 0.5) * seg * 0.6;
    rot += 360 * 6 + ((target - (rot % 360)) + 360) % 360;
    $("#wheel svg").style.transform = "rotate(" + rot + "deg)";
    setTimeout(async () => {
      spinning = false; store.set("sj_prize", prizes[idx]); showResult(prizes[idx], true); confetti();
      const sb = window.getSupabase();
      if (sb) { try { const { data } = await sb.rpc("claim_spin", { prize: prizes[idx] }); if (data != null) { C.offer_slots_left = String(data); document.querySelectorAll('[data-k="offer_slots_left"]').forEach(n => n.textContent = data); } } catch (e) {} }
    }, 5200);
  };
  $("#giftBtn").onclick = openOffer;
  $("#spinClose").onclick = closeOffer;
  $("#spinModal").onclick = e => { if (e.target.id === "spinModal") closeOffer(); };

  // ---------- Scroll reveal ----------
  let io;
  function observeReveal() {
    if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: 0.15 });
    document.querySelectorAll(".reveal:not(.show)").forEach(n => io.observe(n));
  }

  // ---------- Entry (house door) ----------
  function enterSite(fast) {
    const entry = $("#entry");
    if (entry.classList.contains("opening")) return;
    entry.classList.add("opening");
    setTimeout(() => entry.classList.add("zoom"), fast ? 0 : 900);
    setTimeout(() => { entry.classList.add("done"); document.body.classList.remove("locked"); document.body.classList.add("entered"); }, fast ? 300 : 1900);
    setTimeout(() => { if (!$("#giftBtn").classList.contains("hidden") && !store.get("sj_prize")) openOffer(); }, 7000);
    setTimeout(() => entry.remove(), fast ? 1200 : 3000);
  }
  $("#enterBtn").onclick = () => enterSite(false);
  $("#skipBtn").onclick = () => enterSite(true);


  // growth line (ups & downs, endless loop)
  (function () {
    const svg = $("#growthSvg"); if (!svg) return;
    const W = 1000, H = 100, n = 26, pts = [];
    let y = 60;
    for (let i = 0; i <= n; i++) { y = Math.max(15, Math.min(85, y + (Math.random() - 0.45) * 22)); pts.push(y); }
    pts[n] = pts[0];
    const seg = (off) => pts.map((v, i) => (off + i * W / n).toFixed(1) + "," + v.toFixed(1)).join(" ");
    const line = seg(0) + " " + seg(W);
    svg.setAttribute("viewBox", "0 0 " + (2 * W) + " " + H);
    svg.innerHTML = '<defs><linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EC407A"/><stop offset="1" stop-color="#EC407A" stop-opacity="0"/></linearGradient></defs>' +
      '<polygon class="ar" points="0,' + H + ' ' + line + ' ' + 2 * W + ',' + H + '"/><polyline class="ln" points="' + line + '"/>';
  })();

  // petals
  const pet = $("#petals");
  for (let i = 0; i < 14; i++) {
    const p = el("span", "petal");
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = 7 + Math.random() * 7 + "s";
    p.style.animationDelay = -Math.random() * 10 + "s";
    p.style.background = i % 2 ? "#E85A8C" : "#FFB38A";
    pet.append(p);
  }

  // ---------- Nav ----------
  addEventListener("scroll", () => $("#header").classList.toggle("scrolled", scrollY > 30));
  $("#menuBtn").onclick = () => $("#menu").classList.toggle("open");
  document.querySelectorAll("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));

  // ---------- Contact form → WhatsApp ----------
  async function saveLead(row) {
    const sb = window.getSupabase(); if (!sb) return false;
    try {
      let { error } = await sb.from("leads").insert(row);
      // Database లో email column ఇంకా లేకపోతే — email లేకుండా save చేస్తాం (lead పోకూడదు)
      if (error && /email/i.test(error.message || "") && /column/i.test(error.message || "")) {
        const { email, ...rest } = row; ({ error } = await sb.from("leads").insert(rest));
      }
      if (!error) return true;
      // అదే నంబర్ నుంచి 2 నిమిషాల్లో మళ్ళీ Send నొక్కితే — ముందు పంపింది ఇప్పటికే save అయింది
      return /wait a moment/i.test(error.message || "") ? "dup" : false;
    } catch (e) { return false; }
  }
  function closeThanks() { $("#thanksModal").classList.add("hidden"); }
  $("#thanksClose").onclick = closeThanks;
  $("#thanksOk").onclick = closeThanks;
  $("#thanksModal").onclick = e => { if (e.target.id === "thanksModal") closeThanks(); };

  let sending = false;
  $("#contactForm").onsubmit = async e => {
    e.preventDefault();
    if (sending) return;
    const v = id => $(id).value.trim();
    const row = { name: v("#fName"), email: v("#fEmail"), phone: v("#fPhone"), business: v("#fBiz"), service: v("#fService"), message: v("#fMsg"), source: "contact form" };
    const btn = $("#fSend"), label = btn.textContent;
    sending = true; btn.disabled = true; btn.textContent = "⏳ Send అవుతోంది…"; $("#formMsg").textContent = "";
    const ok = await saveLead(row);
    sending = false; btn.disabled = false; btn.textContent = label;
    const msg = "Hi Shivaajyothi 🙏\nName: " + row.name + "\nEmail: " + row.email + "\nBusiness: " + row.business +
      "\nPhone: " + row.phone + "\nService: " + row.service + "\nMessage: " + row.message;
    if (!ok) {
      if (waNumber()) { window.open(waUrl(msg), "_blank"); $("#formMsg").textContent = "WhatsApp లో message పంపండి — త్వరగా reply ఇస్తాను 🙏"; }
      else $("#formMsg").textContent = "❌ క్షమించండి, ఇప్పుడు send కాలేదు. కాసేపాగి మళ్ళీ try చేయండి, లేదా Instagram లో message చేయండి.";
      return;
    }
    // మీకు Email notification (Resend) — fail అయినా visitor కి ఏ problem ఉండదు
    if (ok === true) try { fetch("/api/notify-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(row), keepalive: true }).catch(() => {}); } catch (e) {}
    $("#thanksName").textContent = row.name ? ", " + row.name : "";
    const wa = $("#thanksWa");
    if (waNumber()) { wa.href = waUrl(msg); wa.classList.remove("hidden"); } else wa.classList.add("hidden");
    $("#thanksModal").classList.remove("hidden");
    confetti();
    $("#contactForm").reset();
  };

  render();
  window.loadContent().then(c => { C = c; render(); });
})();
