export const rideLimits = { bytes: 80 * 1024 * 1024, seconds: 8, sizes: [360, 480, 720], rates: [12, 20, 24] };
export const rideColors = { green: "#00ff00", blue: "#0000ff", black: "#000000", white: "#ffffff" };
export const isRideKey = (key) => /^[a-zA-Z][a-zA-Z0-9_-]{0,39}$/.test(key)
  && !/^(?:ride_frame_\d+|constructor|prototype|toString|valueOf|hasOwnProperty|isPrototypeOf|propertyIsEnumerable|toLocaleString)$/i.test(key);
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const hex = (value) => value.toString(16).padStart(2, "0");
export const rideRGB = (color) => color.slice(1).match(/../g).map((value) => parseInt(value, 16));

export function rideDimensions(width, height, edge) {
  const scale = Math.min(1, edge / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

export function rideAvatarBox(width, height, avatar) {
  const diameter = Math.max(1, Math.round(Math.min(width, height) * avatar.size / 100));
  return {
    x: clamp(Math.round(width * avatar.x - diameter / 2), 0, width - diameter),
    y: clamp(Math.round(height * avatar.y - diameter / 2), 0, height - diameter),
    diameter,
  };
}

export function detectRideMatte(context, width, height) {
  const size = Math.min(8, width, height);
  const samples = [[0, 0], [width - size, 0], [0, height - size], [width - size, height - size]].map(([x, y]) => {
    const { data } = context.getImageData(x, y, size, size);
    const channels = [[], [], [], []];
    for (let i = 0; i < data.length; i += 4) for (let c = 0; c < 4; c++) channels[c].push(data[i + c]);
    return channels.map((values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)]);
  });
  if (samples.some((sample) => sample[3] < 220)) return null;
  const distance = (a, b) => Math.max(...a.slice(0, 3).map((v, i) => Math.abs(v - b[i])));
  // Auto only recommends an obvious studio color. Any other flat tone can be sampled by hand.
  for (const [r, g, b] of samples) {
    const type = Math.max(r, g, b) < 36 ? "黑底" : Math.min(r, g, b) > 219 ? "白底"
      : g - Math.max(r, b) > 55 ? "绿幕" : b - Math.max(r, g) > 55 ? "蓝幕" : null;
    if (type && samples.filter((item) => distance([r, g, b], item) <= 28).length >= 3) {
      return { color: "#" + hex(r) + hex(g) + hex(b), type };
    }
  }
  return null;
}

export function eraseRideMatte(image, key, strength) {
  if (!key) return;
  const [kr, kg, kb] = key;
  const data = image.data;
  const lo = 7 + strength * .50;
  const feather = 26;
  const green = kg - Math.max(kr, kb), blue = kb - Math.max(kr, kg);
  for (let i = 0; i < data.length; i += 4) {
    if (!data[i + 3]) continue;
    const distance = Math.max(Math.abs(data[i] - kr), Math.abs(data[i + 1] - kg), Math.abs(data[i + 2] - kb));
    if (distance <= lo) {
      data.fill(0, i, i + 4);
    } else if (distance < lo + feather || ((green > 55 || blue > 55) && distance < lo + feather + 56)) {
      const amount = Math.min(1, (distance - lo) / feather);
      let alpha = amount * amount * (3 - 2 * amount);
      const spill = green > 55 ? (data[i + 1] - Math.max(data[i], data[i + 2])) / green
        : blue > 55 ? (data[i + 2] - Math.max(data[i], data[i + 1])) / blue : 0;
      const edge = Math.min(1, (lo + feather + 56 - distance) / 56);
      alpha = Math.min(alpha, 1 - clamp(spill, 0, 1) * edge);
      data[i + 3] *= alpha;
      // Remove the screen color from softened edges, without changing fully kept pixels.
      const divisor = Math.max(.25, alpha);
      data[i] = kr + (data[i] - kr) / divisor;
      data[i + 1] = kg + (data[i + 1] - kg) / divisor;
      data[i + 2] = kb + (data[i + 2] - kb) / divisor;
    }
  }
}

export function keyRideFrame(ctx, width, height, color, strength) {
  if (!color) return;
  const pixels = ctx.getImageData(0, 0, width, height);
  eraseRideMatte(pixels, rideRGB(color), strength);
  ctx.putImageData(pixels, 0, 0);
}
