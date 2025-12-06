/* ✨ Caspian Water Elegant Futuristic Animation ✨
   By Musthafa x GPT-5
*/

document.addEventListener("DOMContentLoaded", () => {
  // === SMOOTH FADE-IN ANIMATION ===
  const faders = document.querySelectorAll(".fade-in");
  const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };

  const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, appearOptions);

  faders.forEach((fader) => appearOnScroll.observe(fader));

  // === HERO TEXT SHIMMER ===
  const shimmerEls = document.querySelectorAll(".hero-title span");
  shimmerEls.forEach((el) => {
    el.style.background = "linear-gradient(90deg, #1e3a8a, #60a5fa, #1e3a8a)";
    el.style.webkitBackgroundClip = "text";
    el.style.color = "transparent";
    el.style.backgroundSize = "200%";
    el.style.animation = "shimmer 6s linear infinite";
  });

  // === WATER RIPPLE EFFECT (using p5.js) ===
  let rippleSketch = (p) => {
    let ripples = [];

    p.setup = () => {
      const canvas = p.createCanvas(window.innerWidth, window.innerHeight);
      canvas.parent("water-canvas");
      p.noStroke();
    };

    p.draw = () => {
      p.clear();
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].radius += 2;
        ripples[i].alpha -= 2;
        p.fill(30, 100, 200, ripples[i].alpha);
        p.ellipse(ripples[i].x, ripples[i].y, ripples[i].radius);
        if (ripples[i].alpha <= 0) ripples.splice(i, 1);
      }
    };

    p.mouseMoved = () => {
      ripples.push({ x: p.mouseX, y: p.mouseY, radius: 0, alpha: 120 });
    };

    p.windowResized = () => {
      p.resizeCanvas(window.innerWidth, window.innerHeight);
    };
  };

  new p5(rippleSketch);

  // === FLOATING IMAGES SMOOTH WAVE ===
  anime({
    targets: ".floating-animation",
    translateY: [-10, 10],
    direction: "alternate",
    loop: true,
    easing: "easeInOutSine",
    duration: 4000,
  });

  // === HERO IMAGE PARALLAX ===
  window.addEventListener("scroll", () => {
    const heroImage = document.querySelector(".floating-animation img");
    if (!heroImage) return;
    const scrollY = window.scrollY;
    heroImage.style.transform = `translateY(${scrollY * 0.1}px)`;
  });

  // === SOFT SCROLL FOR ALL LINKS ===
  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // === INITIAL PAGE FADE-IN ===
  anime({
    targets: "body",
    opacity: [0, 1],
    easing: "easeOutQuad",
    duration: 1500,
  });

  // === BUBBLE PARTICLES (background sparkle) ===
  const canvas = document.createElement("canvas");
  canvas.id = "bubble-layer";
  canvas.style.position = "fixed";
  canvas.style.top = 0;
  canvas.style.left = 0;
  canvas.style.zIndex = "-1";
  canvas.style.pointerEvents = "none";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let bubbles = [];

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  for (let i = 0; i < 40; i++) {
    bubbles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 3 + 1,
      dy: Math.random() * -0.5 - 0.2,
    });
  }

  const animateBubbles = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(173, 216, 230, 0.3)";
    bubbles.forEach((b) => {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
      b.y += b.dy;
      if (b.y < -10) b.y = canvas.height + 10;
    });
    requestAnimationFrame(animateBubbles);
  };
  animateBubbles();
});

// === CSS Keyframes Injection ===
const style = document.createElement("style");
style.textContent = `
@keyframes shimmer {
  0% { background-position: 0%; }
  100% { background-position: 200%; }
}
`;
document.head.appendChild(style);
