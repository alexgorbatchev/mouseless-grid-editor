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
      ["Title size", "The name is the largest text on the page now; it could match the panel titles."],
      ["Position", "The row scrolls away with the page now; it could stay at the top."],
    ],
    keywords: "header heading masthead logo github source link reset default",
  },
  {
    code: "T02",
    name: "Preset bar",
    description:
      "The bordered box under the introduction. It holds the preset menu, the buttons that move YAML in and out, and the status line.",
    adjustments: [
      [
        "Wrapping",
        "In a narrow window the buttons drop below the preset menu now; they could shrink to icons and stay beside it.",
      ],
      ["Position", "The bar scrolls away now; it could stay in view above a tall grid."],
    ],
    keywords: "toolbar sync bar action bar control strip box",
  },
  {
    code: "T03",
    name: "Preset menu",
    description:
      "The Preset drop-down at the left of the preset bar. It fills in all three levels at once, and changes to Custom Configuration as soon as a setting is edited.",
    adjustments: [
      ["Preview", "The list shows only names now; it could add each preset’s grid sizes."],
      ["Custom entry", "Custom Configuration can always be chosen now; it could appear only after an edit."],
    ],
    keywords: "dropdown select picker template classic 16:9 position based columns custom configuration",
  },
  {
    code: "T04",
    name: "Preset description",
    description:
      "The small italic line below the preset bar that explains the chosen preset. It disappears for a custom configuration.",
    adjustments: [
      ["Placement", "It sits below the bar now; it could stand beside the preset menu."],
      ["Custom layouts", "Nothing replaces it for a custom configuration now; a summary of the grid sizes could."],
    ],
    keywords: "info note hint explanation italic caption",
  },
  {
    code: "T05",
    name: "File buttons",
    description:
      "The gray buttons beside the preset menu, or below it in a narrow window, when no Mouseless configuration is found: Copy YAML, View YAML, Open config.yaml and Save to File.",
    adjustments: [
      ["Grouping", "All four stand in one even row now; the two for YAML and the two for files could be set apart."],
      ["Icons", "Three of the four carry a picture now; all of them could, or none."],
    ],
    keywords: "actions import export download upload open save copy",
  },
  {
    code: "T06",
    name: "Mouseless buttons",
    description:
      "The green Load from Mouseless and amber Save to Mouseless buttons. They replace Open config.yaml and Save to File when the editor runs locally and finds a Mouseless configuration.",
    adjustments: [
      ["Order", "They follow Copy YAML and View YAML now; they could come first."],
      ["Emphasis", "Both are tinted equally now; Save to Mouseless alone could stand out."],
    ],
    keywords: "sync apply write local api green amber orange yellow",
  },
  {
    code: "T07",
    name: "Background pattern",
    description:
      "The faint, tilted rows of smiling dumplings behind the whole page. They stay in place while the page scrolls.",
    adjustments: [
      ["Strength", "The dumplings are barely visible now; they could be clearer, or gone."],
      ["Size", "A few large dumplings fill the window now; many small ones could."],
    ],
    keywords: "wallpaper texture backdrop dumpling bun logo mascot illustration",
  },
  {
    code: "S01",
    name: "Default location",
    description:
      "The left of the status line when nothing is connected. It says where Mouseless normally keeps its configuration.",
    adjustments: [
      ["Location shown", "It always names the macOS folder now; it could follow the visitor’s system."],
      ["Copying", "The path is plain text now; a click could copy it."],
    ],
    keywords: "path hint config footer macos library",
  },
  {
    code: "S02",
    name: "Connected line",
    description:
      "A green dot and the path of the Mouseless configuration in use. It appears when the editor runs locally and finds that file.",
    adjustments: [
      ["Path length", "The whole path shows now; the middle could be shortened."],
      ["Mark", "A small dot shows the connection now; the whole line could be tinted."],
    ],
    keywords: "connection indicator badge online local config green dot",
  },
  {
    code: "S03",
    name: "Open file line",
    description:
      "A blue dot and a file name. It appears after a file is chosen with Open config.yaml in a browser that can save back to it.",
    adjustments: [
      ["Closing", "Only a reload or another file lets go of it now; a ✕ beside the name could."],
      ["Unsaved edits", "It looks the same after an edit now; the dot could change until the file is saved."],
    ],
    keywords: "bound file handle blue dot linked document",
  },
  {
    code: "S04",
    name: "Success message",
    description:
      "Green text at the right of the status line that confirms copying, loading or saving. It disappears after four seconds.",
    adjustments: [
      ["Duration", "It leaves after a few seconds now; it could stay until the next action."],
      [
        "Placement",
        "It appears below the buttons at the far right now; it could float at the bottom of the window, where it shows after scrolling.",
      ],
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
      ["Duration", "It leaves as quickly as a success message now; it could stay until dismissed."],
      ["Prominence", "It is one small line of text now; it could be a filled box like a level error."],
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
      ["Arrangement", "Level 1 and Level 2 share a row in a wide window now; all three levels could."],
      ["Folding", "Every panel is always open now; each could fold to its title."],
    ],
    keywords: "card form section settings level 1 level 2 subgrid box",
  },
  {
    code: "L02",
    name: "Letters field",
    description:
      "The wide text field with the keys of a level, in the order they fill the grid. Spaces only separate groups for reading.",
    adjustments: [
      ["Height", "One line scrolls sideways when the keys don’t fit now; it could grow to several lines."],
      ["Key display", "Keys are plain text now; each could be drawn as a small key."],
    ],
    keywords: "input keys characters sequence text box",
  },
  {
    code: "L03",
    name: "Count field",
    description:
      "A number for the columns or rows of a level, with ▼ and ▲ buttons that change it by one. It never goes below one.",
    adjustments: [
      [
        "Buttons",
        "▼ and ▲ stand side by side after the number now; they could be stacked, or placed on either side of it.",
      ],
      ["Width", "The number stretches across half the panel now; it could be just wide enough for two digits."],
    ],
    keywords: "stepper spinner number input columns rows arrows increment decrement",
  },
  {
    code: "L04",
    name: "Clear link",
    description:
      "The small underlined Clear to inherit Level 1 above the letters of Level 2 and Subgrid. It empties the field so that the level uses Level 1’s keys.",
    adjustments: [
      ["Placement", "It sits above the field’s right end now; it could be a button inside the field."],
      ["Undo", "The old letters are gone after a click now; the link could offer to bring them back."],
    ],
    keywords: "reset empty inherit button underline",
  },
  {
    code: "L05",
    name: "Inheriting panel",
    description:
      "A level panel whose letters are empty. A blue Inheriting Level 1 keys label appears at the top right, and the field gets a dashed border and a hint with Level 1’s keys.",
    adjustments: [
      ["Keys shown", "The hint cuts Level 1’s keys short now; it could show all of them."],
      ["Label placement", "The label stands across from the title now; it could sit beside the letters it describes."],
    ],
    keywords: "inherited fallback badge pill tag dashed placeholder empty",
  },
  {
    code: "L06",
    name: "Level error",
    description:
      "The solid red box at the bottom of a level panel, shown when its letters are too few or repeated. It gives the exact reason.",
    adjustments: [
      ["Placement", "It comes last in the panel, below the counts now; it could sit directly under the letters."],
      ["Weight", "The box is filled now; it could be an outline with colored text."],
    ],
    keywords: "validation warning invalid duplicate missing letters red alert",
  },
  {
    code: "L07",
    name: "Focused field",
    description:
      "The purple border around the field that is being typed in. Letters, counts and the preset menu share it.",
    adjustments: [
      ["Strength", "Only the thin border changes now; a glow around the field could make it easier to find."],
    ],
    keywords: "focus ring active selected outline highlight",
  },
  {
    code: "G01",
    name: "Primary grid",
    description:
      "The large preview that combines Level 1 and Level 2. Each cell shows the two keys that reach that part of the screen.",
    adjustments: [
      ["Cell size", "Cells have a fixed size now, so a large grid runs past the window; they could shrink to fit."],
      [
        "Level 1 borders",
        "Every line has the same weight now; the blocks that share a first key could get heavier edges.",
      ],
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
      ["Placement", "It stands below its settings now; it could sit beside them."],
      [
        "Scale",
        "Its cells are square and half as wide as those of the primary grid now; it could be drawn to fit inside one of them.",
      ],
    ],
    keywords: "sub grid second fine precision small table",
  },
  {
    code: "G03",
    name: "Key cell",
    description:
      "One dark rectangle of a grid with its keys in the middle. In the primary grid the first key comes from Level 1 and the second from Level 2.",
    adjustments: [
      ["Key emphasis", "Both keys look alike now; the first could be brighter than the second."],
      ["Hover", "Nothing happens under the pointer now; the cell could light up with its Level 1 block."],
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
      ["Replacement", "The gap stays empty now; the last valid grid could remain, dimmed."],
      ["Explanation", "Only the panel with the error says why now; the gap could repeat the reason."],
    ],
    keywords: "missing blank empty no preview gone error state",
  },
  {
    code: "Y01",
    name: "YAML window",
    description:
      "The window that View YAML opens over the dimmed page, with the configuration ready to paste into Mouseless. Focus moves to ✕. Press Escape or activate ✕ to return to View YAML.",
    adjustments: [
      ["Closing", "Clicking the dimmed page leaves the window open now. It could close the window too."],
      ["Form", "It covers the page now; it could be a panel at the side, next to the grid."],
    ],
    keywords: "modal dialog popup overlay backdrop export",
  },
  {
    code: "Y02",
    name: "YAML code",
    description:
      "The black box of green text with the generated configuration. One click selects all of it, and it scrolls when it is too long.",
    adjustments: [
      ["Height", "Long code scrolls inside the box now; the window could grow to show all of it."],
      ["Highlighting", "All text has one color now; names and values could differ."],
    ],
    keywords: "code block snippet pre output terminal grid_configs",
  },
  {
    code: "Y03",
    name: "Paste hint",
    description:
      "The text above the YAML code explains how to replace the grid_configs section or add it at the top level of config.yaml. Narrow windows also show how to read long lines.",
    adjustments: [
      ["Placement", "It stands above the code now; it could follow it, next to the buttons."],
      ["Detail", "It names the file and section now; it could also say where the file is."],
    ],
    keywords: "instructions help explanation text config.yaml",
  },
  {
    code: "Y04",
    name: "YAML buttons",
    description:
      "The two buttons at the bottom right of the YAML window: Download .yaml in gray and Copy to Clipboard in purple.",
    adjustments: [
      ["Placement", "Both sit below the code now; copying could be a button in the corner of the code."],
      ["Emphasis", "Only copying is filled now; both could carry the same weight."],
    ],
    keywords: "download copy clipboard footer actions",
  },
  {
    code: "Y05",
    name: "Copied button",
    description:
      "The purple button after it is pressed: it reads ✓ Copied to Clipboard for two seconds, then changes back.",
    adjustments: [
      ["Duration", "The label returns after a moment now; it could stay until the window closes."],
      ["Width", "The button grows with the longer label now; it could keep its size."],
    ],
    keywords: "confirmation feedback success tick clipboard",
    note: "Held in place",
  },
];
