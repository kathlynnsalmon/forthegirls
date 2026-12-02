/* =====================================================================
   FOR THE GIRLS · site settings
   Everything you'll edit lives in this file. Anything in [brackets] is
   a placeholder: swap it for the real thing when you have it.
   ===================================================================== */
const SITE = {
  name: "for the girls",
  author: "Katie Salmon",
  tagline: "believing the best is ahead.",
  mission: "For the Girls is a ministry for women who want to know Jesus, not just for what He can do, but for who He is. Through Bible studies, read-along guides and resources for women and their families, we seek His face together and believe we will see His goodness in the land of the living.",
  kitFormId: "10276286",         // Kit form: Good News of Great Joy
  email: "",                     // [YOUR EMAIL] for speaking requests + footer
  instagram: "",                 // [INSTAGRAM LINK]
};

/* PAGES: true = live, false = built but hidden ("coming soon").
   Preview a hidden page by adding ?preview to its address, e.g. speaking.html?preview */
const PAGES = {
  about: false,
  guides: false,
  studies: false,
  speaking: false,
  books: false,
  give: false,
};
const ONE_PAGE = true;   // launch page: no links to other pages yet

/* THE "FOR THE ___" FAMILY. Add a new line by copying one entry.
   key: short id used by resources below · page: where its card links */
const LINES = [
  { key: "season", name: "For the Season", text: "Seasonal guides to read through Scripture together, free for everyone.", color: "#13281c", ink: "#f3ead2", accent: "#e2b65c", page: "guides.html" },
  { key: "word",   name: "For the Word",   text: "In-depth Bible studies for when you're ready to go deeper.",          color: "#fbe3dc", ink: "#8f3f2c", accent: "#cf6f57", page: "studies.html" },
  { key: "littles",name: "For the Littles",text: "Kids' and family versions, so the whole house reads the same story.", color: "#e3edf4", ink: "#2c4a5e", accent: "#3a5a70", page: "guides.html?f=littles" },
];

/* EVERY RESOURCE. line: which "For the ___" it belongs to.
   price: "free" or "$24" · status: "available" | "coming soon"
   page: a page on this site · buy: checkout link (Kit Commerce, Gumroad or Payhip) */
const RESOURCES = [
  { line: "season", alsoLine: "littles", title: "Good News of Great Joy", text: "24 days in the Gospel of Luke, one chapter a day through December. With a For the Littles kids version.", price: "free", status: "available", page: "good-news-of-great-joy.html", covers: ["assets/gnogj-cover.jpg", "assets/gnogj-kids-cover.jpg"] },
  { line: "season", title: "[NEXT SEASONAL GUIDE]", text: "The next For the Season guide is on its way.", price: "free", status: "coming soon" },
  { line: "littles", title: "[NEXT KIDS RESOURCE]", text: "More for your littles, coming soon.", price: "free", status: "coming soon" },
  { line: "word", title: "[BIBLE STUDY TITLE]", text: "[A one-line description of the study, how many weeks, and who it's for.]", price: "[$PRICE]", status: "available", buy: "[CHECKOUT LINK]" },
  { line: "word", title: "[BIBLE STUDY TITLE]", text: "[A one-line description of the study.]", price: "[$PRICE]", status: "coming soon", buy: "[CHECKOUT LINK]" },
];

/* GOOD NEWS OF GREAT JOY weekly downloads. Each Monday: add that week's PDFs
   to /downloads and switch ready to true. */
const DOWNLOADS = [
  { week: 1, chapters: "Luke 1–7",   dates: "Dec 1–7",   release: "Mon, Dec 7",  ready: true,  guide: "downloads/Good-News-of-Great-Joy_Week-1.pdf", kids: "downloads/Good-News-of-Great-Joy_Kids_Week-1.pdf" },
  { week: 2, chapters: "Luke 8–14",  dates: "Dec 8–14",  release: "Mon, Dec 7",  ready: false, guide: "downloads/Good-News-of-Great-Joy_Week-2.pdf", kids: "downloads/Good-News-of-Great-Joy_Kids_Week-2.pdf" },
  { week: 3, chapters: "Luke 15–21", dates: "Dec 15–21", release: "Mon, Dec 14", ready: false, guide: "downloads/Good-News-of-Great-Joy_Week-3.pdf", kids: "downloads/Good-News-of-Great-Joy_Kids_Week-3.pdf" },
  { week: 4, chapters: "Luke 22–24", dates: "Dec 22–25", release: "Mon, Dec 21", ready: false, guide: "downloads/Good-News-of-Great-Joy_Week-4.pdf", kids: "downloads/Good-News-of-Great-Joy_Kids_Week-4.pdf" },
];

/* SPEAKING */
const TOPICS = [
  { title: "[TOPIC TITLE]", text: "[One or two sentences on what this talk is about.]" },
  { title: "[TOPIC TITLE]", text: "[One or two sentences on what this talk is about.]" },
  { title: "[TOPIC TITLE]", text: "[One or two sentences on what this talk is about.]" },
];
const EVENTS = [
  // { date: "2027-03-14", title: "[EVENT NAME]", place: "[CITY, STATE]", link: "[EVENT LINK]" },
];

/* GIVE */
const GIVE = {
  amounts: [ { label: "$25", link: "[DONATION LINK $25]" }, { label: "$50", link: "[DONATION LINK $50]" }, { label: "$100", link: "[DONATION LINK $100]" } ],
  anyAmount: "[DONATION LINK · ANY AMOUNT]",
  monthly: "[DONATION LINK · MONTHLY]",
  note: "",
};
const NONPROFIT = { name: "[NONPROFIT NAME]", url: "[NONPROFIT LINK]", blurb: "[One or two sentences about the nonprofit and what it does.]" };

/* ===================================================================== */
const COLORS = ["#cf6f57", "#e0a95a", "#7f9fb5", "#8fb394", "#3c6a42", "#3a5a70", "#ef9d9a"];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const page = document.body.dataset.page;
const isPH = v => !v || /^\[.*\]$/.test(String(v).trim());          // empty or [placeholder]
const previewing = new URLSearchParams(location.search).has("preview");
const live = k => k === "home" || k === "luke" || PAGES[k] !== false;
const lineOf = k => LINES.find(l => l.key === k) || {};

/* ---------- text slots ---------- */
$$("[data-name]").forEach(el => el.textContent = SITE.name);
$$("[data-tagline]").forEach(el => el.textContent = SITE.tagline);
$$("[data-mission]").forEach(el => el.textContent = SITE.mission);
$$("[data-author]").forEach(el => el.textContent = SITE.author);
document.title = document.title.replace("{name}", "For the Girls");

/* ---------- header ---------- */
const ALL_NAV = [["home", "index.html", "home"], ["about", "about.html", "about"], ["guides", "guides.html", "guides"], ["studies", "studies.html", "bible studies"], ["speaking", "speaking.html", "speaking"], ["books", "books.html", "books"], ["give", "give.html", "give"]];
const NAV = ALL_NAV.filter(([k]) => live(k));
document.body.insertAdjacentHTML("afterbegin", `
<div class="top"><div class="bar">
  <a class="logo glass" href="index.html"><span class="rainbow tilt" data-seed="2">${SITE.name.toLowerCase()}</span></a>
  <nav class="menu glass">${NAV.filter(([k]) => k !== "home").map(([k, href, label]) => `<a class="${page === k ? "on" : ""}" href="${href}">${label}</a>`).join("")}<a class="pill" href="#signup">sign up</a></nav>
  <button class="burger glass" aria-label="Open menu"><span></span></button>
</div></div>
<a class="float-cta" id="floatCta" href="#signup">join the girls →</a>
<div class="sheet" id="sheet"><button class="x" aria-label="Close menu">✕</button>${NAV.map(([, href, label], i) => `<a href="${href}" style="color:${COLORS[i % 7]}">${label}</a>`).join("")}<a href="#signup" style="color:${COLORS[5]}">sign up</a></div>`);
$(".burger").onclick = () => $("#sheet").classList.add("open");
$(".sheet .x").onclick = () => $("#sheet").classList.remove("open");
$$(".sheet a").forEach(a => a.addEventListener("click", () => $("#sheet").classList.remove("open")));

/* ---------- page switches ---------- */
$$("[data-needs]").forEach(el => { if (!live(el.dataset.needs)) el.remove(); });
if (page && PAGES[page] === false) {
  if (previewing) document.body.insertAdjacentHTML("afterbegin", `<div style="position:fixed;bottom:16px;left:16px;z-index:70;background:#2f4352;color:#fff;font:600 13px Inter,sans-serif;padding:10px 14px;border-radius:12px">preview · this page is hidden (not live yet)</div>`);
  else {
    $$("body > header, body > section").forEach(el => el.remove());
    $("footer").insertAdjacentHTML("beforebegin", `<header class="hero" style="min-height:72vh;display:flex;align-items:center"><div class="confetti" data-confetti="14" data-seed="4"></div><div class="wrap"><div class="mono c-terra">coming soon</div><h1 class="mega rainbow pop" data-seed="2">COMING SOON!</h1><p class="lede">This page isn't quite ready yet. Sign up and you'll be the first to know.</p><div class="btns"><a class="cta" href="guides.html">see the free guides</a><a class="cta ghost" href="index.html">home →</a></div></div></header><section class="signup" id="signup" data-signup="general"></section>`);
  }
}

/* ---------- footer ---------- */
const foot = $("footer");
if (foot) {
  const connect = [
    !isPH(SITE.email) ? `<a href="mailto:${SITE.email}">${SITE.email}</a>` : "",
    !isPH(SITE.instagram) ? `<a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>` : "",
    live("speaking") ? `<a href="speaking.html#book">book Katie to speak</a>` : "",
    live("give") ? `<a href="give.html">give</a>` : "",
    live("give") && !isPH(NONPROFIT.url) ? `<a href="${NONPROFIT.url}" target="_blank" rel="noopener">${NONPROFIT.name} ↗</a>` : "",
  ].join("");
  foot.innerHTML = `<div class="wrap">
  <div class="fgrid" style="grid-template-columns:1.6fr 1fr">
    <div><div class="fbig rainbow" data-seed="2">${SITE.name}</div></div>
    <div class="fcol"><h4>the guide</h4><a href="#download">download this week</a><a href="#signup">get every week</a>${connect}</div>
  </div>
  <div class="fbot"><span>For the Girls · ${SITE.author} · © ${new Date().getFullYear()}</span><span class="esv">Scripture quotations are from the ESV® Bible (The Holy Bible, English Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers. Used by permission. All rights reserved.</span></div>
</div>`;
}

/* ---------- signup: <section data-signup="general|luke"> ---------- */
$$("[data-signup]").forEach((box, n) => {
  const luke = box.dataset.signup === "luke";
  const opts = luke
    ? [["wants_guide", "the guide", true], ["wants_kids", "for the littles", false]]
    : [["wants_season", "For the Season", true], ["wants_word", "For the Word", true], ["wants_littles", "For the Littles", false], ...(live("speaking") ? [["wants_events", "Speaking & events", false]] : [])];
  box.innerHTML = `<div class="wrap"><div class="su-card rv">
    <div class="confetti" data-confetti="8" data-side="right" data-seed="${21 + n}"></div>
    <div style="position:relative;z-index:1">
      <div class="mono">${box.dataset.eyebrow || "sign up · it's free"}</div>
      <h2>${box.dataset.title || "join the girls!"}</h2>
      <p class="lead">${box.dataset.lead || "Be the first to hear about every new guide, Bible study, book and event. Straight to your inbox, no spam, ever."}</p>
    </div>
    <div>
      <form class="su-form" method="post" target="kit_frame_${n}" novalidate data-opts="${opts.map(o => o[0]).join(",")}">
        <div class="row2">
          <div><label class="fl" for="fn${n}">first name</label><input type="text" id="fn${n}" name="first_name" placeholder="Your first name" autocomplete="given-name"></div>
          <div><label class="fl" for="em${n}">email</label><input type="email" id="em${n}" name="email_address" placeholder="you@email.com" autocomplete="email"></div>
        </div>
        <div><label class="fl" for="ph${n}">phone · optional</label><input type="tel" id="ph${n}" name="fields[phone]" placeholder="(555) 555-5555" autocomplete="tel"></div>
        <div class="fl" style="margin:4px 0 -4px">I'd love to hear about</div>
        <div class="checks" style="--n:${Math.min(opts.length, 2)}">${opts.map(([k, label, on]) => `<label class="check"><input type="checkbox" name="fields[${k}]" value="yes"${on ? " checked" : ""}>${label}</label>`).join("")}</div>
        <div class="su-err"></div>
        <button class="cta" type="submit">${box.dataset.button || "count me in!"}</button>
        <p class="fine">Unsubscribe anytime.</p>
      </form>
      <iframe name="kit_frame_${n}" title="signup" style="display:none"></iframe>
      <div class="su-msg" role="status"><h3>you're in! 💛</h3><p>Check your inbox. If you don't see anything, peek in promotions or spam.</p></div>
    </div></div></div>`;
});
$$(".su-form").forEach(form => form.addEventListener("submit", e => {
  const err = $(".su-err", form); err.style.display = "none";
  const name = form.first_name.value.trim(), email = form.email_address.value.trim();
  const fail = m => { e.preventDefault(); err.textContent = m; err.style.display = "block"; };
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please add your first name and a valid email.");
  if (isPH(SITE.kitFormId)) return fail("Signups aren't connected yet. Check back soon!");
  form.action = `https://app.kit.com/forms/${SITE.kitFormId}/subscriptions`;
  form.dataset.opts.split(",").forEach(k => {
    const box = form.querySelector(`[name="fields[${k}]"][type=checkbox]`);
    let h = form.querySelector(`input[type=hidden][name="fields[${k}]"]`);
    if (!box.checked) { if (!h) { h = Object.assign(document.createElement("input"), { type: "hidden", name: `fields[${k}]` }); form.appendChild(h); } h.value = "no"; }
    else if (h) h.remove();
  });
  setTimeout(() => { form.style.display = "none"; form.parentElement.querySelector(".su-msg").style.display = "block"; }, 600);
}));

/* ---------- "For the ___" cards ---------- */
$$("[data-lines]").forEach(box => {
  box.innerHTML = LINES.map(l => `<a class="line rv" href="${l.page}" style="background:${l.color};color:${l.ink}">
      <div><div class="ft">for the</div><h3 style="color:${l.accent === l.color ? l.ink : l.accent}">${l.name.replace(/^For the /, "")}</h3><p>${l.text}</p></div>
      <span class="go">explore →</span></a>`).join("") + (box.dataset.lines === "more" ? `<div class="line new rv"><div><div class="ft">for the</div><h3>___</h3><p>More "For the" lines are on the way.</p></div></div>` : "");
});

/* ---------- resource cards ---------- */
function card(r) {
  const l = lineOf(r.line), l2 = r.alsoLine ? lineOf(r.alsoLine) : null;
  const art = r.covers ? r.covers.map(c => `<img src="${c}" alt="">`).join("") : `<div class="ph" style="color:${l.ink === "#f3ead2" ? "#e2b65c" : l.accent}">${l.name}<br>${r.status === "available" ? "" : "coming soon"}</div>`;
  const free = r.price === "free";
  let btn;
  if (r.status !== "available") btn = `<span class="btn-s off">coming soon</span>`;
  else if (r.page) btn = `<a class="btn-s dark" href="${r.page}">${free ? "get it free" : "see it"}</a>`;
  else if (r.buy && !isPH(r.buy)) btn = `<a class="btn-s" href="${r.buy}" target="_blank" rel="noopener">buy now</a>`;
  else btn = `<span><span class="btn-s off">buy now</span>${r.buy ? `<span class="ph-note">${r.buy}</span>` : ""}</span>`;
  const types = [r.line, r.alsoLine, free ? "free" : "paid"].filter(Boolean).join(" ");
  return `<article class="prod rv" data-type="${types}">
    <div class="art" style="background:${l.color}">${art}<span class="badge">${l.name}${l2 ? " · " + l2.name : ""}</span></div>
    <div class="body"><h3>${r.title}</h3><p>${r.text}</p><div class="meta"><span class="price" style="color:${free ? "var(--green)" : "var(--terra)"}">${r.price || ""}</span>${btn}</div></div>
  </article>`;
}
$$("[data-resources]").forEach(grid => {
  const want = (grid.dataset.resources || "").split(",").filter(Boolean);       // e.g. "season,littles" or "word"
  const limit = +grid.dataset.limit || 99;
  const list = RESOURCES.filter(r => !want.length || want.includes(r.line) || want.includes(r.alsoLine));
  grid.innerHTML = list.slice(0, limit).map(card).join("");
});
$$(".chips").forEach(bar => bar.addEventListener("click", e => {
  const chip = e.target.closest(".chip"); if (!chip) return;
  $$(".chip", bar).forEach(c => c.classList.toggle("on", c === chip));
  const f = chip.dataset.f;
  $$(".prod").forEach(p => p.style.display = f === "all" || p.dataset.type.split(" ").includes(f) ? "" : "none");
}));

/* ---------- downloads ---------- */
const WC = ["#cf6f57", "#3a5a70", "#8fb394", "#e0a95a"];
$$("[data-downloads]").forEach(box => box.innerHTML = DOWNLOADS.map((d, i) => `
  <div class="dl rv ${d.ready ? "ready" : "locked"}">
    <div class="dl-top"><span class="tag">${d.ready ? "out now" : d.release.replace("Mon, ", "")}</span><div class="n rainbow cut" data-seed="${i * 2}">${d.week}</div></div>
    <div><div class="t">${d.chapters}</div><div class="d">${d.dates}</div></div>
    <div class="dl-btns">${d.ready
      ? `<a class="btn-s dark" href="${d.guide}" download>↓ the guide</a><a class="btn-s" href="${d.kids}" download>↓ for the littles</a>`
      : `<span class="btn-s off">Coming ${d.release}</span>`}</div>
  </div>`).join(""));

/* ---------- speaking ---------- */
const today = new Date().toISOString().slice(0, 10);
const upcoming = EVENTS.filter(ev => ev.date >= today).sort((a, b) => a.date.localeCompare(b.date));
$$("[data-events]").forEach(box => {
  box.innerHTML = upcoming.length ? upcoming.map(ev => {
    const d = new Date(ev.date + "T12:00:00");
    return `<div class="event rv"><div class="date">${d.getDate()}<small>${d.toLocaleString("en-US", { month: "short" }).toUpperCase()} ${d.getFullYear()}</small></div>
      <div><h3>${ev.title}</h3><p>${ev.place || ""}</p></div>
      ${ev.link && !isPH(ev.link) ? `<a class="btn-s" href="${ev.link}" target="_blank" rel="noopener">details</a>` : ""}</div>`;
  }).join("") : `<div class="empty rv">[EVENT DATES] New dates coming soon. Sign up and I'll let you know where I'll be next.</div>`;
});
$$("[data-topics]").forEach(box => box.innerHTML = TOPICS.map((t, i) => `<div class="topic rv"><div class="n">0${i + 1}</div><h3 style="color:${COLORS[[0, 4, 5][i % 3]]}">${t.title}</h3><p>${t.text}</p></div>`).join(""));
$$("#bookForm").forEach(form => form.addEventListener("submit", e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form)), err = $(".su-err", form);
  if (!f.name || !f.email) { err.textContent = "Please add your name and email."; err.style.display = "block"; return; }
  if (isPH(SITE.email)) { err.textContent = "Booking requests aren't connected yet. Check back soon!"; err.style.display = "block"; return; }
  const body = `Name: ${f.name}\nEmail: ${f.email}\nChurch / organization: ${f.org || ""}\nEvent: ${f.event || ""}\nDate: ${f.date || ""}\nLocation: ${f.location || ""}\nExpected attendance: ${f.size || ""}\n\n${f.message || ""}`;
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Speaking request: " + (f.event || f.org || f.name))}&body=${encodeURIComponent(body)}`;
}));

/* ---------- give ---------- */
$$("[data-give]").forEach(box => {
  const items = [...GIVE.amounts.map(a => [a.label, a.link, false]), ["any amount →", GIVE.anyAmount, true], ["give monthly →", GIVE.monthly, true]];
  box.innerHTML = items.map(([label, link, other]) => isPH(link)
    ? `<span class="amt${other ? " other" : ""}" title="${link}" style="opacity:.55;cursor:default">${label}</span>`
    : `<a class="amt${other ? " other" : ""}" href="${link}" target="_blank" rel="noopener">${label}</a>`).join("");
  if (items.some(([, l]) => isPH(l))) box.insertAdjacentHTML("afterend", `<p class="note" style="font-family:Mono;color:#a76f22">[DONATION LINKS] buttons turn on when you add the links in site.js</p>`);
});
$$("[data-give-note]").forEach(el => { if (GIVE.note) el.textContent = GIVE.note; else el.remove(); });
$$("[data-nonprofit]").forEach(box => {
  const ph = isPH(NONPROFIT.url);
  box.innerHTML = `<div class="wrap"><div class="np rv"><div><div class="mono">our nonprofit</div><h2>${NONPROFIT.name}</h2><p>${NONPROFIT.blurb}</p></div>${ph ? `<span class="cta" style="opacity:.6">${NONPROFIT.url}</span>` : `<a class="cta" href="${NONPROFIT.url}" target="_blank" rel="noopener">visit ↗</a>`}</div></div>`;
});

/* ---------- rainbow letters ----------
   .rainbow       = multicolor letters
   .rainbow.cut   = patterned cut-paper letters (For the Season titles + big accents)
   .rainbow.tilt  = playful tilted letters (logo + For the Littles) */
const PAT = ["radial-gradient(circle,#e0a95a 22%,transparent 24%) 0 0/9px 9px, #ef9d9a", "repeating-linear-gradient(45deg,#3c6a42 0 5px,#8fb394 5px 10px)",
  "repeating-linear-gradient(90deg,#3a5a70 0 4px,#7f9fb5 4px 9px)", "radial-gradient(circle,#3c6a42 26%,transparent 28%) 0 0/10px 10px, #a9b7ef",
  "repeating-linear-gradient(-45deg,#cf6f57 0 6px,#ef9d9a 6px 12px)", "linear-gradient(#e0a95a,#e0a95a)",
  "radial-gradient(circle,#cf6f57 20%,transparent 22%) 0 0/8px 8px, #e0a95a"];
function rainbow(el, seed = 1, animate = false) {
  let i = 0;
  const walk = node => {
    if (node.nodeType === 3) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(word => {
        if (!word.trim()) { if (word) frag.appendChild(document.createTextNode(" ")); return; }
        const w = document.createElement("span"); w.className = "word"; w.style.cssText = "display:inline-block;white-space:nowrap";
        [...word].forEach(ch => {
          const s = document.createElement("span"); s.className = /[!?.,]/.test(ch) ? "ch punct" : "ch"; s.textContent = ch;
          if (el.classList.contains("cut")) { s.style.background = PAT[(i + seed) % PAT.length]; s.style.webkitBackgroundClip = "text"; s.style.backgroundClip = "text"; s.style.color = "transparent"; }
          else s.style.color = COLORS[(i * 3 + seed) % COLORS.length];
          s.style.setProperty("--r", el.classList.contains("tilt") ? (((i * 37 + seed * 11) % 9) - 4) + "deg" : "0deg");
          if (animate) s.style.setProperty("--d", (0.15 + i * 0.045) + "s"); else s.style.transform = "rotate(var(--r))";
          w.appendChild(s); i++;
        });
        frag.appendChild(w);
      });
      node.replaceWith(frag);
    } else if (node.nodeType === 1) [...node.childNodes].forEach(walk);
  };
  walk(el);
}
$$(".rainbow").forEach(el => rainbow(el, +(el.dataset.seed || 1), el.classList.contains("pop")));

/* ---------- confetti ---------- */
function rnd(seed) { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; }
$$("[data-confetti]").forEach(box => {
  const r = rnd(+box.dataset.seed || 7), n = +box.dataset.confetti;
  for (let k = 0; k < n; k++) {
    const el = document.createElement("span"), kind = r(), c = COLORS[Math.floor(r() * COLORS.length)];
    el.className = "cf";
    el.style.left = (box.dataset.side === "right" ? 88 + r() * 9 : r() < .5 ? r() * 13 : 86 + r() * 11) + "%"; el.style.top = (r() * 92) + "%";
    el.dataset.speed = (r() * .25 + .05) * (r() > .5 ? 1 : -1);
    if (kind < .45) { const s = 8 + r() * 14; Object.assign(el.style, { width: s + "px", height: s + "px", borderRadius: "50%", background: c }); }
    else if (kind < .8) Object.assign(el.style, { width: (18 + r() * 16) + "px", height: "8px", borderRadius: "6px", background: c, rotate: (r() * 180) + "deg" });
    else el.innerHTML = `<svg width="20" height="20" viewBox="0 0 40 40"><path d="M20 0L24 16L40 20L24 24L20 40L16 24L0 20L16 16Z" fill="${c}"/></svg>`;
    box.appendChild(el);
  }
});

/* ---------- string lights ---------- */
const LIGHTS = ["#f6e7c1", "#e2b65c", "#b8322a", "#f6e7c1", "#d9893a"];
$$("svg.lights").forEach((svg, s) => {
  const n = +(svg.dataset.n || 13), W = 1200, amp = 22;
  const y = x => 10 + amp * Math.abs(Math.sin(x / W * Math.PI * 2.5));
  let d = "M0 " + y(0); for (let x = 6; x <= W; x += 6) d += ` L${x} ${y(x).toFixed(1)}`;
  let out = `<path d="${d}" stroke="#8a7a45" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/>`;
  for (let i = 0; i < n; i++) { const x = 30 + i * (W - 60) / (n - 1), c = LIGHTS[(i * 3 + s) % 5]; out += `<ellipse cx="${x}" cy="${y(x) + 8}" rx="15" ry="12" fill="#ffe9b0" opacity=".12"/><ellipse cx="${x}" cy="${y(x) + 8}" rx="6" ry="5" fill="${c}"/>`; }
  svg.setAttribute("viewBox", "0 0 1200 70"); svg.setAttribute("preserveAspectRatio", "none"); svg.innerHTML = out;
});

/* ---------- reveal, parallax, floating button ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".rv").forEach(el => el.classList.add("in"));
$$(".redact").forEach(red => new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { setTimeout(() => red.classList.add("open"), 350); o.disconnect(); } }), { threshold: .8 }).observe(red));
const floatCta = $("#floatCta"), signup = $("#signup");
function onScroll() {
  const y = scrollY;
  floatCta.classList.toggle("show", y > innerHeight * .7 && (!signup || y < signup.offsetTop - innerHeight * .6));
  if (reduce) return;
  $$("[data-par]").forEach(el => el.style.translate = `0 ${y * -el.dataset.par}px`);
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
const fParam = new URLSearchParams(location.search).get("f");
if (fParam) { const c = $(`.chip[data-f="${fParam}"]`); if (c) c.click(); }
