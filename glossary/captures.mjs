// How to photograph each entry of site/entries.js. `node refresh.mjs --help` lists the commands.

const port = 3197;

// Every capture answers the config API itself, so no real Mouseless file is ever read or written.
const noConfig = { success: true, exists: false, path: "" };
const demoConfig = {
  success: true,
  exists: true,
  path: "/Users/demo/Library/Application Support/Mouseless/configs/config.yaml",
};

const answerConfig = (page, { get = noConfig, post = { success: true } } = {}) =>
  page.route("**/api/config", (route) => route.fulfill({ json: route.request().method() === "POST" ? post : get }));

// Chromium sometimes measures the 14 px text one pixel shorter, which moves labels and the YAML
// window. Each load decides again, so load until the usual measure comes up.
async function steady(page) {
  for (let i = 0; i < 12; i++) {
    await page.locator("#preset-select").waitFor();
    const ascent = await page.evaluate(() => {
      const text = document.createElement("span");
      text.style.cssText = "position: absolute; font-size: 14px; line-height: normal";
      const baseline = document.createElement("i");
      baseline.style.cssText = "display: inline-block; width: 1px; height: 0";
      text.append("x", baseline);
      document.body.append(text);
      const height = baseline.getBoundingClientRect().bottom - text.getBoundingClientRect().top;
      text.remove();
      return height;
    });
    if (ascent !== 12) return;
    await page.reload();
  }
}

async function connect(page, post) {
  await answerConfig(page, { get: demoConfig, post });
  await page.reload();
  await steady(page);
  await page.getByRole("button", { name: "Load from Mouseless" }).waitFor();
}

// A layout small enough to show a whole grid at a readable size.
const smallLayout = {
  level1: { letters: "ASDF GH", columns: 3, rows: 2 },
  level2: { letters: "QWER", columns: 2, rows: 2 },
  subgrid: { letters: "QWERT YUIOP ASDFG HJKL; ZXCVB NM,./", columns: 10, rows: 3 },
};

async function showLayout(page, levels) {
  await page.evaluate((stored) => {
    localStorage.setItem("mouseless-grid-levels", JSON.stringify(stored));
    localStorage.setItem("mouseless-grid-preset-id", "custom");
  }, levels);
  await page.reload();
  await steady(page);
}

// Messages and "Copied" labels disappear on a timer. Without one they stay for the picture.
const holdMessages = (page) =>
  page.evaluate(() => {
    window.setTimeout = () => 0;
  });

// The file picker is a system window, so a made-up file takes its place.
const openDemoFile = (page) =>
  page.evaluate(() => {
    const text = [
      "grid_configs:",
      "- name: demo",
      "  subgrid_dims:",
      "  - 10",
      "  - 3",
      "  subgrid_mouse_action_keys: QWERT YUIOP ASDFG HJKL; ZXCVB NM,./",
      "  grid_defn:",
      "  - keys: ASDFG HJKL;",
      "    num_cells_x: 10",
      "    num_cells_y: 1",
      "  - keys: QWERT YUIOP",
      "    num_cells_x: 2",
      "    num_cells_y: 5",
    ].join("\n");
    window.showOpenFilePicker = async () => [
      { name: "config.yaml", getFile: async () => new File([text], "config.yaml") },
    ];
  });

// Lays an invisible box over a part that no single element covers, for `target`.
const place = (page, { x, y, width, height }) =>
  page.evaluate(
    (box) => {
      const mark = document.createElement("div");
      mark.id = "glossary-mark";
      mark.style.cssText = `position: absolute; left: ${box.x}px; top: ${box.y}px; width: ${box.width}px; height: ${box.height}px`;
      document.body.append(mark);
    },
    { x, y, width, height }
  );

const openYaml = (page) => page.getByRole("button", { name: "View YAML" }).click();

const lettersOf = (label) => `[id="${label}-letters"]`;
const panel = (label) => `div.rounded-lg:has(${lettersOf(label)})`;
const bar = "div.rounded-lg:has(#preset-select)";
const yamlWindow = "div.shadow-2xl";
const app = "src/App.tsx";
const toolbar = "src/components/MouselessBar.tsx";
const settings = "src/components/GridInput.tsx";
const grid = "src/components/GridDisplay.tsx";
const yaml = "src/components/YamlModal.tsx";

const config = {
  url: process.env.GLOSSARY_URL ?? `http://localhost:${port}`,
  // HOME points nowhere, so the server cannot find a real Mouseless configuration either.
  serve: ["env", "HOME=/nonexistent", "NODE_ENV=production", `PORT=${port}`, "bun", "src/index.ts"],
  root: new URL("..", import.meta.url),
  // Media files hold this many pixels for each pixel of `size` in site/entries.js.
  scale: 2,
  viewport: { width: 1280, height: 900 },
  context: { permissions: ["clipboard-read", "clipboard-write"] },
  setup: (page) => answerConfig(page),

  captures: {
    T01: { source: app, target: "div:has(> h1)", spotlight: true, viewport: { width: 800, height: 700 } },
    T02: { source: toolbar, target: bar, spotlight: true, viewport: { width: 800, height: 700 } },
    T03: { source: [toolbar, "src/presets.ts"], target: "div:has(> #preset-select)", spotlight: true },
    T04: {
      source: [app, "src/presets.ts"],
      target: "#glossary-mark",
      spotlight: true,
      async prepare(page) {
        await page.locator("#preset-select").selectOption("classic");
        // The paragraph is as wide as the page, so mark only its text.
        const text = await page.locator("p.italic").evaluate((paragraph) => {
          const range = document.createRange();
          range.selectNodeContents(paragraph);
          return range.getBoundingClientRect().toJSON();
        });
        await place(page, text);
      },
    },
    T05: {
      source: toolbar,
      target: "div:has(> button[title^='Copy grid_configs'])",
      spotlight: true,
    },
    T06: {
      source: toolbar,
      target: "#glossary-mark",
      spotlight: true,
      async prepare(page) {
        await connect(page);
        const load = await page.getByRole("button", { name: "Load from Mouseless" }).boundingBox();
        const save = await page.getByRole("button", { name: "Save to Mouseless" }).boundingBox();
        await place(page, { ...load, width: save.x + save.width - load.x });
      },
    },
    S01: { source: toolbar, target: "span:text('Default config location')", spotlight: true },
    S02: {
      source: toolbar,
      target: "div:has(> span:text('Connected to local config'))",
      spotlight: true,
      viewport: { width: 1000, height: 700 },
      prepare: (page) => connect(page),
    },
    S03: {
      source: toolbar,
      target: "div:has(> span:text('Bound to open file'))",
      spotlight: true,
      async prepare(page) {
        await openDemoFile(page);
        await holdMessages(page);
        await page.getByRole("button", { name: "Open config.yaml" }).click();
      },
    },
    S04: {
      source: toolbar,
      target: "span.text-green-400",
      spotlight: true,
      async prepare(page) {
        await holdMessages(page);
        await page.getByRole("button", { name: "Copy YAML" }).click();
      },
    },
    S05: {
      source: toolbar,
      target: "span.text-red-400",
      spotlight: true,
      async prepare(page) {
        await connect(page, { success: false, error: "Failed to save to Mouseless" });
        await holdMessages(page);
        await page.getByRole("button", { name: "Save to Mouseless" }).click();
      },
    },
    L01: { source: settings, target: panel("Level 1") },
    L02: { source: settings, target: lettersOf("Level 1"), spotlight: true },
    L03: {
      source: "src/components/NumberInput.tsx",
      target: `${panel("Level 1")} div.flex-1:has-text("Columns")`,
      spotlight: true,
    },
    L04: { source: settings, target: `${panel("Level 2")} button:text("Clear to inherit")`, spotlight: true },
    L05: {
      source: settings,
      target: panel("Level 2"),
      // A preset whose Level 2 has no letters of its own.
      prepare: (page) => page.locator("#preset-select").selectOption("position_based_16_9"),
    },
    L06: {
      source: settings,
      target: `${panel("Level 1")} div.bg-red-600`,
      spotlight: true,
      prepare: (page) => page.locator(lettersOf("Level 1")).fill("ASDFG"),
    },
    L07: {
      source: settings,
      target: lettersOf("Level 1"),
      prepare: (page) => page.locator(lettersOf("Level 1")).focus(),
    },
    G01: {
      source: [grid, app],
      target: ".inline-grid >> nth=0",
      prepare: (page) => showLayout(page, smallLayout),
    },
    G02: { source: [grid, app], target: ".inline-grid >> nth=1" },
    G03: {
      source: grid,
      target: ".inline-grid > div:nth-child(8) >> nth=0",
      spotlight: true,
      prepare: (page) => showLayout(page, smallLayout),
    },
    G04: {
      source: [app, grid],
      target: "#glossary-mark",
      spotlight: true,
      async prepare(page) {
        await page.locator(lettersOf("Level 1")).fill("ASDFG");
        await page.locator(".inline-grid").nth(1).waitFor({ state: "detached" });
        // The gap between the Level 1 and Subgrid panels, where the primary grid was.
        const above = await page.locator(panel("Level 1")).boundingBox();
        const below = await page.locator(panel("Subgrid")).boundingBox();
        const top = above.y + above.height + 6;
        await place(page, { x: above.x, y: top, width: above.width, height: below.y - 6 - top });
      },
    },
    Y01: { source: yaml, target: yamlWindow, prepare: openYaml },
    Y02: { source: yaml, target: `${yamlWindow} pre`, spotlight: true, prepare: openYaml },
    Y03: { source: yaml, target: `${yamlWindow} p`, spotlight: true, prepare: openYaml },
    Y04: { source: yaml, target: `${yamlWindow} div.justify-end`, spotlight: true, prepare: openYaml },
    Y05: {
      source: yaml,
      target: `${yamlWindow} button:text("Copied to Clipboard")`,
      spotlight: true,
      async prepare(page) {
        await openYaml(page);
        await holdMessages(page);
        await page.getByRole("button", { name: "Copy to Clipboard" }).click();
      },
    },
  },
};

for (const capture of Object.values(config.captures)) {
  const { prepare } = capture;
  capture.prepare = async (page) => {
    await steady(page);
    await prepare?.(page);
  };
}

export default config;
