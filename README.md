# Push-on selector knob for the Dingwall® NG3

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-006857)](LICENSE)

A short lever makes it easier to feel which pickup position is selected. The knob presses onto the existing split shaft. The switch inside the bass still controls the pickup positions.

![Selector knob and spline socket in print orientation](docs/views-v1.png)

**[View the knob in 3D](https://eliasnogueira.github.io/dingwall-ng3-knob/)** · [Download 3MF](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.3mf) · [Download STL](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.stl) · [Get the AI prompt](docs/PROMPT.md)

## Print your own

Choose the tested model or adapt it to your setup. You only need the files linked below.

### Option 1 · Use the tested model

> I printed and tested this knob on a Bambu Lab A1.

1. Compare your shaft and control spacing with the [technical drawing](docs/drawing.md). For a full-size template, print page 2 of the [PDF guide](docs/print-guide.pdf) at 100%.
2. If your printer, material or shaft differs, download the three fit tests from the [viewer](https://eliasnogueira.github.io/dingwall-ng3-knob/). Start with the one-notch sample. Try a tighter size only if the previous one is loose. Stop if it binds.
3. For fit 2, open the [3MF in Bambu Studio](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.3mf) or import the [STL](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.stl) into your slicer. Both contain the same geometry. If another fit works better, select it in the [viewer](https://eliasnogueira.github.io/dingwall-ng3-knob/) and click **Download knob STL**.
4. Select your printer, plate and material. Slice at 100% with the socket facing up, using the same profile as the successful test. Align the lever before pressing it on and check clearance throughout the switch travel.

### Option 2 · Adapt the model with an AI prompt

1. Copy the [adaptation prompt](docs/PROMPT.md) into your AI assistant. Fill in your printer model, slicer, material and shaft measurements.
2. Attach the [tested STL](https://eliasnogueira.github.io/dingwall-ng3-knob/models/NG3-v1-Knob.stl), [print guide](docs/print-guide.pdf) and, if possible, the [geometry source](src/geometry.js). If only the printer changed, keep the tested geometry and start with slicer settings for your machine.
3. Print the fit samples and tell the assistant which one fits securely without forcing the shaft. Ask it to generate the matching STL or 3MF, then slice the file for your printer.

## How we found the right fit

Our first design assumed a smooth shaft and a set screw. Removing the stock knob from a five-string Dingwall® NG3 Adam “Nolly” Getgood Signature revealed a split, splined shaft. We measured 5.8 mm across the ridges and estimated 18 splines from a photo of the original socket.

The closest control was 22.4 mm from the shaft center. We shortened the lever from 23 to 20.5 mm and printed three socket sizes. **Fit 2 held firmly without play on the reference bass.** Both model files contain this version.

![Top view and spline dimensions in millimeters](docs/knob-v1.svg)

## Project files

| Resource | Links |
| --- | --- |
| v1 print files | [STL](models/NG3-v1-Knob.stl) · [3MF](models/NG3-v1-Knob.3mf) |
| Drawing and template | [Technical drawing](docs/drawing.md) · [A4 template](docs/print-guide.pdf) |
| Illustrations | [3D views](docs/views-v1.png) · [Dimensioned SVG](docs/knob-v1.svg) |
| AI prompt | [Adapt the model to your printer](docs/PROMPT.md) |
| Configurator | [Live 3D viewer](https://eliasnogueira.github.io/dingwall-ng3-knob/) |

## License

Copyright © 2026 Elias Nogueira. The original design, models, drawings, illustrations, documentation and prompt are licensed under [CC BY-NC-SA 4.0](LICENSE).

You may print, adapt and share the design for noncommercial purposes. When sharing, credit the author, link to the license and indicate any changes. Share adaptations under the same or a compatible license. To the extent covered by copyright, selling the files or printed knobs requires separate permission.

The license excludes software and third-party material.

Independent project. Design inspiration: [The Selector, Stealth by Endless Devices](https://endlessdevices.com/products/the-selector-bass-knob-stealth-design-matte-black). No affiliation with Dingwall® or Endless Devices.
