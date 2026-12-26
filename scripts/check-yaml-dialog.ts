import assert from "node:assert/strict";
import { chromium } from "playwright";
import index from "../src/index.html";

using server = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  development: false,
  routes: {
    "/": index,
    "/api/config": () => Response.json({ success: true, exists: false, path: "" }),
  },
});

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(server.url.href);
  const view = page.getByRole("button", { name: "View YAML" });
  const close = page.getByRole("button", { name: "Close", exact: true });
  await view.focus();
  for (const dismiss of ["Escape", "Enter"]) {
    await page.keyboard.press("Enter");
    await close.waitFor();
    assert(await close.evaluate((button) => button.matches(":focus-visible")), "Close should receive keyboard focus");
    assert(
      await page
        .getByRole("dialog", { name: "Mouseless grid_configs YAML" })
        .evaluate((dialog) => dialog.matches(":modal"))
    );
    await page.keyboard.press("Tab");
    assert(await page.evaluate(() => document.activeElement?.closest("dialog")?.matches(":modal")));
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press(dismiss);
    await close.waitFor({ state: "hidden" });
    assert(await view.evaluate((button) => button.matches(":focus-visible")), "View YAML should regain keyboard focus");
  }
} finally {
  await browser.close();
}
