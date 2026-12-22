(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile navigation
  const menuButton = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.textContent = open ? "[ CLOSE ]" : "[ MENU ]";
    });
    nav.querySelectorAll("a").forEach((link) =>
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "[ MENU ]";
      })
    );
  }

  // Rotating cybersecurity role labels
  const role = document.getElementById("typedRole");
  const roles = [
    "CYBER SECURITY STUDENT",
    "AWS CLOUD INTERN",
    "SECURITY ENTHUSIAST",
    "PYTHON DEVELOPER",
  ];
  if (role && !reduceMotion) {
    let roleIndex = 0;
    let char = roles[0].length;
    let deleting = true;
    const tick = () => {
      const current = roles[roleIndex];
      char += deleting ? -1 : 1;
      role.textContent = current.slice(0, Math.max(0, char));
      let delay = deleting ? 38 : 65;
      if (char <= 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 300;
      } else if (char >= roles[roleIndex].length) {
        deleting = true;
        delay = 1550;
      }
      window.setTimeout(tick, delay);
    };
    window.setTimeout(tick, 1800);
  }

  // Terminal clock and footer year
  const clock = document.getElementById("localClock");
  const updateClock = () => {
    if (clock) {
      clock.textContent = new Date().toLocaleTimeString([], { hour12: false });
    }
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  const year = document.getElementById("currentYear");
  if (year) year.textContent = String(new Date().getFullYear());

  // Reveal sections as they enter the viewport
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("show"));
  }

  // Active navigation state
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-links a")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((link) =>
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + entry.target.id
              )
            );
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Lightweight animated network background
  const canvas = document.getElementById("network-canvas");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let width = 0;
      let height = 0;
      let points = [];
      let raf = 0;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(75, Math.max(28, Math.floor(width / 17)));
        points = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          r: Math.random() * 1.5 + 0.6,
        }));
      };

      const draw = () => {
        raf = 0;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < points.length; i++) {
          const p = points[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(53,230,255,.62)";
          ctx.fill();
          for (let j = i + 1; j < points.length; j++) {
            const q = points[j];
            const d = Math.hypot(p.x - q.x, p.y - q.y);
            if (d < 125) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(53,230,255,${(1 - d / 125) * 0.13})`;
              ctx.lineWidth = 0.7;
              ctx.stroke();
            }
          }
        }
        if (!document.hidden) raf = requestAnimationFrame(draw);
      };

      const startNetwork = () => {
        if (!raf && !document.hidden) raf = requestAnimationFrame(draw);
      };
      const stopNetwork = () => {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      };

      resize();
      startNetwork();
      window.addEventListener("resize", resize, { passive: true });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stopNetwork();
        else startNetwork();
      });
    }
  }
})();

// === CYBERPUNK HUD CURSOR EFFECT ===
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduceMotion || !finePointer || !document.body) return;

  const dot = document.createElement("div");
  dot.className = "cyber-cursor-dot";
  dot.setAttribute("aria-hidden", "true");

  const reticle = document.createElement("div");
  reticle.className = "cyber-cursor-reticle";
  reticle.setAttribute("aria-hidden", "true");

  document.body.append(reticle, dot);

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let rafId = 0;

  const hoverSelector =
    "a, button, .project-card, .skill-panel, .cert-card, .experience-card";

  const onMove = (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    dot.style.left = `${targetX}px`;
    dot.style.top = `${targetY}px`;
    document.documentElement.style.setProperty("--cursor-x", `${targetX}px`);
    document.documentElement.style.setProperty("--cursor-y", `${targetY}px`);
  };

  const animate = () => {
    rafId = 0;
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;
    reticle.style.left = `${currentX}px`;
    reticle.style.top = `${currentY}px`;
    if (!document.hidden) rafId = requestAnimationFrame(animate);
  };

  const startLoop = () => {
    if (!rafId && !document.hidden) rafId = requestAnimationFrame(animate);
  };

  const stopLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  window.addEventListener("pointermove", onMove, { passive: true });

  document.addEventListener("pointerover", (e) => {
    if (e.target instanceof Element && e.target.closest(hoverSelector)) {
      reticle.classList.add("is-hover");
      dot.classList.add("is-hover");
    }
  });

  document.addEventListener("pointerout", (e) => {
    if (e.target instanceof Element && e.target.closest(hoverSelector)) {
      const next = e.relatedTarget;
      if (!(next instanceof Element && next.closest(hoverSelector))) {
        reticle.classList.remove("is-hover");
        dot.classList.remove("is-hover");
      }
    }
  });

  window.addEventListener("pointerdown", (e) => {
    const pulse = document.createElement("div");
    pulse.className = "cyber-cursor-pulse";
    pulse.style.left = `${e.clientX}px`;
    pulse.style.top = `${e.clientY}px`;
    pulse.setAttribute("aria-hidden", "true");
    document.body.appendChild(pulse);
    pulse.addEventListener("animationend", () => pulse.remove(), { once: true });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  startLoop();
})();
```[cite: 9]
