(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const hl = s => esc(s).replace(/==(.+?)==/g, '<span class="hl">$1</span>');

  /* ---------- 내용 채우기 ---------- */
  const h = $("#handle");
  h.textContent = SITE.handle;
  h.href = SITE.handleLink;
  $("#bg").src = SITE.background;
  $("#ask").href = SITE.ask;

  /* ---------- MAIN 캐릭터: 1번 누르면 말풍선, 2번째에 이동 ---------- */
  const pair = $("#pair");
  if (SITE.pair && SITE.pair.img) {
    $("img", pair).src = SITE.pair.img;
    $(".bub", pair).textContent = SITE.pair.text || "";
    pair.href = SITE.pair.url || "#";
    pair.addEventListener("click", e => {
      if (!pair.classList.contains("talk")) { e.preventDefault(); pair.classList.add("talk"); }
    });
    document.addEventListener("click", e => { if (!pair.contains(e.target)) pair.classList.remove("talk"); });
  } else {
    pair.parentElement.remove();
  }

  /* ---------- 음악 (CD) ---------- */
  const cd = $("#cd"), audio = $("audio", cd), cdBtn = $(".case", cd), tm = $(".tm", cd);
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  if (SITE.music && SITE.music.file) {
    audio.src = SITE.music.file;
    if (SITE.music.cover) cdBtn.style.backgroundImage = `url("${SITE.music.cover}")`;
    cdBtn.addEventListener("click", () => {
      if (audio.paused) audio.play().catch(() => {}); else audio.pause();
    });
    audio.addEventListener("play", () => { cd.classList.add("on"); cd.classList.remove("paused"); cdBtn.setAttribute("aria-label", "음악 멈춤"); });
    audio.addEventListener("pause", () => { cd.classList.remove("on"); cd.classList.add("paused"); cdBtn.setAttribute("aria-label", "음악 재생"); });
    audio.addEventListener("ended", () => { audio.currentTime = 0; cd.classList.remove("paused"); });
    audio.addEventListener("timeupdate", () => { tm.textContent = fmt(audio.currentTime); });
    audio.addEventListener("error", () => cd.classList.remove("on"));
  } else {
    cd.classList.add("nofile");
  }

  $("#maintext").innerHTML = SITE.main
    .map(g => `<div class="g">${g.map(l => `<p>${hl(l)}</p>`).join("")}</div>`).join("");

  const photo = (el, src, pos) => {
    if (src) {
      el.style.backgroundImage = `url("${src}")`;
      if (pos) el.style.backgroundPosition = pos;
    }
    return el;
  };
  const strip = (tag, name, src, cls = "", pos) => {
    const el = document.createElement(tag);
    el.className = "ph " + cls;
    el.innerHTML = `<span class="nm">${esc(name)}</span>`;
    return photo(el, src, pos);
  };
  // 캐릭터 띠: 사진은 안쪽 레이어에 살짝 기울여서
  let tiltN = 0;
  const TILTS = [-6, 5, -3.5, 6.5, -5, 3];
  const XPOS = [74, 26, 82, 36, 64, 18];   // 띠마다 그림을 왼쪽·오른쪽으로 다르게
  const cstrip = (tag, name, src, cls = "") => {
    const el = document.createElement(tag);
    el.className = "ph cs " + cls;
    el.innerHTML = `<span class="img"></span><span class="nm">${esc(name)}</span>`;
    const im = el.firstChild;
    if (src) im.style.backgroundImage = `url("${src}")`;
    const x = XPOS[tiltN % XPOS.length];
    im.style.setProperty("--x", x + "%");
    if (x < 50) el.classList.add("flip");     // 그림이 왼쪽이면 이름은 오른쪽
    im.style.setProperty("--tilt", TILTS[tiltN++ % TILTS.length] + "deg");
    return el;
  };

  // PROMPT 첫 화면
  const personasEl = $("#personas");
  SITE.personas.forEach((p, i) => {
    const b = cstrip("button", p.name, p.strip || p.photo);
    b.addEventListener("click", () => openGroup(i));
    personasEl.appendChild(b);
  });

  $("#promptlabel").textContent = SITE.promptLabel || "";

  // BANNERS
  $("#bannerlabel").textContent = SITE.bannerLabel || "";
  const bannersEl = $("#banners");
  SITE.banners.forEach(bn => {
    const a = strip("a", bn.name, bn.img, "", bn.pos);
    a.href = bn.url; a.target = "_blank"; a.rel = "noopener";
    a.addEventListener("click", e => {
      if (matchMedia("(hover: hover)").matches) return;          // PC: 마우스 올리면 보이고 클릭하면 이동
      if (!a.classList.contains("show")) {                        // 모바일: 1번째 터치 = 보이기, 2번째 = 이동
        e.preventDefault();
        bannersEl.querySelectorAll(".show").forEach(x => x.classList.remove("show"));
        a.classList.add("show");
      }
    });
    bannersEl.appendChild(a);
  });
  document.addEventListener("click", e => {
    if (!e.target.closest("#banners")) bannersEl.querySelectorAll(".show").forEach(x => x.classList.remove("show"));
  });

  /* ---------- 복사 ---------- */
  async function copy(text, btn) {
    try { await navigator.clipboard.writeText(text); }
    catch {
      const t = document.createElement("textarea");
      t.value = text; t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
    }
    const old = btn.textContent;
    btn.textContent = "COPIED";
    setTimeout(() => (btn.textContent = old), 1200);
  }
  const copyBtn = (text, cls) => {
    const b = document.createElement("button");
    b.className = "pill " + cls;
    b.textContent = "COPY";
    b.addEventListener("click", e => { e.stopPropagation(); copy(text || "", b); });
    return b;
  };

  /* ---------- 안쪽 페이지 ---------- */
  const ovG = $("#ov-group"), ovD = $("#ov-detail");
  const open = ov => { ov.classList.add("open"); ov.setAttribute("aria-hidden", "false"); ov.scrollTop = 0; };
  const close = ov => { ov.classList.remove("open"); ov.setAttribute("aria-hidden", "true"); };

  function openGroup(i) {
    const p = SITE.personas[i];
    const gm = $(".gm", ovG), gc = $(".gc", ovG);
    gm.innerHTML = ""; gc.innerHTML = ""; tiltN = 0;
    const people = [{ ...p, lead: true }, ...p.characters];
    people.forEach(c => {
      // 모바일: 누르거나 COPY → 띠가 세로로 펼쳐짐, 펼쳐진 띠를 한 번 더 누르면 상세
      const m = cstrip("div", c.name, c.strip || c.photo);
      m.setAttribute("role", "button"); m.tabIndex = 0;
      const big = document.createElement("span");
      big.className = "big";
      if (c.photo) big.style.backgroundImage = `url("${c.photo}")`;
      m.prepend(big);
      const expand = () => { gm.querySelectorAll(".ph.wide").forEach(x => x !== m && x.classList.remove("wide")); m.classList.add("wide"); };
      m.addEventListener("click", () => { if (m.classList.contains("wide")) openDetail(c); else expand(); });
      const cb = copyBtn(c.prompt, "dif");
      cb.addEventListener("click", expand);
      m.appendChild(cb);
      gm.appendChild(m);
      // PC: 기둥
      const d = strip("div", c.name, c.photo, c.lead ? "lead" : "");
      d.setAttribute("role", "button"); d.tabIndex = 0;
      d.addEventListener("click", () => openDetail(c));
      d.appendChild(copyBtn(c.prompt, "dif"));
      gc.appendChild(d);
    });
    open(ovG);
    history.pushState({ ov: "g" }, "");
  }

  function openDetail(c) {
    $(".dname", ovD).textContent = c.name;
    const im = $(".dphoto img", ovD);
    if (c.photo) { im.src = c.photo; im.style.display = ""; } else { im.removeAttribute("src"); im.style.display = "none"; }
    $(".dphoto", ovD).classList.toggle("empty", !c.photo);
    const old = $(".dcopy", ovD), nb = old.cloneNode(true);
    nb.addEventListener("click", () => copy(c.prompt || "", nb));
    old.replaceWith(nb);
    const as = $(".dassets", ovD);
    if (!c.lead) { as.style.display = ""; as.href = c.charPage || "#"; } else as.style.display = "none";
    $(".dnote", ovD).innerHTML = (c.note || "").trim().split("\n").map(l => `<p>${hl(l) || "&nbsp;"}</p>`).join("");
    open(ovD);
    history.pushState({ ov: "d" }, "");
  }

  // 뒤로: 화면의 ← 버튼과 휴대폰 뒤로가기 둘 다
  document.querySelectorAll(".back").forEach(b => b.addEventListener("click", () => history.back()));
  window.addEventListener("popstate", () => {
    if (ovD.classList.contains("open")) close(ovD);
    else if (ovG.classList.contains("open")) close(ovG);
  });

  /* ---------- 좌우 페이지 + 점 ---------- */
  const pager = $("#pager");
  const pages = [...document.querySelectorAll(".page")];
  const dots = $("#dots");
  pages.forEach((pg, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", pg.dataset.label);
    b.addEventListener("click", () => go(i));
    dots.appendChild(b);
  });
  const cur = () => Math.round(pager.scrollLeft / pager.clientWidth);
  // 천천히 넘기기 (약 1초, 부드럽게 감속)
  let anim = 0;
  const go = i => {
    cancelAnimationFrame(anim);
    const from = pager.scrollLeft, to = i * pager.clientWidth, t0 = performance.now(), dur = 1000;
    if (Math.abs(to - from) < 2) return;
    pager.style.scrollSnapType = "none";
    const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      pager.scrollLeft = from + (to - from) * ease(k);
      if (k < 1) anim = requestAnimationFrame(step);
      else pager.style.scrollSnapType = "";
    };
    anim = requestAnimationFrame(step);
  };
  const markDots = () => [...dots.children].forEach((d, i) => d.classList.toggle("on", i === cur()));
  markDots();

  // PC: 마우스 휠 세로 → 페이지 안 스크롤이 끝났을 때만 옆 페이지로 넘기지 않음(기본 동작 유지), 방향키로 넘김
  window.addEventListener("keydown", e => {
    if (ovG.classList.contains("open") || ovD.classList.contains("open")) {
      if (e.key === "Escape") history.back();
      return;
    }
    if (e.key === "ArrowRight") go(Math.min(pages.length - 1, cur() + 1));
    if (e.key === "ArrowLeft") go(Math.max(0, cur() - 1));
  });

  // PC: 마우스 휠로 페이지 넘기기 (페이지 안에 더 내릴 내용이 있으면 먼저 그걸 스크롤)
  let wheelLock = 0;
  pager.addEventListener("wheel", e => {
    if (!matchMedia("(hover: hover) and (min-width: 900px)").matches) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;          // 트랙패드 가로 스와이프는 그대로
    const pg = pages[cur()], dy = e.deltaY;
    const atEnd = pg.scrollTop + pg.clientHeight >= pg.scrollHeight - 2;
    const atTop = pg.scrollTop <= 0;
    if ((dy > 0 && atEnd) || (dy < 0 && atTop)) {
      e.preventDefault();
      if (Date.now() < wheelLock || Math.abs(dy) < 4) return;
      const next = Math.max(0, Math.min(pages.length - 1, cur() + (dy > 0 ? 1 : -1)));
      if (next !== cur()) { go(next); wheelLock = Date.now() + 1150; }
    }
  }, { passive: false });

  /* ---------- 배경 캐릭터 젤리 흔들림 ---------- */
  const bg = $("#bg"), jd = $("#jd"), jt = $("#jt");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const light = !matchMedia("(hover: hover) and (min-width: 900px)").matches;   // 휴대폰: 무거운 SVG 필터 끄고 모양만 흔들기
  let energy = 0, t = 0, raf = 0;

  function kick(a) {
    if (still) return;
    energy = Math.min(1.3, energy + a);
    if (!raf) raf = requestAnimationFrame(loop);
  }
  function loop() {
    t += 1 / 60;
    energy *= 0.972;
    const w = Math.sin(t * 10) * energy;            // 출렁임
    const sx = 1 + 0.07 * w, sy = 1 - 0.07 * w;    // 눌렸다 늘어나기
    const sk = Math.sin(t * 6.5) * energy * 2.2;     // 흐물
    bg.style.transform = `scale(${sx},${sy}) skewX(${sk}deg)`;
    if (!light) {
      jd.setAttribute("scale", (26 * energy).toFixed(2));
      jt.setAttribute("baseFrequency", `${(0.007 + 0.002 * Math.sin(t * 2.3)).toFixed(4)} ${(0.013 + 0.003 * Math.cos(t * 1.7)).toFixed(4)}`);
      bg.style.filter = "url(#jelly)";
    }
    if (energy < 0.01) {
      energy = 0; raf = 0;
      bg.style.transform = ""; bg.style.filter = "";
      jd.setAttribute("scale", "0");
      return;
    }
    raf = requestAnimationFrame(loop);
  }

  // 옆으로 넘길 때
  let lastX = pager.scrollLeft;
  pager.addEventListener("scroll", () => {
    const dx = Math.abs(pager.scrollLeft - lastX); lastX = pager.scrollLeft;
    kick(Math.min(0.12, dx / 900));
    markDots();
  }, { passive: true });

  // 페이지 안에서 위아래로 스크롤할 때
  pages.forEach(pg => {
    let lastY = pg.scrollTop;
    pg.addEventListener("scroll", () => {
      const dy = Math.abs(pg.scrollTop - lastY); lastY = pg.scrollTop;
      kick(Math.min(0.1, dy / 700));
    }, { passive: true });
  });

  // 누르거나 클릭할 때
  window.addEventListener("pointerdown", () => kick(0.55), { passive: true });
  window.addEventListener("wheel", e => kick(Math.min(0.1, Math.abs(e.deltaY) / 1200)), { passive: true });
})();
