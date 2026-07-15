/* =========================================================
   THANK YOU PAGE — particle burst + redirect countdown
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Canvas particle burst ---------- */
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const GOLD_SHADES = ["#C9A227", "#E4C767", "#f4dfa0", "#a9820f"];

  function spawnBurst(count = 90) {
    const originX = width / 2;
    const originY = height * 0.32; // roughly where the checkmark sits
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 2 + Math.random() * 3,
        color: GOLD_SHADES[Math.floor(Math.random() * GOLD_SHADES.length)],
        life: 1,
        decay: 0.008 + Math.random() * 0.012,
        gravity: 0.06 + Math.random() * 0.03,
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.vy += p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life > 0) {
        ctx.globalAlpha = Math.max(p.life, 0);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0 && p.y < height + 50);
    requestAnimationFrame(tick);
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion) {
    setTimeout(() => spawnBurst(110), 550); // sync with checkmark draw-in
    tick();
  }

  /* ---------- Auto-redirect countdown ---------- */
  const countdownEl = document.getElementById("countdown");
  const cancelBtn = document.getElementById("cancelRedirect");
  const redirectWrap = document.querySelector(".thankyou__redirect");
  let seconds = 10;
  let redirectTimer = null;

  function tickCountdown() {
    seconds -= 1;
    if (countdownEl) countdownEl.textContent = String(Math.max(seconds, 0));
    if (seconds <= 0) {
      clearInterval(redirectTimer);
      window.location.href = "index.html";
    }
  }

  redirectTimer = setInterval(tickCountdown, 1000);

  cancelBtn?.addEventListener("click", () => {
    clearInterval(redirectTimer);
    if (redirectWrap) redirectWrap.style.display = "none";
  });

  /* ---------- Brochure link hook ---------- */
  document.querySelector("[data-brochure-link]")?.addEventListener("click", e => {
    e.preventDefault();
    // copy-pending: point this to the real brochure PDF once supplied
    alert("Brochure download link pending — will be wired up once the PDF is supplied.");
  });
});
