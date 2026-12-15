# Research Infrastructure Calculator

A one-page calculator that estimates a research project's infrastructure costs for grant applications. GitHub Pages serves it from the root of `main`.

## Editing the text

All text on the page is in [`text.js`](text.js): headings, questions, hints, units, notes, cost lines and messages. Edit the text between the double quotes, save, and reload the page. The instructions at the top of `text.js` explain placeholders such as `{years}` and where you can use links.

The quickest way to edit is on GitHub itself: open `text.js`, click the pencil icon, change the text, and commit the change to `main`. The live page updates within a minute or two. Keep the double quotes around each text and the comma after it. If the page then shows a message about `text.js` or a name in [square brackets], a quote, comma or text has gone missing.

To check an edit before publishing, download `index.html` and `text.js` into the same folder and open `index.html` in a browser.

## Changing prices or calculations

Default prices (`DEFAULT_RATES`), the example answers and the cost formulas (`SERVICES`) are in the script in `index.html`.
