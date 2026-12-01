export const rideDemo = { width: 720, height: 480, duration: 2.4 };

export function drawRideDemo(ctx, width, height, time) {
  const phase = time / rideDemo.duration * 2 * Math.PI;
  ctx.save();
  ctx.scale(width / 720, height / 480);
  ctx.fillStyle = "#00c532";
  ctx.fillRect(0, 0, 720, 480);
  ctx.translate(Math.sin(phase) * 42, Math.cos(phase) * 12);
  const body = ctx.createLinearGradient(100, 142, 530, 325);
  body.addColorStop(0, "#b7e8ff"); body.addColorStop(.36, "#6957e7"); body.addColorStop(1, "#371c87");
  const draw = (path, fill) => {
    ctx.fillStyle = fill;
    ctx.fill(new Path2D(path));
  };
  draw("M88 322 C78 296 110 270 176 254 L244 189 Q266 173 305 173 H420 Q453 175 481 194 L547 247 Q605 261 632 295 L626 326 Q603 353 543 355 H154 Q106 357 88 322Z", body);
  draw("M219 251 L265 202 Q281 190 309 190 H411 Q435 190 458 205 L519 249Z", "#23264d");
  draw("M238 245 L274 207 Q287 198 313 198 H344 L340 245Z", "#82c5ff");
  draw("M355 198 H416 Q437 201 452 211 L490 245 H351Z", "#b89aff");
  draw("M107 303 Q129 276 208 271 L187 296Z", "#f6dcff");
  draw("M495 274 Q574 267 610 298 L529 291Z", "#adf9ff");
  draw("M92 326 Q384 349 628 318 L624 333 Q575 361 470 359 L157 356 Q108 352 92 326Z", "#25214e");
  for (const x of [184, 534]) {
    ctx.beginPath(); ctx.arc(x, 343, 27, 0, 2 * Math.PI); ctx.fillStyle = "#221747"; ctx.fill();
    ctx.beginPath(); ctx.arc(x, 343, 19, 0, 2 * Math.PI); ctx.lineWidth = 4;
    ctx.strokeStyle = "#88e6ff"; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, 343, 7, 0, 2 * Math.PI); ctx.fillStyle = "#a385ff"; ctx.fill();
  }
  ctx.lineCap = "round"; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    const x = 141 + i * 103 + Math.sin(phase + i) * 24;
    const y = 123 + (i % 2) * 37;
    ctx.globalAlpha = .85 + .15 * Math.sin(phase + i) ** 2;
    ctx.strokeStyle = i % 2 ? "#cbbaff" : "#fff2ae";
    ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y); ctx.moveTo(x, y - 7); ctx.lineTo(x, y + 7); ctx.stroke();
  }
  ctx.restore();
}
