import { defaultLettering, limitPlaqueText, plaqueFills, plaqueMaxCharacters, plaqueStyles } from "./avatar-plaque-art.js";
import { studioAsset, studioTextAsset } from "./avatar-studio-art.js";

export function renderAvatarPlaque() {
  return `<div id="avatarStudio-plaque" class="avatar-studio-pane avatar-plaque" hidden>
    <div class="avatar-studio-selection"><strong>豪华文字牌</strong><button id="avatarPlaqueTextOnly" class="btn secondary" type="button">＋ 只加文字</button></div>
    <p class="tool-hint">点击款式添加底板和文字两层；选中已有底板时，只替换底板。</p>
    <div class="avatar-plaque-styles" role="group" aria-label="牌匾样式">${plaqueStyles.map(({ id, name }) =>
      `<button type="button" data-plaque-style="${id}" aria-pressed="false"><img alt="" loading="lazy"><strong>${name}</strong></button>`).join("")}</div>
    <p id="avatarPlaqueEmpty" class="tool-hint">选中文字图层后可编辑文字和材质。</p>
    <div id="avatarPlaqueFields" hidden>
      <label class="avatar-plaque-text">显示文字 <span id="avatarPlaqueCount" aria-hidden="true"></span><input id="avatarPlaqueText" type="text" autocomplete="off" spellcheck="false" placeholder="例如 TOP 2 或 荣耀之星" aria-describedby="avatarPlaqueTextHint"></label>
      <p id="avatarPlaqueTextHint" class="tool-hint">支持中英文和数字，最多 ${plaqueMaxCharacters} 个字符。置于底板上方的文字可单独移动或加光效。</p>
      <fieldset class="avatar-plaque-fills">
        <legend>文字材质</legend>
        <div>${plaqueFills.map(({ id, name, asset }) => `<button type="button" data-plaque-fill="${id}" aria-pressed="${id === defaultLettering.fill}"><span>${asset ? '<img alt="" loading="lazy">' : 'Aa'}</span>${name}</button>`).join("")}</div>
      </fieldset>
      <div class="avatar-plaque-properties">
        <label>自选字色 <input id="avatarPlaqueColor" type="color" value="${defaultLettering.color}"></label>
        <label>描边颜色 <input id="avatarPlaqueRim" type="color" value="${defaultLettering.rim}"></label>
        <button id="avatarPlaqueNatural" class="avatar-reset" type="button" hidden>恢复材质原色</button>
        <label>字体 <select id="avatarPlaqueFont"><option value="bold">厚重粗体</option><option value="serif">典雅衬线</option></select></label>
        <label class="avatar-plaque-check"><input id="avatarPlaqueEmbossed" type="checkbox" checked> 浮雕</label>
        <button id="avatarPlaqueAlign" class="avatar-reset" type="button" hidden>对齐到底板</button>
      </div>
    </div>
  </div>`;
}

export function mountAvatarPlaque(root, on, libraryURL, { selectedLayer, selectStyle, addText, canAlign, align, changed }) {
  const $ = (id) => root.querySelector(`#avatarPlaque${id}`);
  const fills = [...root.querySelectorAll("[data-plaque-fill]")];
  const styles = [...root.querySelectorAll("[data-plaque-style]")];
  let initialized = false;

  function sync() {
    const layer = selectedLayer();
    const state = layer?.lettering;
    for (const button of styles) button.setAttribute("aria-pressed", String(layer?.asset === button.dataset.plaqueStyle));
    $("Fields").hidden = !state;
    $("Empty").hidden = Boolean(state);
    if (!state) {
      $("Empty").textContent = studioAsset(layer?.asset)?.role === "plaque" ? "当前选中底板。切换到属性可调整大小、位置和动效。" : "选中文字图层后可编辑文字和材质。";
      return;
    }
    if ($("Text").value !== state.text) $("Text").value = state.text;
    $("Count").textContent = `${Array.from(state.text).length}/${plaqueMaxCharacters}`;
    $("Natural").hidden = !state.tint || state.fill === "solid";
    $("Color").value = state.color;
    $("Rim").value = state.rim;
    $("Font").value = state.font;
    $("Embossed").checked = state.embossed;
    $("Align").hidden = !canAlign(layer);
    for (const button of fills) button.setAttribute("aria-pressed", String(button.dataset.plaqueFill === state.fill));
  }

  function edit(update) {
    const layer = selectedLayer();
    if (layer?.asset !== studioTextAsset) return;
    update(layer.lettering);
    changed(layer);
  }

  on($("TextOnly"), "click", addText);
  on($("Align"), "click", align);
  for (const button of styles) on(button, "click", () => selectStyle(button.dataset.plaqueStyle));
  on($("Text"), "input", ({ target }) => edit((state) => { state.text = limitPlaqueText(target.value); }));
  for (const button of fills) on(button, "click", () => edit((state) => {
    const fill = plaqueFills.find(({ id }) => id === button.dataset.plaqueFill);
    state.fill = fill.id;
    state.tint = false;
    if (fill.color) state.color = fill.color;
  }));
  on($("Color"), "input", ({ target }) => edit((state) => {
    state.color = target.value;
    state.tint = state.fill !== "solid";
  }));
  on($("Natural"), "click", () => {
    edit((state) => {
      state.tint = false;
      state.color = plaqueFills.find(({ id }) => id === state.fill).color;
    });
    $("Color").focus();
  });
  for (const [id, key, event, property] of [["Rim", "rim", "input", "value"], ["Font", "font", "change", "value"], ["Embossed", "embossed", "change", "checked"]]) {
    on($(id), event, ({ target }) => edit((state) => { state[key] = target[property]; }));
  }

  return {
    sync,
    open() {
      if (initialized) return;
      initialized = true;
      for (const button of fills) {
        const asset = plaqueFills.find(({ id }) => id === button.dataset.plaqueFill)?.asset;
        if (asset) button.querySelector("img").src = new URL(`${asset}.webp`, libraryURL).href;
      }
      for (const button of styles) button.querySelector("img").src = new URL(`${button.dataset.plaqueStyle}.webp`, libraryURL).href;
    },
  };
}
