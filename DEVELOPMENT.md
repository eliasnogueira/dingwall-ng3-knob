# Building the site and printable model

Run `node build.cjs --check` from the project root to compare the generated STL and configurator with the distributed files. No npm packages are required.

Edit [the geometry](src/geometry.js) or [the interface](src/layout.html), then run `node build.cjs` to replace the local STL and HTML. The 3MF, illustrations and PDF document the tested version. Export a separate 3MF from your slicer if you change the geometry. To refresh the documentation pages from Markdown, run `python3 docs/build.py` with Pandoc installed.

## Deployment

Every push to main runs the Pages workflow. Choose GitHub Actions under Settings → Pages → Source. The workflow also supports manual runs from main.
