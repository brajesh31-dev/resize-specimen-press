# Exact local CSS viewport model

Both independently drawn plate images have fixed natural and CSS displayed dimensions420×280. The viewport is an ordinary block with border-box sizing, two CSS px border, no padding, overflow:auto and resize:both. Its CSS width is bounded to200…min(480,stage width), height160–360. The stage is a responsive block. The numeric preview normalizes finite requested values by rounding to integer CSS px then clamping to the current stage cap. The observed native CSS grip is supplied by the browser; no custom pointer or mouse event reproduces it.

## DOM versus model

Actual bounding rectangle width and height are rounded for the visible border-box and aspect receipt. The client width and height exclude occupied scrollbars and borders; actual scroll width and height describe content extents. The independent model computes, per axis: expected scroll extent = maximum of observed client size and the fixed plate dimension, expected overflow = maximum of zero and plate size minus client size. The model does not infer scrollbar size from outer dimensions. Its input is the actual measured client box. Geometry is all CSS pixels; no inch, device pixel ratio, print scale or physical display measurements are claimed.

ResizeObserver observes the actual border-box of the viewport and stage. Each callback refreshes live DOM dimensions and the width cap. A native drag changes actual element style through the user agent; we read the result. The preview controls assign bounded pixel style values directly. They represent a requested width/height until Preview or an actual resizing event changes the measured draft. Actual dimensions synchronize back to the inputs after a changed measured frame or explicit preview. The fixed original plate does not scale with the viewport.

## Applied proof

A measured snapshot stores integer border width, border height and one known original plate ID. Only Apply commits the observed draft. Restore resets the actual viewport/plate to the current applied values within current stage bounds. Undo drops the most recent committed snapshot and restores its predecessor; no-op commits do not create history and history is capped at32. Reset restores Register 240×208 and clears history. A saved applied width can exceed a later narrower stage; restoring clamps the actual draft but the applied receipt still shows the stored value. No data persists across reload.
