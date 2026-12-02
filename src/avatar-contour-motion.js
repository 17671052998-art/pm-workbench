export const contourMotions = [["duet", "双弧金辉"], ["comet", "巡环流光"], ["jewels", "宝石点亮"]];

const tau = Math.PI * 2;
const clamp = (x) => Math.max(0, Math.min(1, x));
const soft = (x) => { const t = clamp(x); return t * t * (3 - 2 * t); };

export function drawSpecularGlint(ctx, x, y, length, alpha, palette) {
  if (alpha < .006) return;
  const [hot, warm] = palette;
  const halo = ctx.createRadialGradient(x, y, 0, x, y, length * 1.36);
  halo.addColorStop(0, `rgba(${hot},${alpha})`);
  halo.addColorStop(.20, `rgba(${hot},${alpha * .87})`);
  halo.addColorStop(.47, `rgba(${warm},${alpha * .48})`);
  halo.addColorStop(1, `rgba(${warm},0)`);
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, length * 1.36, 0, tau);
  ctx.fill();

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(.28);
  ctx.fillStyle = `rgba(${hot},${alpha * .95})`;
  const l = length * .93, w = length * .14;
  ctx.beginPath();
  ctx.moveTo(0, -l);
  ctx.quadraticCurveTo(w, -w, l * .78, 0);
  ctx.quadraticCurveTo(w, w, 0, l);
  ctx.quadraticCurveTo(-w, w, -l * .78, 0);
  ctx.quadraticCurveTo(-w, -w, 0, -l);
  ctx.fill();
  ctx.rotate(-Math.PI / 4);
  ctx.globalAlpha = .62;
  ctx.beginPath();
  ctx.moveTo(0, -l * .66);
  ctx.quadraticCurveTo(w * .5, -w * .5, l * .61, 0);
  ctx.quadraticCurveTo(w * .5, w * .5, 0, l * .66);
  ctx.quadraticCurveTo(-w * .5, w * .5, -l * .61, 0);
  ctx.quadraticCurveTo(-w * .5, -w * .5, 0, -l * .66);
  ctx.fill();
  ctx.restore();
}

export function drawContourMotion(ctx, width, height, type, { turn, intensity }, asset) {
  const size = Math.min(width, height);
  const palette = asset.startsWith("aurora-") ? ["239,253,255", "140,202,255"] : ["255,251,228", "255,190,70"];
  // The path follows the bezel rather than moving or recoloring the frame art.
  const radius = asset === "sapphire-ring" ? .389 : .409;
  const point = (a, offset = 0) => [Math.sin(a) * width * (radius + offset), -Math.cos(a) * height * (radius + offset)];
  if (type === "jewels") {
    for (let i = 0; i < 4; i++) {
      const age = (turn - .07 - i * .22) / .24;
      if (age <= 0 || age >= 1) continue;
      const pulse = Math.sin(age * Math.PI) ** 2;
      const [x, y] = point(i * Math.PI / 2);
      drawSpecularGlint(ctx, x, y, size * (.048 + .031 * pulse), pulse * intensity, palette);
    }
    return;
  }

  const travel = clamp((turn - .065) / .77);
  const amount = soft(turn / .13) * soft((1 - turn) / .18) * intensity;
  if (amount < .004) return;
  const duet = type === "duet";
  const angle = (duet ? Math.PI : tau) * (travel * .88 + soft(travel) * .12);
  const count = duet ? 2 : 1;
  for (let side = 0; side < count; side++) {
    const direction = side ? -1 : 1;
    const tail = Math.min(angle, duet ? 1.08 : 1.35);
    const [hot, warm] = palette;
    ctx.lineCap = "round";
    for (let step = 0; step < 18 && tail > .001; step++) {
      const ratio = step / 18;
      const a = direction * (angle - tail * ratio);
      const b = direction * (angle - tail * (step + 1) / 18);
      const opacity = amount * (1 - ratio) ** 1.7;
      ctx.beginPath();
      ctx.moveTo(...point(a));
      ctx.lineTo(...point(b));
      ctx.lineWidth = size * (.018 + .039 * (1 - ratio));
      ctx.strokeStyle = `rgba(${warm},${opacity * .34})`;
      ctx.stroke();
      ctx.lineWidth = Math.max(.72, size * .014 * (1 - ratio * .78));
      ctx.strokeStyle = `rgba(${hot},${opacity * .92})`;
      ctx.stroke();
    }

    for (let i = 1; i <= 15 && tail > .04; i++) {
      const lag = i / 16;
      const flutter = tau * (i * .418 + turn * (2 + i % 3));
      const [x, y] = point(direction * (angle - tail * lag), .015 + .057 * Math.sin(flutter));
      ctx.beginPath();
      ctx.arc(x, y, Math.max(.48, size * (.0022 + .0018 * (i % 3))), 0, tau);
      ctx.fillStyle = `rgba(${hot},${amount * (1 - lag) * (.25 + .5 * Math.sin(flutter) ** 2)})`;
      ctx.fill();
    }
    // At the shared endpoints draw a single flare instead of doubling its opacity.
    if (side === 0 || (travel > .05 && travel < .95)) {
      const [x, y] = point(direction * angle);
      const facet = (.5 + .5 * Math.cos(angle * 4)) ** 4;
      drawSpecularGlint(ctx, x, y, size * (.064 + .038 * facet), amount * (.88 + .12 * facet), palette);
    }
  }
}
