---
'@endo/compartment-mapper': patch
---

A module specifier with a query or a fragment, such as `./config.mjs?v=1.0` or `./helper.cjs#init`, now gets its language from the file extension. The query or fragment was read as part of the extension, so importing the module failed with "no parser configured". Fixes #3385.
