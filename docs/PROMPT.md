# Adapt the knob to your printer

Attach the [tested STL](../models/NG3-v1-Knob.stl), [PDF](print-guide.pdf) and [geometry source](../src/geometry.js) if possible. Copy the prompt below and fill in the measurements you know.

```text
Help me reproduce a push-on pickup selector knob with a short lever.
Printer model and technology [ ]. Slicer and version [ ]. Material [ ].
Nozzle diameter or XY resolution [ ]. Layer height [ ].
Calibrated profile and hole compensation [ ].
Instrument [ ]. Shaft type [ ]. Outside diameter [ ] mm. Spline count [ ].
Shaft height above the pickguard [ ]. Hardware height and width [ ] mm.
Distances from shaft center to the nearest edges of adjacent knobs [ ] mm.

Check whether the shaft is split and splined. Ask for missing critical
measurements before modeling. If only the printer has changed, start with
the tested model at 100% scale. Adjust the socket separately from the body.

The smooth body is 18 mm in diameter and 16.7 mm tall. Its rounded tip
extends 20.5 mm from the shaft center. Overall length is 29.5 mm.
Follow the attached outline and indicator groove. If no model is provided,
label the exterior as approximate. Keep the existing switch mechanism.
Do not add a set screw or internal switch positions.

Measure z inward from the open base in mm. Recess diameter 13.6 to z=5.40
with a 0.30 entry chamfer. At the center, taper from diameter 7.60 at z=5.40
to 7 at z=5.70. Continue at 7 to z=6.25. Blend into 18 splines at z=7.05.
Use radius r(a) = 2.80 + 0.125 × (1 − cos(18 × a)) mm, with a in radians.
Continue to the flat floor at z=12.20. The crest and root diameters are
5.60 and 6.10 mm.

Calculate clearance and shorten the reach if needed. Generate three fit
samples in the same orientation. Adjust both spline diameters together
by +0.20, 0 and −0.20 mm, from widest to tightest. Identify each sample.
Explain when to stop. Avoid duplicating compensation in CAD and the slicer.

Provide parametric code, STL models in mm and suggested printer settings.
Check watertightness, dimensions, orientation and spline resolution.
Report what you verified. Wait for physical fit feedback before exporting
the final STL and, if possible, 3MF. Do not generate G-code.
```
