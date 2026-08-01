(() => {
  const petalsCanvas = document.getElementById("petals");
  const ctx = petalsCanvas.getContext("2d");
  const burstLayer = document.getElementById("burstLayer");
  const nav = document.querySelector(".nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const reasonText = document.getElementById("reasonText");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const loveMusic = document.getElementById("loveMusic");
  const musicToggle = document.getElementById("musicToggle");

  const LOVE_EMOJIS = ["💕", "💖", "💗", "❤️", "💘", "✨", "💞", "💓", "😍", "🥰"];
  const SPARK_COLORS = ["#f0d9a8", "#c9b0ff", "#ff8ec8", "#9b6bff", "#fff0f8", "#ffd6ea"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* —— Love music (autoplay + unlock) —— */
  loveMusic.volume = 0.45;

  function setMusicUI(playing) {
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicToggle.setAttribute("aria-label", playing ? "Pause love music" : "Play love music");
    musicToggle.classList.toggle("needs-tap", !playing);
    musicToggle.querySelector(".music-label").textContent = playing ? "Playing" : "Music";
  }

  async function playMusic() {
    try {
      await loveMusic.play();
      setMusicUI(true);
      return true;
    } catch {
      setMusicUI(false);
      return false;
    }
  }

  function pauseMusic() {
    loveMusic.pause();
    setMusicUI(false);
  }

  async function toggleMusic() {
    if (loveMusic.paused) await playMusic();
    else pauseMusic();
  }

  musicToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMusic();
  });

  // Try autoplay; if blocked, unlock on first tap anywhere
  playMusic().then((ok) => {
    if (ok) return;
    const unlock = () => {
      playMusic();
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
    };
    document.addEventListener("pointerdown", unlock, { once: true });
    document.addEventListener("keydown", unlock, { once: true });
  });

  loveMusic.addEventListener("play", () => setMusicUI(true));
  loveMusic.addEventListener("pause", () => {
    if (!loveMusic.ended) setMusicUI(false);
  });

  /* —— Floating petals —— */
  let petals = [];
  let width = 0;
  let height = 0;
  let raf = 0;

  function resize() {
    width = petalsCanvas.width = window.innerWidth;
    height = petalsCanvas.height = window.innerHeight;
  }

  function makePetal() {
    return {
      x: Math.random() * width,
      y: Math.random() * -height,
      size: 4 + Math.random() * 8,
      speed: 0.35 + Math.random() * 0.85,
      drift: -0.4 + Math.random() * 0.8,
      spin: Math.random() * Math.PI * 2,
      spinSpeed: 0.01 + Math.random() * 0.02,
      alpha: 0.25 + Math.random() * 0.45,
      hue: Math.random() > 0.7 ? "champagne" : "lilac",
    };
  }

  function initPetals() {
    const count = Math.min(48, Math.floor(width / 28));
    petals = Array.from({ length: count }, makePetal);
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.hue === "champagne" ? "#f0d9a8" : "#c9b0ff";
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (const p of petals) {
      p.y += p.speed;
      p.x += Math.sin(p.spin) * p.drift * 0.4;
      p.spin += p.spinSpeed;
      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }
      drawPetal(p);
    }
    raf = requestAnimationFrame(tick);
  }

  resize();
  initPetals();
  if (!reduceMotion) tick();
  window.addEventListener("resize", () => {
    resize();
    initPetals();
  });

  /* —— Love burst: sparks + emojis —— */
  function loveBurst(x, y, opts = {}) {
    const emojiCount = opts.emojis ?? 10;
    const sparkCount = opts.sparks ?? 18;

    for (let i = 0; i < emojiCount; i++) {
      const el = document.createElement("span");
      el.className = "love-emoji";
      el.textContent = LOVE_EMOJIS[Math.floor(Math.random() * LOVE_EMOJIS.length)];
      const angle = (Math.PI * 2 * i) / emojiCount + Math.random() * 0.4;
      const dist = 60 + Math.random() * 120;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 40;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.setProperty("--dx", `${dx}px`);
      el.style.setProperty("--dy", `${dy}px`);
      el.style.fontSize = `${1.1 + Math.random() * 1.1}rem`;
      burstLayer.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    }

    for (let i = 0; i < sparkCount; i++) {
      const spark = document.createElement("span");
      spark.className = "spark";
      const angle = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 140;
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      spark.style.background = SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
      spark.style.color = spark.style.background;
      spark.style.width = spark.style.height = `${3 + Math.random() * 6}px`;
      burstLayer.appendChild(spark);
      setTimeout(() => spark.remove(), 900);
    }
  }

  function animatePhoto(el, clientX, clientY) {
    const rect = el.getBoundingClientRect();
    const x = clientX ?? rect.left + rect.width / 2;
    const y = clientY ?? rect.top + rect.height / 2;
    el.classList.remove("love-pop");
    void el.offsetWidth;
    el.classList.add("love-pop");
    loveBurst(x, y);
    setTimeout(() => el.classList.remove("love-pop"), 900);
  }

  /* —— Nav —— */
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  navToggle.addEventListener("click", () => {
    const open = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!open));
    navLinks.classList.toggle("open", !open);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });

  /* —— Scroll reveal —— */
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((el) => io.observe(el));

  requestAnimationFrame(() => {
    document.querySelectorAll(".hero-content .reveal").forEach((el) => {
      el.classList.add("visible");
    });
  });

  /* —— Reasons —— */
  document.querySelectorAll(".reason").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      document.querySelectorAll(".reason").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      reasonText.classList.remove("show");
      void reasonText.offsetWidth;
      reasonText.textContent = btn.dataset.reason;
      reasonText.classList.add("show");
      loveBurst(e.clientX, e.clientY, { emojis: 6, sparks: 10 });
    });
  });

  /* —— Gallery: click = animation + sparks + emojis, then lightbox —— */
  document.querySelectorAll(".gallery .g-item").forEach((item) => {
    const img = item.querySelector("img");
    item.addEventListener("click", (e) => {
      animatePhoto(item, e.clientX, e.clientY);
      setTimeout(() => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
        loveBurst(window.innerWidth / 2, window.innerHeight / 2, { emojis: 8, sparks: 14 });
      }, 420);
    });
  });

  const letterPortrait = document.querySelector(".letter-portrait");
  if (letterPortrait) {
    letterPortrait.addEventListener("click", (e) => {
      animatePhoto(letterPortrait, e.clientX, e.clientY);
    });
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });

  if (reduceMotion) {
    cancelAnimationFrame(raf);
    ctx.clearRect(0, 0, width, height);
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
  }
})();
