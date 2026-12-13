---
"@biomejs/biome": patch
---

Fixed [#12718](https://github.com/biomejs/biome/issues/12718): [`noUnknownAttribute`](https://biomejs.dev/linter/rules/no-unknown-attribute/) no longer reports `popoverTarget`, `popoverTargetAction` and `onBeforeToggle` when the React version can't be determined from `package.json`.
