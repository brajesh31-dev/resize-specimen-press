# Verification

The independent model suite enumerates eight stage caps,21 requested widths and20 requested heights, testing 3,360 requests against an oracle that enumerates every feasible integer and finds the nearest. A separate 2,640-case client-box oracle counts integer columns and rows of the fixed 420×280 plate beyond each measured client bound. Additional tests cover initial bounds, mobile cap, no overflow, real client vs border distinction, no-op history, invalid dimensions and reset.

The Chromium fixture runs four widths (1280,768,390,320) under standard/reduced motion. It checks actual image bounds, viewport CSS resize and overflow, DOM bounding, client/scroll extents, independent model agreement, live width/height echo and observer callback count. At desktop widths it performs actual Playwright pointer events on the browser's bottom-right resize grip and requires both border dimensions to increase, then restores the prior applied proof; it does not silently pass if that fixture cannot expose the grip. Other platform support is not asserted. At every width native keyboard numbers, Preview, fixed plate replacement, applied commit, bounded maximum/minimum, Restore, Undo and Reset are tested, including touch activation on narrow widths. Geometry waits are conditional on actual observed receipts, not fixed sleeps. Public routes, original images, no outside requests, no page-width overflow and custom404 are also checked. The observed hosted result and a separate deployed-browser proof are recorded below.

## Verified deployment receipt · 29 December 2026

At [source revision 954996f](https://github.com/brajesh31-dev/resize-specimen-press/commit/954996fbe47d5291160594d198403af5072a5f2d), the [Pages workflow](https://github.com/brajesh31-dev/resize-specimen-press/actions/runs/52628542801) passed six model tests and all eight Chromium journeys, including actual native grip drags at both desktop widths under both motion settings. [CodeQL](https://github.com/brajesh31-dev/resize-specimen-press/actions/runs/52628542588) extracted all four tracked JavaScript files and both Actions files and uploaded results. All four displayed security alert lists had zero open findings at review; this is not a guarantee against all defects. A separate oracle against the published model passed 279,987 assertions (78,624 bounded size requests, 190,881 actual-client-size model comparisons, 3,600 independent history steps and invalid-input cases).

A separate live browser interaction at the deployed bench observed these actual CSS pixel values:

| Interaction | Border box | Client box | Scroll extent | Overflow |
|---|---:|---:|---:|---:|
| Opening Register | 240 × 208 | 221 × 189 | 420 × 280 | 199 × 91 |
| Preview maximum | 480 × 360 | 476 × 356 | 476 × 356 | 0 × 0 |
| Preview minimum | 200 × 160 | 181 × 141 | 420 × 280 | 239 × 139 |
| Native grip drag | 308 × 255 | 289 × 236 | 420 × 280 | 131 × 44 |

For each shown observation the independent model matched the DOM scroll extents. Fold 480 × 360 was applied, a minimum-size draft left it unchanged, Restore returned to the saved proof, Undo restored Register 240 × 208 and reset left history empty. The native grip subsequently changed both actual dimensions without modifying the applied snapshot, and Restore returned to its opening dimensions. The deployed session showed no document horizontal overflow or site errors. Other browser scrollbar metrics may differ.

[Live resize bench](https://brajesh31-dev.github.io/resize-specimen-press/lab.html).
