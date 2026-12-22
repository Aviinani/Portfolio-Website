
/* =========================================
   CYBER // TACTICAL TARGETING CURSOR
   AVINASH.SEC
========================================= */

(() => {
  "use strict";

  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!finePointer || reduceMotion) return;

  // Create cursor interface
  const cursor = document.createElement("div"); 

  cursor.className = "cyber-cursor";

  cursor.innerHTML = `
    <div class="crosshair horizontal"></div>
    <div class="crosshair vertical"></div>

    <div class="target-ring"></div>

    <span class="corner tl"></span>
    <span class="corner tr"></span>
    <span class="corner bl"></span>
    <span class="corner br"></span>

    <div class="target-core"></div>
  `;

  document.body.appendChild(cursor);

  // Cursor position
  let mouseX = -100;
  let mouseY = -100;

  let cursorX = -100;
  let cursorY = -100;

  let animationFrame;

  // Update mouse coordinates
  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    cursor.classList.add("active");
  }, { passive: true });

  // Smooth cursor tracking
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.22;
    cursorY += (mouseY - cursorY) * 0.22;

    cursor.style.transform =
      `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

    animationFrame = requestAnimationFrame(animateCursor);
  }

  animateCursor();

  // Interactive target detection
  const interactiveElements = [
    "a",
    "button",
    ".button",
    ".project-card",
    ".skill-panel",
    ".cert-card",
    ".experience-card",
    ".brand",
    ".back-top",
    ".menu-toggle"
  ].join(",");

  document.addEventListener("mouseover", (event) => {
    if (event.target.closest(interactiveElements)) {
      cursor.classList.add("hovering");
    }
  });

  document.addEventListener("mouseout", (event) => {
    if (
      event.target.closest(interactiveElements) &&
      !event.relatedTarget?.closest(interactiveElements)
    ) {
      cursor.classList.remove("hovering");
    }
  });

  // Click pulse
  document.addEventListener("mousedown", () => {
    cursor.classList.add("clicking");
  });

  document.addEventListener("mouseup", () => {
    cursor.classList.remove("clicking");
  });

  // Hide cursor outside browser viewport
  document.addEventListener("mouseleave", () => {
    cursor.classList.remove("active");
  });

  document.addEventListener("mouseenter", () => {
    cursor.classList.add("active");
  });

  // Stop animation when page is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
      cursor.classList.remove("active");
    } else {
      cursor.classList.add("active");
      animateCursor();
    }
  });

})();
