# AlzCompanion — Requirements & Plan (presentation)

A slide deck covering AlzCompanion's requirements, its system design and the technical plan for building it. It's plain HTML, CSS and JavaScript, with no framework and no build tools beyond one Python script.

**Live:** https://i-amcoder.github.io/alzcompanion-presentation/

## Controls
| Key | Action |
|---|---|
| → / Space / Page Down | Next slide |
| ← / Page Up | Previous slide |
| Home / End | First / last slide |
| N | Show or hide speaker notes |
| F | Full screen |

Swiping works on phones. To link to one slide, add its number to the URL, e.g. `#slide-12`.
To save the deck as a PDF, use the browser's Print → Save as PDF (one slide per page).

## Files
```
slides/<id>.html   one <section> per slide (speaker notes in <aside>)
deck.json          title, fonts and slide order
assets/deck.css    slide design (colours, type, cards, tables)
assets/app.css     presentation shell (scaling, controls, print)
assets/app.js      navigation, notes, <x-icon> and <x-connector> elements
build.py           joins the slides into index.html
index.html         generated: don't edit by hand
```

## Editing
1. Change a file in `slides/`, or the `order` list in `deck.json`.
2. Run `python build.py`.
3. Open `index.html` in a browser to check it, then commit and push.

Slides are designed on a fixed 1920×1080 canvas and scaled to fit the window.
