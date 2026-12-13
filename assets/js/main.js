/* ============================================================
   VANIA DOMINGUEZ — SHARED JS
   cursor · particles · reveal · nav mobile · form
   ============================================================ */

(function () {
  "use strict";

  /* ── Cursor ──────────────────────────────────────────────── */
  const cursorRing = document.querySelector(".cursor");
  const cursorDot  = document.querySelector(".cursor-dot");
  let mx = -100, my = -100, rx = -100, ry = -100;

  document.addEventListener("mousemove", e => {
    mx = e.clientX; my = e.clientY;
    if (cursorDot) {
      cursorDot.style.transform = `translate(${mx - 3.5}px, ${my - 3.5}px)`;
    }
  });

  function animateCursor() {
    rx += (mx - rx) * .14;
    ry += (my - ry) * .14;
    if (cursorRing) cursorRing.style.transform = `translate(${rx - 17}px, ${ry - 17}px)`;
    requestAnimationFrame(animateCursor);
  }
  if (cursorRing || cursorDot) animateCursor();

  document.querySelectorAll("a, button, [role='button'], summary, label[for], .btn").forEach(el => {
    el.addEventListener("mouseenter", () => { if (cursorRing) { cursorRing.style.width = "46px"; cursorRing.style.height = "46px"; cursorRing.style.borderColor = "rgba(76,201,240,.6)" } });
    el.addEventListener("mouseleave", () => { if (cursorRing) { cursorRing.style.width = "34px"; cursorRing.style.height = "34px"; cursorRing.style.borderColor = "rgba(192,132,252,.45)" } });
  });

  /* ── Mobile nav ──────────────────────────────────────────── */
  const toggle   = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", e => {
      if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Active nav link */
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    const href = a.getAttribute("href");
    if (href && href !== "#" && path.includes(href.replace(".html",""))) a.classList.add("active");
  });

  /* ── Reveal on scroll ────────────────────────────────────── */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target) } });
    }, { threshold: 0.1 });
    revealEls.forEach(el => io.observe(el));
  }

  /* ── Particles canvas ────────────────────────────────────── */
  const canvas = document.getElementById("particles");
  if (canvas) {
    const ctx    = canvas.getContext("2d", { alpha: true });
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let parts = [], raf = null;

    const tones = ["139,92,246","192,132,252","217,70,239","243,232,255","96,74,138"];

    function resize() {
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width  = Math.floor(innerWidth  * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width  = innerWidth  + "px";
      canvas.style.height = innerHeight + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spawn();
    }

    function spawn() {
      const n = Math.min(100, Math.floor(innerWidth / 14));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.6 + .4,
        vx: (Math.random() - .5) * .3,
        vy: (Math.random() - .5) * .3,
        a: Math.random() * .6 + .15,
        c: tones[Math.floor(Math.random() * tones.length)]
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > innerWidth)  p.vx *= -1;
        if (p.y < 0 || p.y > innerHeight)  p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.c},${p.a})`;
        ctx.shadowColor = `rgba(${p.c},.8)`; ctx.shadowBlur = 10;
        ctx.fill(); ctx.shadowBlur = 0;
        for (let j = i + 1; j < parts.length; j++) {
          const q = parts[j], dx = p.x - q.x, dy = p.y - q.y;
          const d = Math.sqrt(dx*dx + dy*dy);
          if (d < 110) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(139,92,246,${.11*(1-d/110)})`;
            ctx.lineWidth = .8; ctx.stroke();
          }
        }
      });
      raf = requestAnimationFrame(draw);
    }

    let rt;
    window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150) });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
      else if (!document.hidden && !reduce && !raf) draw();
    });
    resize();
    if (!reduce) draw();
  }

  /* ── Contact form validation ─────────────────────────────── */
  const form = document.getElementById("contact-form");
  if (form) {
    const showErr = (el, msg) => {
      el.classList.add("field-error");
      let err = el.parentElement.querySelector(".err-msg");
      if (!err) { err = document.createElement("span"); err.className = "err-msg"; el.parentElement.appendChild(err) }
      err.textContent = msg;
    };
    const clearErr = el => {
      el.classList.remove("field-error");
      const e = el.parentElement.querySelector(".err-msg");
      if (e) e.remove();
    };

    form.addEventListener("submit", e => {
      e.preventDefault();
      let ok = true;
      const name    = form.querySelector("[name='name']");
      const email   = form.querySelector("[name='email']");
      const message = form.querySelector("[name='message']");
      const rgpd    = form.querySelector("[name='rgpd']");

      [name, email, message].forEach(clearErr);

      if (!name.value.trim())   { showErr(name,    "Veuillez indiquer votre nom."); ok = false }
      if (!email.value.trim())  { showErr(email,   "Veuillez indiquer votre email."); ok = false }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { showErr(email, "Email invalide."); ok = false }
      if (!message.value.trim()) { showErr(message, "Le message ne peut pas être vide."); ok = false }
      if (rgpd && !rgpd.checked) { showErr(rgpd, "Vous devez accepter la politique de confidentialité."); ok = false }

      if (ok) {
        const btn = form.querySelector("button[type='submit']");
        btn.textContent = "Message envoyé ✓";
        btn.disabled = true;
        form.reset();
        setTimeout(() => { btn.textContent = "Envoyer"; btn.disabled = false }, 4000);
      }
    });

    /* Clear error on input */
    form.querySelectorAll("input, textarea").forEach(el => {
      el.addEventListener("input", () => clearErr(el));
    });
  }

  /* ── Image modal (profile photo) ─────────────────────────── */
  const profilePhoto = document.getElementById("profilePhoto");
  const imgModal     = document.getElementById("imageModal");
  const zoomedImg    = document.getElementById("zoomedImage");
  const closeImg     = document.querySelector(".close-modal");

  if (profilePhoto && imgModal) {
    profilePhoto.addEventListener("click", () => {
      zoomedImg.src = profilePhoto.src;
      zoomedImg.alt = profilePhoto.alt;
      imgModal.classList.add("active");
      document.body.style.overflow = "hidden";
    });
    const closeImgModal = () => { imgModal.classList.remove("active"); document.body.style.overflow = "" };
    if (closeImg) closeImg.addEventListener("click", closeImgModal);
    imgModal.addEventListener("click", e => { if (e.target === imgModal) closeImgModal() });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && imgModal.classList.contains("active")) closeImgModal() });
  }

})();
