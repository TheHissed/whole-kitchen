# Whole Kitchen

A meal planner that installs on an iPhone home screen and works offline.

Ingredients, tickets and goals stay on the device, in the browser's own storage. The app sends nothing anywhere, and this repository holds only its code. "Recipes online" opens a Google search.

`index.html`, `sw.js` and `manifest.webmanifest` start the app, `phone.js` handles installing and updates, and `app.js` is the app, with its food list and sounds.

Nutrition values are from the USDA National Nutrient Database (release 28) and USDA's branded foods list. The typeface is [Gabarito](https://github.com/naipefoundry/gabarito) (SIL Open Font License 1.1, in `font/LICENSE.txt`).
