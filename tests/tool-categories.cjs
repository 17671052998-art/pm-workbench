const assert = require("node:assert/strict");

module.exports = async function testToolCategories(page) {
  const tabs = page.locator("[data-tool-tab]");
  assert.deepEqual(await tabs.evaluateAll((items) => items.map((item) => item.firstChild.textContent)), ["产品", "设计", "开发", "运营"]);
  assert.deepEqual(await page.locator("[data-tool-count]").allTextContents(), ["1", "7", "0", "0"]);
  const designCards = ["avatarToolOpen", "rideToolOpen", "bubbleToolOpen", "gifToolOpen", "bgToolOpen", "designToolOpen", "wmToolOpen"];
  async function checkCategory(id, cards) {
    assert.equal(await page.locator(`#toolTab-${id}`).getAttribute("aria-selected"), "true");
    assert.equal(await page.locator('[data-tool-tab][aria-selected="true"]').count(), 1);
    assert.equal(await page.locator('[data-tool-tab][tabindex="0"]').count(), 1);
    assert.equal(await page.locator("#toolCategoryPanel").getAttribute("aria-labelledby"), `toolTab-${id}`);
    assert.deepEqual(await page.locator(".tool-card:visible").evaluateAll((items) => items.map((item) => item.id)), cards);
    assert.equal(await page.locator("#toolCategorySummary").textContent(), `${cards.length} 个工具 · 共 8 个工具`);
    assert.equal(await page.locator("#toolCategoryEmpty").isVisible(), cards.length === 0);
  }
  await checkCategory("product", ["axureToolOpen"]);
  await page.screenshot({ path: "/tmp/pm-workbench-tool-product.png", fullPage: true });
  await page.locator("#toolTab-design").click();
  await checkCategory("design", designCards);
  await page.screenshot({ path: "/tmp/pm-workbench-tool-design.png", fullPage: true });
  for (const [open, back] of [["gifToolOpen", "gifToolBack"], ["bgToolOpen", "bgToolBack"], ["designToolOpen", "designToolBack"], ["wmToolOpen", "wmBack"]]) {
    await page.locator(`#${open}`).click();
    assert.equal(await page.locator("#toolCatalog").isVisible(), false);
    await page.locator(`#${back}`).click();
    await checkCategory("design", designCards);
    assert.equal(await page.evaluate(() => document.activeElement.id), open);
  }
  await page.locator("#toolTab-development").click();
  await checkCategory("development", []);
  assert.equal(await page.locator("#toolCategoryEmptyTitle").textContent(), "暂无开发工具");
  await page.screenshot({ path: "/tmp/pm-workbench-tool-development.png", fullPage: true });
  await page.locator("#toolTab-operations").click();
  await checkCategory("operations", []);
  assert.equal(await page.locator("#toolCategoryEmptyTitle").textContent(), "暂无运营工具");
  for (const [key, id, cards] of [
    ["ArrowRight", "product", ["axureToolOpen"]],
    ["ArrowLeft", "operations", []],
    ["Home", "product", ["axureToolOpen"]],
    ["End", "operations", []],
  ]) {
    await page.locator('[data-tool-tab][aria-selected="true"]').focus();
    await page.keyboard.press(key);
    await checkCategory(id, cards);
    assert.equal(await page.evaluate(() => document.activeElement.id), `toolTab-${id}`);
  }
  await page.locator("#toolTab-design").click();
  await page.setViewportSize({ width: 1280, height: 900 });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('[data-page="dashboard"]').click();
  await page.locator('[data-page="tools"]').click();
  await checkCategory("product", ["axureToolOpen"]);
  console.log("PASS: four toolbox categories, real counts, empty state, keyboard navigation, category-preserving tool returns and clean remount.");
};
