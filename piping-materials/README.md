# PipeWise

[Open the piping materials course](https://zixxx-9799.github.io/Live-Clock/piping-materials/)

Start with the labelled joint in lesson 1. Complete two questions per lesson or use [Practice](https://zixxx-9799.github.io/Live-Clock/piping-materials/#practice) to review specific skills. The [reference library](https://zixxx-9799.github.io/Live-Clock/piping-materials/#reference) includes links to standards publishers and supporting guides.

The examples teach document reading. They do not establish a material selection, a pressure limit or an approved purchase description. Use the contract editions and the authorised engineering review for real work.

## Updating the course

The source of the published course is this folder on the main branch. Keep future changes here so GitHub Pages publishes them to the same link. The clock at the repository root is independent. No package installation, separate build or manual file upload is needed.

| File | Contents |
| --- | --- |
| course.js | Ordered chapters, lessons and two checks per lesson |
| reference.js | Source URLs, standards, further reading and definitions |
| practice.js | Markings, comparison tables, practical exercises and quiz questions |
| tools.js | Exercise logic and the final assessment |
| app.js | Navigation, search, lesson controls and browser storage |
| style.css | Layout and responsive styles |
| assets | Original teaching diagrams, icon, Inter subsets and the font licence |

Review changed statements against the listed publisher sources. Update the displayed review date and any related exercises together. Bump the version query on the styles and scripts in index.html with each release so returning learners fetch the new files together. Keep lesson and reference indices stable when possible, since bookmarks and progress use these indices. Update the test counts and chapter totals if adding material. The current release has 6 chapters, 18 lessons, 53 reference entries, 35 terms and 12 final questions.

For local testing, serve the repository root with `python3 -m http.server 8000` and open [the course](http://localhost:8000/piping-materials/) or [the checks](http://localhost:8000/piping-materials/tests/). Select **Run checks**. The checks use an isolated storage key and exercise layout, lessons, search, practical examples and progress in a same-origin frame.

After publishing, confirm that the Pages deployment succeeded and run the [published checks](https://zixxx-9799.github.io/Live-Clock/piping-materials/tests/). Verify the public link and the diagrams. Standards and editions receive human review when the course is revised. There is no automatic feed of new editions.

