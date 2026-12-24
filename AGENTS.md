# mouseless-grid-editor

## Commands and checks

- Install locked dependencies: `just setup`.
- Start the development preview: `just run`.
- Run every check: `just check`.

## Interface glossary

- `glossary/` holds the visual glossary of the interface. A code in a request, such as `G03`, names its entry in `glossary/site/entries.js`.
- A change to the interface updates the glossary in the same commit:
  - Changed part: run `just glossary CODE...` to refresh its picture, and correct its text. Match changed files with `source` in `glossary/captures.mjs`.
  - New part worth naming: add an entry and a capture under the next unused code of its group, then photograph it.
  - Removed part: delete its entry, capture and picture, and add its code to `retired`. Never reuse or renumber a code.
