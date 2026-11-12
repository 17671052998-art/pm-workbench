const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const path = require("node:path");
const http = require("node:http");
const { chromium } = require("playwright");

async function main() {
  const { archive } = await import("../src/competitor-data.mjs");
  const source = await import("../src/competitor-source.mjs");
  const project = path.resolve(__dirname, "..");
  assert.deepEqual([archive.companies.length, archive.products.length, archive.analyses.length, archive.notes.length, archive.jobs.length, archive.resources.length], [40, 190, 5, 3, 16, 15]);
  assert.deepEqual(archive.companies.map(({ id, logo, ...company }) => company), source.companies.map(({ logo, ...company }) => company));
  assert.deepEqual(archive.jobs.map(({ id, ...job }) => job), source.jobs);
  assert.equal(archive.products.filter((p) => p.name === "WeParty").length, 2, "same-name products belonging to different companies must not be dropped");
  for (const items of [archive.companies, archive.products, archive.jobs, archive.notes, archive.resources, archive.analyses]) assert.equal(new Set(items.map((item) => item.id)).size, items.length);
  for (const item of [...archive.companies, ...archive.notes, ...archive.resources, { image: archive.background.heroImage }]) {
    for (const asset of [item.logo, item.image].filter(Boolean)) { assert.ok(asset.startsWith("./assets/competitors/")); assert.ok((await fs.stat(path.resolve(project, asset))).size > 0); }
  }
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, "http://localhost").pathname;
      if (!pathname.startsWith("/pm-workbench/")) throw new Error("404");
      if (pathname.endsWith("/auth-config.js")) { res.writeHead(200, { "Content-Type": "application/javascript" }); res.end('window.OrbitAuthConfig={mode:"local",apiBase:""};'); return; }
      const file = path.resolve(project, pathname.slice(14) || "index.html");
      if (!file.startsWith(project + path.sep)) throw new Error("404");
      const data = await fs.readFile(file);
      res.writeHead(200, { "Content-Type": ({ ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".png": "image/png", ".webp": "image/webp" })[path.extname(file)] || "application/octet-stream" }); res.end(data);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, acceptDownloads: true });
    const errors = [], writes = [], missing = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => { if (["POST", "PUT", "PATCH", "DELETE"].includes(request.method())) writes.push(request.url()); });
    page.on("response", (response) => { if (response.status() === 404) missing.push(response.url()); });
    await page.addInitScript(() => {
      const create = URL.createObjectURL.bind(URL), revoke = URL.revokeObjectURL.bind(URL);
      window.__archiveCreated = []; window.__archiveRevoked = [];
      URL.createObjectURL = (blob) => { const url = create(blob); window.__archiveCreated.push(url); return url; };
      URL.revokeObjectURL = (url) => { window.__archiveRevoked.push(url); revoke(url); };
    });
    await page.route("https://**/*", (route) => route.abort());
    const url = `http://127.0.0.1:${server.address().port}/pm-workbench/`;
    await page.goto(url);
    assert.equal(await page.locator('[data-page="competitors"]').isVisible(), false);
    await page.locator("#loginUsername").fill("admin"); await page.locator("#loginPassword").fill("admin"); await page.locator("#loginForm").evaluate((form) => form.requestSubmit());
    await page.locator("#appShell").waitFor({ state: "visible" }); await page.locator('[data-page="competitors"]').click();
    assert.equal(await page.locator("#crumbTitle").textContent(), "竞品档案");
    assert.equal(await page.locator('[data-page="competitors"]').evaluate((e) => e.classList.contains("active")), true);
    assert.equal(await page.locator('[role="tab"]').count(), 7);
    assert.match(await page.locator("#caResultCount").textContent(), /40 \/ 40/);
    assert.equal(await page.locator(".ca-table tbody tr").count(), 12);
    await page.screenshot({ path: "/tmp/pm-workbench-competitor-companies.png", fullPage: true });
    await page.locator("#caNext").click(); assert.match(await page.locator("#caPageInfo").textContent(), /2 \/ 4/);
    await page.locator("#caPageSize").selectOption("48"); assert.equal(await page.locator(".ca-table tbody tr").count(), 40);
    await page.locator("#caQuery").fill("yalla"); assert.equal(await page.locator(".ca-table tbody tr").count(), 1);
    await page.locator("[data-ca-open]").click(); assert.match(await page.locator("#caDetailTitle").textContent(), /雅乐集团/);
    assert.equal(await page.locator(".ca-product-chips .ca-tag").count(), 9);
    await page.screenshot({ path: "/tmp/pm-workbench-competitor-detail.png", fullPage: true });
    await page.keyboard.press("Escape"); assert.equal(await page.locator("#caDialog").isVisible(), false);
    assert.equal(await page.locator("[data-ca-open]").evaluate((e) => e === document.activeElement), true);
    await page.locator("#caReset").click(); await page.locator("#caQuery").fill("悦动互联"); assert.equal(await page.locator(".ca-table tbody tr").count(), 1);

    await page.locator("#caTab-products").click(); assert.match(await page.locator("#caResultCount").textContent(), /190 \/ 190/);
    await page.locator("#caQuery").fill("WeParty"); assert.equal(await page.locator(".ca-table tbody tr").count(), 2);
    await page.locator("[data-ca-open]").first().click(); const companyName = await page.locator(".ca-facts dd").first().textContent();
    await page.locator("[data-ca-company]").click(); assert.equal(await page.locator("#caDetailTitle").textContent(), companyName);
    await page.locator("#caDetailClose").click();
    await page.locator("#caTab-products").click(); await page.locator("#caFilter").selectOption("雅乐集团");
    assert.match(await page.locator("#caResultCount").textContent(), /9 \/ 190/);
    await page.locator("#caQuery").fill("no-such-product-zz"); assert.equal(await page.locator(".ca-empty").isVisible(), true);
    await page.locator("[data-ca-reset]").click(); assert.match(await page.locator("#caResultCount").textContent(), /190 \/ 190/);
    await page.locator("#caQuery").fill('<img src=x onerror="throw 1">'); assert.equal(await page.locator(".ca-empty").isVisible(), true);

    await page.locator("#caTab-analyses").click(); assert.equal(await page.locator(".ca-analysis-list article").count(), 5);
    await page.locator("#caQuery").fill("Whisper"); assert.equal(await page.locator(".ca-analysis-list article").count(), 1);
    await page.locator("[data-ca-open]").click(); assert.equal(await page.locator(".ca-detail-copy").textContent(), archive.analyses[4].text);
    assert.match(await page.locator("#caDetail").textContent(), /没有完整正文/); await page.locator("#caDetailClose").click();
    await page.locator("#caTab-notes").click(); assert.equal(await page.locator(".ca-note-grid article").count(), 3);
    await page.waitForFunction(() => [...document.querySelectorAll(".ca-note-grid img")].every((img) => img.complete && img.naturalWidth > 0));
    await page.locator("[data-ca-open]").first().click(); assert.equal(await page.locator(".ca-note-cover").isVisible(), true); await page.keyboard.press("Escape");
    await page.screenshot({ path: "/tmp/pm-workbench-competitor-notes.png", fullPage: true });

    await page.locator("#caTab-jobs").click(); assert.match(await page.locator("#caResultCount").textContent(), /16 \/ 16/);
    await page.locator("#caFilter").selectOption("北京"); assert.equal(await page.locator(".ca-table tbody tr").count(), archive.jobs.filter((j) => j.city === "北京").length);
    await page.locator("#caReset").click(); await page.locator("#caQuery").fill("13K-22K");
    assert.equal(await page.locator(".ca-table tbody tr").count(), 1); await page.locator("[data-ca-open]").click();
    assert.equal(await page.locator(".ca-detail-copy").textContent(), archive.jobs[1].desc); await page.locator("#caDetailClose").click();
    await page.locator("#caTab-resources").click(); await page.locator("#caFilter").selectOption("合作方式"); assert.equal(await page.locator(".ca-resource-grid article").count(), 4);
    await page.locator("#caReset").click(); await page.locator("#caQuery").fill("jsgift.top"); assert.equal(await page.locator(".ca-resource-grid article").count(), 1);
    assert.equal(await page.locator('.ca-resource-grid a[href="https://jsgift.top/"]').getAttribute("rel"), "noopener noreferrer");

    const exportPromise = page.waitForEvent("download"); await page.locator("#caExport").click(); const download = await exportPromise;
    assert.match(download.suggestedFilename(), /竞品档案-繁星出海观察/);
    assert.deepEqual(JSON.parse(await fs.readFile(await download.path(), "utf8")), archive, "export always contains ALL original categories, not just the filtered list");
    await page.locator("#caTab-source").click(); assert.equal(await page.locator("#caFilters").isVisible(), false);
    assert.match(await page.locator("#caContent").textContent(), /40 个公司.*190 个产品.*5 篇分析.*3 篇笔记.*16 条岗位.*15 项/);
    await page.locator("#caTab-source").focus(); await page.keyboard.press("ArrowRight"); assert.equal(await page.locator("#caTab-companies").getAttribute("aria-selected"), "true");
    await page.keyboard.press("End"); assert.equal(await page.locator("#caTab-source").getAttribute("aria-selected"), "true");
    await page.locator('[data-page="tools"]').click(); assert.equal(await page.locator(".tool-card").count(), 5);
    assert.equal(await page.evaluate(() => window.__archiveRevoked.includes(window.__archiveCreated.at(-1))), true);
    await page.locator('[data-page="competitors"]').click(); assert.equal(await page.locator(".ca-table tbody tr").count(), 12);
    // Existing local-mode member fixture verifies this is a normal member module, not admin settings.
    await page.evaluate(() => { localStorage.setItem("orbit-managed-accounts", JSON.stringify([{ username: "reader", enabled: true }])); localStorage.setItem("orbit-authenticated", "reader"); });
    await page.reload(); await page.locator("#appShell").waitFor({ state: "visible" }); await page.locator('[data-page="competitors"]').click();
    assert.match(await page.locator("#caResultCount").textContent(), /40 \/ 40/); assert.equal(await page.locator("#adminSettingsNav").isVisible(), false);
    assert.deepEqual(errors, []); assert.deepEqual(writes, []); assert.deepEqual(missing, []);
    console.log("PASS: exact 40-company/190-product and 16-job migration, complete notes/analyses/resources, local assets, member navigation, search/filter/pagination, safe details, keyboard tabs, complete JSON export and cleanup without cloud writes.");
  } finally { await browser.close(); await new Promise((resolve) => server.close(resolve)); }
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
