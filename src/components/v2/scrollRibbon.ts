// A ruled surface made from fine strands. Travel follows the page, so reversing
// the scroll unwinds the same folds. Only the short trailing motion uses time.
export function scrollRibbon(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { paint() {}, dispose() {} };

  let width = 0, height = 0, lastTime = 0, scroll = window.scrollY;
  let painted = -1;
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    // Limit the fill cost on large and high-density displays.
    const density = Math.min(devicePixelRatio, 1.5, 1920 / Math.max(1, width));
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    ctx!.setTransform(density, 0, 0, density, 0, 0);
    painted = -1;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  function paint(time: number) {
    if (!ctx || !width || !height || document.hidden) return;
    const target = Math.max(0, window.scrollY);
    if (target === painted && scroll === target) return;
    if (time - lastTime < 1 / 60 - .001) return;
    const dt = Math.min(.06, time - lastTime);
    lastTime = time;
    scroll += (target - scroll) * (1 - Math.exp(-10 * dt));
    if (Math.abs(target - scroll) < .5) scroll = target;
    painted = scroll;
    ctx.clearRect(0, 0, width, height);
    if (!scroll) return;

    const mobile = width <= 760;
    const phase = scroll / height * 1.85;
    const energy = Math.min(1, Math.abs(target - scroll) / (height * .2));
    const intensity = Math.min(1, scroll / (height * .45)) * (mobile ? .72 : 1);
    const strands = mobile ? 24 : 40;
    const samples = mobile ? 90 : 150;
    const reach = .17 + energy * .06;
    const light = ctx.createLinearGradient(0, 0, width, 0);
    light.addColorStop(0, "#ff5234");
    light.addColorStop(.32, "#b31c10");
    light.addColorStop(.64, "#df2718");
    light.addColorStop(1, "#ff6242");
    ctx.strokeStyle = light;

    // Project the rotating cross sections once, then interpolate each strand.
    const sections = [];
    for (let j=0; j<=samples; j++) {
      const u = j / samples * 1.8 - .4;
      const wave = u * 5.8 + phase;
      const bend = wave + .52 * Math.sin(phase * .8);
      const roll = wave * 1.46 - phase * 2.4;
      sections.push({
        x: width * (u + reach * Math.cos(bend)),
        y: height * (.52 + .32 * Math.sin(wave) + .14 * Math.cos(phase * 1.6)),
        dx: width * .105 * Math.cos(roll),
        dy: height * .26 * Math.sin(roll),
        arc: height * .1 * Math.cos(wave * 1.6 - phase)
      });
    }
    for (let i=0; i<=strands; i++) {
      const v = i / strands * 2 - 1;
      const edge = i === 0 || i === strands;
      const glint = Math.pow(Math.max(0, Math.cos(phase * 3 - v * 4)), 12);
      ctx.globalAlpha = intensity * (edge ? .53 : .18 + glint * .26 + energy * .09);
      ctx.lineWidth = edge ? 1.4 : .85;
      ctx.beginPath();
      for (const part of sections) {
        ctx.lineTo(part.x + v * part.dx, part.y + v * part.dy + v*v * part.arc);
      }
      ctx.stroke();
    }
  }

  return {paint, dispose(){
    observer.disconnect();
    ctx.clearRect(0, 0, width, height);
  }};
}
