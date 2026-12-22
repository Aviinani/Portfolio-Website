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

  const hoverSelector = "a, button, .project-card, .skill-panel, .cert-card, .experience-card";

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
