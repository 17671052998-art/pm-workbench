import { decorationMoves, drawStudioDecoration, newDecoration, studioDecorationAssets } from "./avatar-decorations.js";

export function renderEffectAssets() {
  return ["lightning", "fire", "snow"].map((kind) => {
    const styles = studioDecorationAssets.filter(({ decoration }) => decoration.kind === kind);
    return `<section class="avatar-decoration-family"><h5>${styles[0].decoration.label}</h5><div class="avatar-studio-assets">${styles.map(({ id, name }) => `
      <button class="avatar-studio-asset" data-studio-asset="${id}" draggable="true" type="button" aria-label="添加${name}">
        <span><canvas width="100" height="100" aria-hidden="true"></canvas></span><strong>${name}</strong>
      </button>`).join("")}</div></section>`;
  }).join("");
}

export function renderDecorationControls() {
  return `<fieldset id="avatarStudioDecoration" class="avatar-studio-channel avatar-decoration-channels" hidden>
    <legend><span id="avatarDecorationName"></span>特效</legend>
    <div class="avatar-decoration-options">
      <label>颜色 <input id="avatarDecorationColor" type="color"></label>
      <button id="avatarDecorationReset" type="button" class="avatar-reset">恢复配色</button>
      <label><input id="avatarDecorationPlaying" type="checkbox"> 循环播放</label>
      <label>一轮内重复 <select id="avatarDecorationCycles"><option value="1">1 次</option><option value="2">2 次</option><option value="3">3 次</option></select></label>
    </div>
    <div class="avatar-studio-fields"><label class="avatar-studio-range">特效强度 <output id="avatarDecorationValue" for="avatarDecorationStrength"></output><input id="avatarDecorationStrength" type="range" min="0" max="100" step="1"></label></div>
  </fieldset>`;
}

export function paintDecorationThumb(canvas, spec, state = newDecoration(spec)) {
  const key = `${spec.kind}:${state.color}:${state.strength}`;
  if (canvas.dataset.look === key) return;
  canvas.dataset.look = key;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  drawStudioDecoration(ctx, Math.min(canvas.width, canvas.height) * .96, spec, { ...state, playing: false });
  ctx.restore();
}

export function mountDecorationControls(root, on, selection, specFor, changed) {
  const $ = (id) => root.querySelector(`#avatarDecoration${id}`);
  const panel = root.querySelector("#avatarStudioDecoration");
  for (const [id, field, event, read] of [["Color", "color", "input", (input) => input.value], ["Playing", "playing", "change", (input) => input.checked],
    ["Cycles", "cycles", "change", (input) => Number(input.value)], ["Strength", "strength", "input", (input) => Number(input.value)]]) {
    on($(id), event, ({ target }) => {
      const state = selection()?.decoration;
      const value = read(target);
      if (state && state[field] !== value) { state[field] = value; changed(); }
    });
  }
  on($("Reset"), "click", () => {
    const layer = selection(), spec = specFor(layer);
    if (spec && layer.decoration.color !== spec.color) { layer.decoration.color = spec.color; changed(); }
  });
  return (layer) => {
    const spec = specFor(layer);
    panel.hidden = !spec;
    if (!spec) return;
    const state = layer.decoration;
    $("Name").textContent = spec.label;
    $("Color").value = state.color;
    $("Strength").value = state.strength;
    $("Value").value = `${state.strength}%`;
    $("Playing").checked = state.playing;
    $("Cycles").value = state.cycles;
    $("Cycles").disabled = !decorationMoves(state);
    $("Reset").disabled = state.color === spec.color;
  };
}
