# Push-on selector knob for the Dingwall® NG3

A short lever makes it easier to feel which pickup position is selected. The knob presses onto the existing split shaft. The switch inside the bass still controls the pickup positions.

![Selector knob and spline socket in print orientation](docs/views-v1.png)

[STL](models/NG3-v1-Knob.stl) · [3MF](models/NG3-v1-Knob.3mf) · [Technical drawing](docs/drawing.md) · [Print guide and A4 template](docs/print-guide.pdf) · [Adaptation prompt](docs/PROMPT.md)

**v1** · I printed and tested this knob on a Bambu Lab A1 and verified the fit on my Dingwall® NG3.

## How we found the right fit

Our first design assumed a smooth shaft and a set screw. Removing the stock knob from a five-string Dingwall® NG3 Adam “Nolly” Getgood Signature revealed a split, splined shaft. We measured 5.8 mm across the ridges and estimated 18 splines from a photo of the original socket.

The closest control was 22.4 mm from the shaft center. We shortened the lever from 23 to 20.5 mm and printed three socket sizes. **Fit 2 held firmly without play on the reference bass.** Both model files contain this version.

![Top view and spline dimensions in millimeters](docs/knob-v1.svg)

## Print your own

1. Download and extract the repository. Open [index.html](index.html) locally to rotate the model and adjust the fit. It starts with the tested configuration.
2. Check the shaft, mounting hardware and clearance. Print page 2 of the guide at 100% and measure the 50 mm scale bar.
3. Import either model at 100% with the socket facing up. The 3MF contains geometry only. Select the printer, build plate and material in your slicer.
4. Suggested Bambu Lab A1 starting point: dry PETG HF, 0.4 mm nozzle, 0.12 mm layers, four walls, 25% gyroid infill and no supports. Inspect the splines in the layer preview.
5. For a different printer, material or instrument, export the fit tests. Start with one notch. Try the next size only if the previous one is loose. Stop if it binds. Avoid squeezing the split shaft.
6. Print the matching knob using the same profile. Align the lever before pressing it on. Check clearance throughout the switch travel.

## Development

[Build, verify and deploy the project](DEVELOPMENT.md).

Independent project. Design inspiration: [The Selector, Stealth by Endless Devices](https://endlessdevices.com/products/the-selector-bass-knob-stealth-design-matte-black). No affiliation with Dingwall® or Endless Devices.
