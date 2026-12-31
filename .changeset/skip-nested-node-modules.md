---
'@endo/compartment-mapper': patch
---

`mapNodeModules` no longer looks for packages in `node_modules/node_modules`. Like Node.js, it now skips ancestor directories that are themselves named `node_modules`, so a package there can't take the place of the one in the parent `node_modules`. Fixes #3384.
