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
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "[ MENU ]";
    }));
  }

  // Rotating cybersecurity role labels
  const role = document.getElementById("typedRole");
  const roles = ["CYBER SECURITY STUDENT", "AWS CLOUD INTERN", "SECURITY ENTHUSIAST", "PYTHON DEVELOPER"];
  if (role && !reduceMotion) {
    let roleIndex = 0, char = roles[0].length, deleting = true;
    const tick = () => {
      const current = roles[roleIndex];
      char += deleting ? -1 : 1;
      role.textContent = current.slice(0, Math.max(0, char));
      let delay = deleting ? 38 : 65;
      if (char <= 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 300; }
      else if (char >= roles[roleIndex].length) { deleting = true; delay = 1550; }
      window.setTimeout(tick, delay);
    };
    window.setTimeout(tick, 1800);
  }

  // Terminal clock
  const clock = document.getElementById("localClock");
  const updateClock = () => { if (clock) clock.textContent = new Date().toLocaleTimeString([], {hour12:false}); };
  updateClock();
  window.setInterval(updateClock, 1000);
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  // Reveal sections as they enter the viewport
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }
      });
    }, {threshold: 0.12});
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add("show"));

  // Active navigation state
  const sections = [...document.querySelectorAll("main section[id]")];
  const links = [...document.querySelectorAll(".nav-links a")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, {rootMargin:"-25% 0px -65% 0px"});
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Lightweight animated network background: no external library required.
  const canvas = document.getElementById("network-canvas");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    if (ctx) {
      let width = 0, height = 0, points = [], raf = 0;
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth; height = window.innerHeight;
        canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
        canvas.style.width = width + "px"; canvas.style.height = height + "px";
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(75, Math.max(28, Math.floor(width / 17)));
        points = Array.from({length:count}, () => ({
          x:Math.random()*width, y:Math.random()*height,
          vx:(Math.random()-.5)*.24, vy:(Math.random()-.5)*.24,
          r:Math.random()*1.5+.6
        }));
      };
      const draw = () => {
        ctx.clearRect(0,0,width,height);
        for (let i=0;i<points.length;i++) {
          const p=points[i]; p.x+=p.vx; p.y+=p.vy;
          if(p.x<0||p.x>width)p.vx*=-1;
          if(p.y<0||p.y>height)p.vy*=-1;
          ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
          ctx.fillStyle="rgba(53,230,255,.62)";ctx.fill();
          for(let j=i+1;j<points.length;j++){
            const q=points[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
            if(d<125){
              ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
              ctx.strokeStyle=`rgba(53,230,255,${(1-d/125)*.13})`;ctx.lineWidth=.7;ctx.stroke();
            }
          }
        }
        raf=requestAnimationFrame(draw);
      };
      resize(); draw();
      window.addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); draw(); }, {passive:true});
      document.addEventListener("visibilitychange", () => {
        if(document.hidden) cancelAnimationFrame(raf);
        else if(!reduceMotion) draw();
      });
    }
  }
})();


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
