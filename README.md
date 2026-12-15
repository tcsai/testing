# Research Infrastructure Calculator

A one-page calculator that estimates a research project's infrastructure costs for grant applications. GitHub Pages serves it from the root of `main`.

## Editing the text

All text on the page is in [`_data/text.yml`](_data/text.yml): headings, questions, hints, units, notes, cost lines and messages. Each text follows a name and a colon, for example `label: Project duration`. The notes at the top of the file explain when a text needs double quotes, the placeholders such as `{years}`, and where you can use links.

The quickest way to edit is on GitHub itself: open `_data/text.yml`, click the pencil icon, change the text, and commit the change to `main`. GitHub Pages rebuilds the page within a minute or two. If an edit breaks the file, for example through a missing quote or a tab instead of spaces, the rebuild fails and the live page stays as it was. The repository's Actions tab then shows the error and the line it is on.

Opening `index.html` directly in a browser shows template code instead of the text, because GitHub Pages fills the text in when it builds the site. To preview an edit before publishing, install [Jekyll](https://jekyllrb.com/docs/installation/) and run `jekyll serve` in this folder, then open http://localhost:4000.

## Changing prices or calculations

Default prices (`DEFAULT_RATES`), the example answers and the cost formulas (`SERVICES`) are in the script in `index.html`. [`_config.yml`](_config.yml) makes the build stop if `index.html` refers to a text that `_data/text.yml` lacks.
