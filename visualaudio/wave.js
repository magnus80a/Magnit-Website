// The hero's waveform: a note with its harmonics, swelling and fading like a plucked string.
// It holds still for those who prefer reduced motion.
(function () {
  const line = document.querySelector(".va-wave-line");
  const echo = document.querySelector(".va-wave-echo");
  if (!line || !echo) return;

  const width = 1200;
  const middle = 120;
  const steps = 300;

  function path(time, phaseOffset, scale) {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const x = (i / steps) * width;
      // Loudest in the middle, quiet at the edges
      const envelope = Math.sin((Math.PI * x) / width) ** 1.5;
      const angle = (2 * Math.PI * x) / 170 - time * 2.2 + phaseOffset;
      const shape = Math.sin(angle) + 0.4 * Math.sin(2 * angle + 1.3) + 0.18 * Math.sin(3 * angle + 0.4);
      // The pluck: a slow swell between 0.55 and 1
      const swell = 0.775 + 0.225 * Math.sin(time * 0.9);
      const y = middle + scale * 62 * envelope * swell * shape;
      d += (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }

  function draw(time) {
    line.setAttribute("d", path(time, 0, 1));
    echo.setAttribute("d", path(time, 1.9, 0.7));
  }

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = null;
  function tick(now) {
    draw(now / 1000);
    frame = requestAnimationFrame(tick);
  }
  function update() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    if (still.matches) {
      draw(1.2);
    } else {
      frame = requestAnimationFrame(tick);
    }
  }
  still.addEventListener("change", update);
  update();
})();
