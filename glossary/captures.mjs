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
const place = (page, id, { x, y, width, height }) =>
  page.evaluate(
    ({ id, box }) => {
      const mark = document.createElement("div");
      mark.id = id;
      mark.style.cssText = `position: absolute; left: ${box.x}px; top: ${box.y}px; width: ${box.width}px; height: ${box.height}px`;
      document.body.append(mark);
    },
    { id, box: { x, y, width, height } }
  );

// The paragraph is as wide as the page, so mark only its text.
const markDescription = async (page) =>
  place(
    page,
    "description-mark",
    await page.locator("p.italic").evaluate((paragraph) => {
      const range = document.createRange();
      range.selectNodeContents(paragraph);
      return range.getBoundingClientRect().toJSON();
    })
  );

async function markMouselessButtons(page) {
  const load = await page.getByRole("button", { name: "Load from Mouseless" }).boundingBox();
  const save = await page.getByRole("button", { name: "Save to Mouseless" }).boundingBox();
  await place(page, "mouseless-mark", { ...load, width: save.x + save.width - load.x });
}

// The free area beside the primary grid, where nothing covers the pattern.
async function showPattern(page) {
  await showLayout(page, smallLayout);
  await place(page, "pattern-mark", { x: 560, y: 500, width: 680, height: 240 });
}

// Too few letters hide the primary grid. The gap it leaves lies between Level 1 and Subgrid.
async function breakLevel1(page) {
  await page.locator(lettersOf("Level 1")).fill("ASDFG");
  await page.locator(".inline-grid").nth(1).waitFor({ state: "detached" });
  const above = await page.locator(panel("Level 1")).boundingBox();
  const below = await page.locator(panel("Subgrid")).boundingBox();
  const top = above.y + above.height + 12;
  await place(page, "gap-mark", { x: above.x, y: top, width: above.width, height: below.y - 12 - top });
}

async function openFile(page) {
  await openDemoFile(page);
  await holdMessages(page);
  await page.getByRole("button", { name: "Open config.yaml" }).click();
}

async function failToSave(page) {
  await connect(page, { success: false, error: "Failed to save to Mouseless" });
  await holdMessages(page);
  await page.getByRole("button", { name: "Save to Mouseless" }).click();
}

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
const presets = "src/presets.ts";

const buttons = `${toolbar}#<div className="flex flex-wrap items-center gap-2">`;
const location = `${toolbar}#<div className="flex items-center gap-2">`;
const messages = [`${toolbar}#{statusMessage && (`, `${toolbar}#const showStatus =`];
const letters = `${settings}#<input`;
const levelError = [`${settings}#{error && (`, "src/utils/gridGenerator.ts#export function buildLevelGrid"];
const yamlText = "src/utils/yamlConfig.ts#export function generateMouselessGridYaml";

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

  shared: "src/index.css",

  screens: {
    Editor: {
      viewport: { width: 1280, height: 900 },
      prepare: markDescription,
      parts: ["T01", "T02", "T03", "T04", "T05", "S01", "L01", "L02", "L03", "L04"],
    },
    "Whole page, small custom layout": {
      viewport: { width: 1280, height: 1220 },
      prepare: showPattern,
      parts: ["T07", "G01", "G02", "G03"],
    },
    "Too few letters in Level 1": { prepare: breakLevel1, parts: ["L06", "L07", "G04"] },
    "After opening a file": { prepare: openFile, parts: ["S03", "S04"] },
    "Connected to Mouseless, save failed": {
      async prepare(page) {
        await failToSave(page);
        await markMouselessButtons(page);
      },
      parts: ["T06", "S02", "S05"],
    },
    "YAML window": { prepare: openYaml, parts: ["Y01", "Y02", "Y03", "Y04"] },
  },

  captures: {
    T01: {
      source: `${app}#<div className="flex justify-between items-center mb-2">`,
      target: "div:has(> h1)",
      spotlight: true,
      viewport: { width: 800, height: 700 },
    },
    T02: {
      source: `${toolbar}#<div className="mb-6 p-4`,
      target: bar,
      spotlight: true,
      viewport: { width: 800, height: 700 },
    },
    T03: {
      source: [`${toolbar}#<div className="flex items-center gap-3">`, presets],
      target: "div:has(> #preset-select)",
      spotlight: true,
    },
    T04: {
      source: [`${app}#{activePreset && (`, presets],
      target: "#description-mark",
      spotlight: true,
      async prepare(page) {
        await page.locator("#preset-select").selectOption("classic");
        await markDescription(page);
      },
    },
    T05: {
      source: buttons,
      target: "div:has(> button[title^='Copy grid_configs'])",
      spotlight: true,
    },
    T06: {
      source: buttons,
      target: "#mouseless-mark",
      spotlight: true,
      async prepare(page) {
        await connect(page);
        await markMouselessButtons(page);
      },
    },
    T07: {
      source: ["src/index.css#body::before {", "src/logo.svg"],
      target: "#pattern-mark",
      spotlight: true,
      prepare: showPattern,
    },
    S01: { source: location, target: "span:text('Default config location')", spotlight: true },
    S02: {
      source: location,
      target: "div:has(> span:text('Connected to local config'))",
      spotlight: true,
      viewport: { width: 1000, height: 700 },
      prepare: (page) => connect(page),
    },
    S03: {
      source: location,
      target: "div:has(> span:text('Bound to open file'))",
      spotlight: true,
      prepare: openFile,
    },
    S04: {
      source: messages,
      target: "span.text-green-400",
      spotlight: true,
      async prepare(page) {
        await holdMessages(page);
        await page.getByRole("button", { name: "Copy YAML" }).click();
      },
    },
    S05: { source: messages, target: "span.text-red-400", spotlight: true, prepare: failToSave },
    L01: {
      source: [`${settings}#<div className="mb-6 p-4`, `${app}#<div className="grid grid-cols-1`],
      target: panel("Level 1"),
      spotlight: true,
    },
    L02: { source: letters, target: lettersOf("Level 1"), spotlight: true },
    L03: {
      source: "src/components/NumberInput.tsx",
      target: `${panel("Level 1")} div.flex-1:has-text("Columns")`,
      spotlight: true,
    },
    L04: {
      source: `${settings}#{fallbackLetters && !isInheriting && (`,
      target: `${panel("Level 2")} button:text("Clear to inherit")`,
      spotlight: true,
    },
    L05: {
      source: [`${settings}#{isInheriting && (`, letters],
      target: panel("Level 2"),
      spotlight: true,
      // A preset whose Level 2 has no letters of its own.
      prepare: (page) => page.locator("#preset-select").selectOption("position_based_16_9"),
    },
    L06: {
      source: levelError,
      target: `${panel("Level 1")} div.bg-red-600`,
      spotlight: true,
      prepare: (page) => page.locator(lettersOf("Level 1")).fill("ASDFG"),
    },
    L07: {
      source: letters,
      target: lettersOf("Level 1"),
      spotlight: true,
      prepare: (page) => page.locator(lettersOf("Level 1")).focus(),
    },
    G01: {
      source: [grid, `${app}#title="Primary Grid"`],
      target: ".inline-grid >> nth=0",
      spotlight: true,
      prepare: (page) => showLayout(page, smallLayout),
    },
    G02: { source: [grid, `${app}#title="Subgrid"`], target: ".inline-grid >> nth=1", spotlight: true },
    G03: {
      source: grid,
      target: ".inline-grid > div:nth-child(8) >> nth=0",
      spotlight: true,
      prepare: (page) => showLayout(page, smallLayout),
    },
    G04: {
      source: [`${app}#useEffect(() => {`, `${grid}#if (grid.length === 0)`],
      target: "#gap-mark",
      spotlight: true,
      prepare: breakLevel1,
    },
    Y01: { source: `${yaml}#<div className="fixed inset-0`, target: yamlWindow, prepare: openYaml },
    Y02: { source: [`${yaml}#<pre`, yamlText], target: `${yamlWindow} pre`, spotlight: true, prepare: openYaml },
    Y03: { source: `${yaml}#<p className`, target: `${yamlWindow} p`, spotlight: true, prepare: openYaml },
    Y04: {
      source: `${yaml}#<div className="flex justify-end`,
      target: `${yamlWindow} div.justify-end`,
      spotlight: true,
      prepare: openYaml,
    },
    Y05: {
      source: [`${yaml}#<div className="flex justify-end`, `${yaml}#const handleCopy =`],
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

for (const capture of [...Object.values(config.captures), ...Object.values(config.screens)]) {
  const { prepare } = capture;
  capture.prepare = async (page) => {
    await steady(page);
    await prepare?.(page);
  };
}

export default config;
