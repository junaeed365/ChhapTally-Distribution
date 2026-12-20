# Verification record · 1.0.0-rc.3 · 20 December 2026

The tests used synthetic orders. Results describe this build and its tested environments.

## Installed artifacts

- Built the x64 Windows EXE with the Rust host and Rust layout and garment checks. Ran the command-line flow under Wine. A valid two-garment order from the Kotlin studio returned 0. Changing the expected count to three returned 2. The original film example returned 2 for the intended errors. The exported desktop studio matched the compiled HTML byte for byte.
- Upgraded the prior APK to version code 3 on an Android 14 x86_64 emulator, launched the order desk and saved a three-page A4 proof via Android’s document picker. The sample proof in this folder is that file. Inspected the rendered PDF for lettering, item details, garment sketches, artwork and price. An earlier candidate on the same emulator opened the 24-person workbook through the picker. Checked v2 and v3 APK signatures. The APK contains Kotlin and the Kotlin/JS studio. The packaging script verifies the embedded HTML and rejects Rust or native libraries in this APK.
- Opened the studio extracted from the EXE and the studio extracted from the APK in Chromium. Imported approved orders from the other engine in both directions. Both preserved the Bangla name, 07, proof approval, quantities and balance. The mirrored, trimmed ZIP in each direction contained three matched positions, an RGBA PNG of 3543 × 4449 pixels at 300 dpi and the supporting reports. Archive integrity and image metadata were checked.

## Workflow and output

- Ran the engine’s 250 deterministic placement and reinsertion cases. Compared 301 Kotlin and Rust layouts and reports, plus a rotation-only fit. Tested film CSV reimport after a revision mismatch, lower-dpi confirmation, errors, dragging, undo and redo, rotation, margin limits, storage, trim, ZIP and 580 × 1000 mm output at 300 dpi on both engines.
- Imported a separate 24-row workbook in both studios. Required front and back. All 48 requests matched. Removing all backs blocked the roster check on all 24 items. Changing player 07 from L to XL preserved the design. Tested stale proof detection and all 24 packing confirmations. The corrected job used 12 sheets at the default film size with zero findings.
- Tested individual garment entry, copying with different lettering, filling missing areas, unit conversion, a 580 × 1500 mm export limit, split at target dpi, revision reopening, retained progress for unchanged items, one-position replacement, pickup, returned parcels, payment, final closure, repeat-order reset, courier dispatch and recorded receipt.
- Checked interface widths from 320 to 1440 pixels, including mobile navigation. Checked the site’s garment selector, sample repair and launch link. Opened exported workbooks using an independent spreadsheet reader.

## Remaining field checks

No physical Windows GUI, handset, printer, RIP, courier account or shop pilot was tested. Verify colour, white ink, placement, true dimensions, mirroring, device memory and file handling on the production equipment. Keep the original buyer instructions and approval reply. Observe operators on real work before relying on the app as the sole order record. The EXE is unsigned and the APK is preview-signed.
