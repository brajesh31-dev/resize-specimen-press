# Resize Specimen Press

![Original Register plate](site/art/register.svg)

**A fictional editorial proof desk with a genuinely native resizable viewport.** Resize Specimen Press is an independently authored practical CSS interface demonstration. The small frame is a real scroll container with CSS resize:both. Where the browser exposes its native resize grip, drag it directly; otherwise use the labelled numeric preview controls. The content remains an original fixed-size 420×280 CSS-pixel plate. All dimensions are local CSS layout geometry, not a physical calibration, actual print-production setting, imaging measurement, site auditor, or real data.

## Contents

- [Intended live press](https://brajesh31-dev.github.io/resize-specimen-press/)
- [Resize bench](site/lab.html)
- [Original plate archive](site/archive.html)
- [Method and official references](site/method.html)
- [Model](docs/MODEL.md)
- [Design](docs/DESIGN.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Verification](docs/TESTING.md)
- [Provenance](docs/PROVENANCE.md)
- [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md)

## Work with the frame

1. Opening Register plate: outer frame 240×208 CSS px, fixed content420×280. Both axes can overflow; the exact native client size depends on the browser's occupied scrollbar space.
2. Where available, drag the browser's bottom-right resize grip. The application does not install custom pointer, mouse, touch or drag event handlers to fake this action. ResizeObserver observes the resulting actual frame change.
3. Keyboard alternative: focus the numeric Width and Height fields, adjust with native arrows or type integer values, then activate Preview size. The preview applies bounded actual border-box CSS dimensions, not a drawing or simulated layout.
4. The width limit is the lesser of480 and the actual stage's client width, at least200 in supported layouts; height 160–360. On a 320-wide viewport the stage is narrower than desktop, so a requested480 width is clamped. Both requested fields synchronize to the actual observed frame after preview or native change.
5. Choose Fold to replace the original synthetic plate with its distinct 420×280 composition. The draft plate and viewport are independent of the applied snapshot until Apply measured size. Restore applied reinstates the stored design within the current stage bounds. Undo restores the previous applied snapshot; Reset reinstates Register and the opening frame.
6. The client box and scroll extents are real browser properties. Use the scrollable focusable frame to see the rest of the fixed plate. The model compares the content against the actual client box, not guessed scrollbar thickness.

| Example observed client box | Expected scroll extent | Expected overflow x × y |
|---|---|---|
| 221×189 | 420×280 | 199×91 |
| 476×356 | 476×356 | 0×0 |
| 284×356 | 420×356 | 136×0 |

These examples describe hypothetical observed client dimensions. No fixed scrollbar size or browser-independent initial client measurement is asserted.

## Geometry and state

The DOM bounding rectangle supplies rounded actual border-box width and height; aspect equals width divided by height. clientWidth/clientHeight and scrollWidth/scrollHeight supply actual viewport and total scroll extent. The independently defined expected scroll extent is max(client dimension, original plate dimension) for each axis, so predicted overflow is max(0,plate dimension−client dimension). The receipt compares the real scroll extents with the model. ResizeObserver watches both the frame and stage and updates receipts. The stage width cap is obtained from its real client width. A direct size request is clamped while preserving the browser's actual border-box result.

```mermaid
flowchart LR
 A[Native CSS resize grip] --> C[Real frame geometry]
 B[Numeric width and height preview] --> C
 C --> D[ResizeObserver]
 D --> E[DOM border / client / scroll receipts]
 E --> F[Independent fixed plate overflow model]
 C --> G[Apply measured size and plate]
 G --> H[Bounded applied history]
 H --> I[Restore within current stage limits]
 I --> C
```

The applied snapshot records measured integer border-box dimensions and a known original plate ID. An exact no-op does not create history. Undo restores the previous applied snapshot; the stored snapshot stays explicit even if a later narrower stage clamps its restored actual viewport. History holds at most32 snapshots in memory.

## Local development

Serve the site directory over local HTTP. No external runtime libraries, accounts, analytics, uploaded images or data persistence are required.

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

The independent bounded model suite tests 3,360 preview requests against a feasible-value enumeration and 2,640 actual-client rectangle assumptions against integer column/row counting. Hosted Chromium checks actual native CSS resize drag at desktop widths where the fixture exposes a grip, and requires real geometry change rather than a simulated event. All widths test native keyboard or touch preview, measured real client and scroll geometry, original plate replacement, applied vs draft, Restore, Undo and Reset. The browser contract uses four widths and two motion settings. Hosted results must be observed before success or availability is asserted.

## Scope and provenance

The official W3C CSS UI resize and ResizeObserver specifications inform the native mechanism and observation. The public Framer OFFSET Editorial listing informs broad editorial hierarchy only. Both original plates, code and text are independently authored. No external fonts, copied template designs, real physical printing instructions, device measurement, certification or license grant are asserted.
