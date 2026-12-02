import { defaultPlaque, drawAvatarPlaque, limitPlaqueText, makeAvatarPlaque, plaqueFills, plaqueMaxCharacters, plaqueWidthRange, plaqueYRange, requiredPlaqueImages } from "./avatar-plaque-art.js";

export function renderAvatarPlaque() {
  return `<div id="avatarStudio-plaque" class="avatar-studio-pane avatar-plaque" hidden>
    <div class="avatar-studio-selection"><strong>底部文字牌</strong><label class="avatar-plaque-check"><input id="avatarPlaqueEnabled" type="checkbox"> 显示底部文字</label></div>
    <p class="tool-hint">可加紫晶金边底板，也可只显示文字。</p>
    <div id="avatarPlaqueFields" hidden>
      <label class="avatar-plaque-text">显示文字 <span id="avatarPlaqueCount" aria-hidden="true"></span><input id="avatarPlaqueText" type="text" value="${defaultPlaque.text}" autocomplete="off" spellcheck="false" placeholder="例如 TOP 2 或 荣耀之星" aria-describedby="avatarPlaqueTextHint"></label>
      <p id="avatarPlaqueTextHint" class="tool-hint">支持中英文和数字，最多 ${plaqueMaxCharacters} 个字符。文字较长时自动缩小。</p>
      <label class="avatar-plaque-check"><input id="avatarPlaqueBackground" type="checkbox" checked> 添加紫晶金边牌匾</label>
      <fieldset class="avatar-plaque-fills">
        <legend>文字材质</legend>
        <div>${plaqueFills.map(({ id, name, asset }) => `<button type="button" data-plaque-fill="${id}" aria-pressed="${id === defaultPlaque.fill}"><span>${asset ? '<img alt="" loading="lazy">' : 'Aa'}</span>${name}</button>`).join("")}</div>
      </fieldset>
      <div class="avatar-plaque-properties">
        <label>自选字色 <input id="avatarPlaqueColor" type="color" value="${defaultPlaque.color}"></label>
        <label>描边颜色 <input id="avatarPlaqueRim" type="color" value="${defaultPlaque.rim}"></label>
        <button id="avatarPlaqueNatural" class="avatar-reset" type="button" hidden>恢复材质原色</button>
        <label>字体 <select id="avatarPlaqueFont"><option value="bold">厚重粗体</option><option value="serif">典雅衬线</option></select></label>
        <label class="avatar-plaque-check"><input id="avatarPlaqueEmbossed" type="checkbox" checked> 浮雕高光和阴影</label>
      </div>
      <details class="avatar-studio-placement"><summary>调整文字牌宽度和位置</summary>
        <div class="avatar-studio-fields avatar-plaque-position">${[["Width", "宽度", plaqueWidthRange, defaultPlaque.width], ["Y", "垂直位置", plaqueYRange, defaultPlaque.y]].map(([id, name, [min, max], value]) => `
          <label class="avatar-studio-range">${name} <output id="avatarPlaque${id}Value" for="avatarPlaque${id}"></output><input id="avatarPlaque${id}" type="range" min="${min}" max="${max}" value="${value}"></label>`).join("")}</div>
      </details>
    </div>
  </div>`;
}

export function mountAvatarPlaque(root, on, images, libraryURL, changed) {
  const $ = (id) => root.querySelector(`#avatarPlaque${id}`);
  const state = { ...defaultPlaque };
  const fills = [...root.querySelectorAll("[data-plaque-fill]")];
  const render = makeAvatarPlaque((width, height) => Object.assign(document.createElement("canvas"), { width, height }));
  let plaque = null, initialized = false;

  function refresh() {
    plaque = render(state, images);
    $("Count").textContent = `${Array.from(state.text).length}/${plaqueMaxCharacters}`;
    $("Fields").hidden = !state.enabled;
    $("Natural").hidden = !state.tint || state.fill === "solid";
    $("WidthValue").value = `${state.width}%`;
    $("YValue").value = `${state.y}%`;
    for (const button of fills) button.setAttribute("aria-pressed", String(button.dataset.plaqueFill === state.fill));
  }

  function update() {
    refresh();
    changed();
  }

  for (const [id, key] of [["Enabled", "enabled"], ["Background", "background"], ["Embossed", "embossed"]]) {
    on($(id), "change", ({ target }) => { state[key] = target.checked; update(); });
  }
  on($("Text"), "input", ({ target }) => {
    state.text = limitPlaqueText(target.value);
    if (target.value !== state.text) target.value = state.text;
    update();
  });
  for (const button of fills) on(button, "click", () => {
    const fill = plaqueFills.find(({ id }) => id === button.dataset.plaqueFill);
    state.fill = fill.id;
    state.tint = false;
    if (fill.color) state.color = $("Color").value = fill.color;
    update();
  });
  on($("Color"), "input", ({ target }) => {
    state.color = target.value;
    state.tint = state.fill !== "solid";
    update();
  });
  on($("Natural"), "click", () => {
    state.tint = false;
    state.color = $("Color").value = plaqueFills.find(({ id }) => id === state.fill).color;
    $("Color").focus();
    update();
  });
  on($("Rim"), "input", ({ target }) => { state.rim = target.value; update(); });
  on($("Font"), "change", ({ target }) => { state.font = target.value; update(); });
  for (const [id, key] of [["Width", "width"], ["Y", "y"]]) {
    on($(id), "input", ({ target }) => { state[key] = Number(target.value); update(); });
  }

  refresh();
  return {
    open() {
      if (initialized) return;
      initialized = true;
      for (const button of fills) {
        const asset = plaqueFills.find(({ id }) => id === button.dataset.plaqueFill)?.asset;
        if (asset) button.querySelector("img").src = new URL(`${asset}.webp`, libraryURL).href;
      }
    },
    refresh,
    ready: () => requiredPlaqueImages(state).every((id) => images.has(id)),
    paint(ctx, size) { if (plaque) drawAvatarPlaque(ctx, size, plaque); },
    payload() {
      if (!plaque) return null;
      // Render text in the page where local font fallback is available, then pass exact pixels to the worker.
      const { image, width, y } = plaque;
      return { width, y, data: image.getContext("2d").getImageData(0, 0, image.width, image.height).data };
    },
  };
}
