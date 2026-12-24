// Codes are permanent. Requests, links and media files all refer to them.
export const title = "Mouseless Grid Editor Glossary";
export const intro =
  "Use a name or code to ask for changes, like “Make G03 larger.” Each example lists what you can adjust.";
export const app = { name: "Mouseless Grid Editor", href: "https://alexgorbatchev.github.io/mouseless-grid-editor/" };

// The part of the interface each example shows, in CSS pixels.
export const size = { width: 480, height: 288 };

// The first letter of each code selects its group.
export const groups = { T: "Top of the page", S: "Status line", L: "Level settings", G: "Grids", Y: "YAML window" };

// Codes of removed entries. Never give one to something else.
export const retired = [];

export const entries = [
  {
    code: "T01",
    name: "Title row",
    description:
      "The first row of the page: the application’s name on the left, the GitHub button and the purple Reset to Default button on the right.",
    adjustments: [
      ["Title size", "How much the name dominates the top of the page."],
      ["Button emphasis", "How strongly Reset to Default stands out from the GitHub button."],
    ],
    keywords: "header heading masthead logo github source link reset default",
  },
  {
    code: "T02",
    name: "Preset bar",
    description:
      "The bordered box under the introduction. It holds the preset menu, the buttons that move YAML in and out, and the status line.",
    adjustments: [
      ["Padding", "The space between the border and the controls."],
      ["Wrapping", "Whether the buttons share a row with the preset menu or drop below it."],
    ],
    keywords: "toolbar sync bar action bar control strip box",
  },
  {
    code: "T03",
    name: "Preset menu",
    description:
      "The Preset drop-down at the left of the preset bar. It fills in all three levels at once, and changes to Custom Configuration as soon as a setting is edited.",
    adjustments: [
      ["Width", "How much of a long preset name fits."],
      ["Order", "Which preset comes first in the list."],
    ],
    keywords: "dropdown select picker template classic 16:9 position based columns custom configuration",
  },
  {
    code: "T04",
    name: "Preset description",
    description:
      "The small italic line below the preset bar that explains the chosen preset. It disappears for a custom configuration.",
    adjustments: [
      ["Text size", "How easily it reads beside the controls."],
      ["Wording", "What each preset says about itself."],
    ],
    keywords: "info note hint explanation italic caption",
  },
  {
    code: "T05",
    name: "File buttons",
    description:
      "The gray buttons beside the preset menu, or below it in a narrow window, when no Mouseless configuration is found: Copy YAML, View YAML, Open config.yaml and Save to File.",
    adjustments: [
      ["Order", "Which action comes first."],
      ["Icons", "Whether each button carries an emoji beside its label."],
    ],
    keywords: "actions import export download upload open save copy",
  },
  {
    code: "T06",
    name: "Mouseless buttons",
    description:
      "The green Load from Mouseless and amber Save to Mouseless buttons. They replace Open config.yaml and Save to File when the editor runs locally and finds a Mouseless configuration.",
    adjustments: [
      ["Colors", "How clearly loading and saving are told apart."],
      ["Placement", "How far they sit from the Copy YAML and View YAML buttons."],
    ],
    keywords: "sync apply write local api green amber orange yellow",
  },
  {
    code: "S01",
    name: "Default location",
    description:
      "The left of the status line when nothing is connected. It says where Mouseless normally keeps its configuration.",
    adjustments: [
      ["Text size", "How prominent the path is."],
      ["Path shown", "Which operating system’s location it names."],
    ],
    keywords: "path hint config footer macos library",
  },
  {
    code: "S02",
    name: "Connected line",
    description:
      "A green dot and the path of the Mouseless configuration in use. It appears when the editor runs locally and finds that file.",
    adjustments: [
      ["Dot", "The size and color of the connection mark."],
      ["Path length", "Whether a long path is shown whole or shortened."],
    ],
    keywords: "connection indicator badge online local config green dot",
  },
  {
    code: "S03",
    name: "Open file line",
    description:
      "A blue dot and a file name. It appears after a file is chosen with Open config.yaml in a browser that can save back to it.",
    adjustments: [
      ["Dot", "The size and color that set it apart from a connected configuration."],
      ["Wording", "How it says that saving goes back to this file."],
    ],
    keywords: "bound file handle blue dot linked document",
  },
  {
    code: "S04",
    name: "Success message",
    description:
      "Green text at the right of the status line that confirms copying, loading or saving. It disappears after four seconds.",
    adjustments: [
      ["Duration", "How long the message stays."],
      ["Placement", "How close it appears to the button that was pressed."],
    ],
    keywords: "toast notification confirmation feedback copied saved loaded",
    note: "Held in place",
  },
  {
    code: "S05",
    name: "Failure message",
    description:
      "Red text in the same place as a success message, saying what went wrong with copying, loading or saving. It also disappears after four seconds.",
    adjustments: [
      ["Duration", "How long there is to read the reason."],
      ["Emphasis", "How strongly it draws attention."],
    ],
    keywords: "error toast notification problem warning red",
    note: "Held in place",
  },
  {
    code: "L01",
    name: "Level panel",
    description:
      "The dark box with the settings of one level: its letters, columns and rows. Level 1 and Level 2 sit side by side above the primary grid; Subgrid has its own below it.",
    adjustments: [
      ["Padding", "The space around the fields."],
      ["Arrangement", "Whether the panels sit side by side or stacked."],
    ],
    keywords: "card form section settings level 1 level 2 subgrid box",
  },
  {
    code: "L02",
    name: "Letters field",
    description:
      "The wide text field with the keys of a level, in the order they fill the grid. Spaces only separate groups for reading.",
    adjustments: [
      ["Text size", "How many keys fit without scrolling."],
      ["Letter spacing", "How easily single keys are told apart."],
    ],
    keywords: "input keys characters sequence text box",
  },
  {
    code: "L03",
    name: "Count field",
    description:
      "A number for the columns or rows of a level, with ▼ and ▲ buttons that change it by one. It never goes below one.",
    adjustments: [
      ["Button size", "How easily ▼ and ▲ are hit."],
      ["Width", "How much of the panel the number takes."],
    ],
    keywords: "stepper spinner number input columns rows arrows increment decrement",
  },
  {
    code: "L04",
    name: "Clear link",
    description:
      "The small underlined Clear to inherit Level 1 above the letters of Level 2 and Subgrid. It empties the field so that the level uses Level 1’s keys.",
    adjustments: [
      ["Contrast", "How visible it is beside the field’s label."],
      ["Wording", "How it explains what clearing does."],
    ],
    keywords: "reset empty inherit button underline",
  },
  {
    code: "L05",
    name: "Inheriting panel",
    description:
      "A level panel whose letters are empty. A blue Inheriting Level 1 keys label appears at the top right, and the field gets a dashed border and a hint with Level 1’s keys.",
    adjustments: [
      ["Label color", "How much the state stands out."],
      ["Hint length", "How many of Level 1’s keys the empty field shows."],
    ],
    keywords: "inherited fallback badge pill tag dashed placeholder empty",
  },
  {
    code: "L06",
    name: "Level error",
    description:
      "The solid red box at the bottom of a level panel, shown when its letters are too few or repeated. It gives the exact reason.",
    adjustments: [
      ["Color", "How alarming it looks."],
      ["Placement", "Whether it sits below the counts or next to the letters."],
    ],
    keywords: "validation warning invalid duplicate missing letters red alert",
  },
  {
    code: "L07",
    name: "Focused field",
    description:
      "The purple border around the field that is being typed in. Letters, counts and the preset menu share it.",
    adjustments: [
      ["Border color", "How clearly the active field shows."],
      ["Border width", "How heavy the outline is."],
    ],
    keywords: "focus ring active selected outline highlight",
  },
  {
    code: "G01",
    name: "Primary grid",
    description:
      "The large preview that combines Level 1 and Level 2. Each cell shows the two keys that reach that part of the screen.",
    adjustments: [
      ["Cell size", "How much of the grid fits in the window."],
      ["Outer border", "The weight and color of the purple frame."],
    ],
    keywords: "main grid preview combined composite level 1 level 2 table board",
    note: "Small custom layout",
  },
  {
    code: "G02",
    name: "Subgrid preview",
    description:
      "The smaller preview at the bottom of the page. It shows the single keys that refine a position inside one cell of the primary grid.",
    adjustments: [
      ["Cell size", "How large each key is drawn."],
      ["Placement", "How far it sits from the Subgrid settings."],
    ],
    keywords: "sub grid second fine precision small table",
  },
  {
    code: "G03",
    name: "Key cell",
    description:
      "One dark rectangle of a grid with its keys in the middle. In the primary grid the first key comes from Level 1 and the second from Level 2.",
    adjustments: [
      ["Text size", "How readable the keys are."],
      ["Cell lines", "The color of the thin lines between cells."],
    ],
    keywords: "square box tile letter pair combination label",
    note: "Small custom layout",
  },
  {
    code: "G04",
    name: "Hidden grid",
    description:
      "The empty space where a grid would be. While a level has an error, the grid that depends on it disappears together with its title.",
    adjustments: [
      ["Replacement", "What fills the gap, such as the last valid grid."],
      ["Spacing", "How much empty space remains."],
    ],
    keywords: "missing blank empty no preview gone error state",
  },
  {
    code: "Y01",
    name: "YAML window",
    description:
      "The window that View YAML opens over the dimmed page, with the configuration ready to paste into Mouseless. ✕ closes it.",
    adjustments: [
      ["Width", "How much of a line fits before it scrolls."],
      ["Dimming", "How dark the page behind it becomes."],
    ],
    keywords: "modal dialog popup overlay backdrop export",
  },
  {
    code: "Y02",
    name: "YAML code",
    description:
      "The black box of green text with the generated configuration. One click selects all of it, and it scrolls when it is too long.",
    adjustments: [
      ["Height", "How much shows before it scrolls."],
      ["Text color", "How it is set apart from the rest of the window."],
    ],
    keywords: "code block snippet pre output terminal grid_configs",
  },
  {
    code: "Y03",
    name: "Paste hint",
    description:
      "The line above the YAML code that says where in config.yaml it belongs, with file and section names in blue.",
    adjustments: [
      ["Wording", "How exactly it describes the place to paste."],
      ["Name color", "How much the file and section names stand out."],
    ],
    keywords: "instructions help explanation text config.yaml",
  },
  {
    code: "Y04",
    name: "YAML buttons",
    description:
      "The two buttons at the bottom right of the YAML window: Download .yaml in gray and Copy to Clipboard in purple.",
    adjustments: [
      ["Emphasis", "Which of the two looks like the main action."],
      ["Order", "Which one sits at the corner."],
    ],
    keywords: "download copy clipboard footer actions",
  },
  {
    code: "Y05",
    name: "Copied button",
    description:
      "The purple button after it is pressed: it reads ✓ Copied to Clipboard for two seconds, then changes back.",
    adjustments: [
      ["Duration", "How long the confirmation stays."],
      ["Color", "Whether success gets a color of its own."],
    ],
    keywords: "confirmation feedback success tick clipboard",
    note: "Held in place",
  },
];

export function matches(entry, query, group = "") {
  if (!entry.code.startsWith(group)) return false;
  const { code, name, description, adjustments, keywords = "" } = entry;
  const text = normalize([code, groups[code[0]], name, description, ...adjustments.flat(), keywords].join(" "));
  return normalize(query)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

function normalize(text) {
  return text.toLowerCase().replaceAll(/[#-]/g, " ").trim();
}
