# Push-on selector knob for the Dingwall® NG3

A short lever makes it easier to feel which pickup position is selected. The knob presses onto the existing split shaft. The switch inside the bass still controls the pickup positions.

![Selector knob and spline socket in print orientation](docs/views-v1.png)

**[View the knob in 3D](https://eliasnogueira.github.io/dingwall-ng3-knob/)** · [Download STL](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.stl) · [Download 3MF](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.3mf) · [AI prompt for your printer](docs/PROMPT.md)

## Print your own

1. [View the knob in 3D](https://eliasnogueira.github.io/dingwall-ng3-knob/). Drag to rotate it and select **Socket** to inspect the splines. You can adjust the model in your browser without downloading the repository.
2. Check your shaft and the space around the selector against the [technical drawing](https://eliasnogueira.github.io/dingwall-ng3-knob/docs/drawing.html). Print page 2 of the [A4 guide](docs/print-guide.pdf) at 100% and check the 50 mm scale bar.
3. For the tested fit, download either the [STL](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.stl) or [3MF](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.3mf). For a custom fit, use **Download knob STL** in the viewer. Slice at 100% with the socket facing up.
4. If your printer, material or shaft differs, download the three fit tests from the viewer. Start with the one-notch sample. Try a tighter size only if the previous one is loose. Stop if it binds.
5. Print the matching knob using the same profile. Align the lever before pressing it on. Check clearance throughout the switch travel.

> **Test note:** I printed and tested this knob on a Bambu Lab A1.

## Adapt the knob to your printer

[Open the AI prompt](https://eliasnogueira.github.io/dingwall-ng3-knob/docs/prompt.html) or [copy it from GitHub](docs/PROMPT.md). Fill in your printer, material and shaft measurements. Attach the [tested STL](models/NG3-v1-Knob.stl) and [geometry source](src/geometry.js) so the model can be adapted to your setup.

## How we found the right fit

Our first design assumed a smooth shaft and a set screw. Removing the stock knob from a five-string Dingwall® NG3 Adam “Nolly” Getgood Signature revealed a split, splined shaft. We measured 5.8 mm across the ridges and estimated 18 splines from a photo of the original socket.

The closest control was 22.4 mm from the shaft center. We shortened the lever from 23 to 20.5 mm and printed three socket sizes. **Fit 2 held firmly without play on the reference bass.** Both model files contain this version.

![Top view and spline dimensions in millimeters](docs/knob-v1.svg)

## Project files

| Resource | Links |
| --- | --- |
| v1 print files | [STL](models/NG3-v1-Knob.stl) · [3MF](models/NG3-v1-Knob.3mf) |
| Drawing and template | [Markdown](docs/drawing.md) · [HTML](docs/drawing.html) · [PDF](docs/print-guide.pdf) |
| Illustrations | [3D views](docs/views-v1.png) · [Dimensioned SVG](docs/knob-v1.svg) |
| AI prompt | [Markdown](docs/PROMPT.md) · [HTML](docs/prompt.html) |
| Configurator | [Live viewer](https://eliasnogueira.github.io/dingwall-ng3-knob/) · [HTML source](index.html) · [Interface](src/layout.html) · [Geometry](src/geometry.js) |
| Project maintenance | [Build instructions](DEVELOPMENT.md) · [Model builder](build.cjs) · [Documentation builder](docs/build.py) |
| Publishing | [Pages workflow](.github/workflows/pages.yml) · [Jekyll bypass](.nojekyll) |

Independent project. Design inspiration: [The Selector, Stealth by Endless Devices](https://endlessdevices.com/products/the-selector-bass-knob-stealth-design-matte-black). No affiliation with Dingwall® or Endless Devices.
