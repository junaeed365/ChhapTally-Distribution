# Verification record · 1.0.0-rc.8

Both browser engines rendered all 29 presets and reimported an exported GLB in tests/models.cjs. The studio revision suite passed. RC.8 native handset and Windows desktop field validation remain open.

# Verification record · 1.0.0-rc.7 · 22 December 2026

## Current candidate

- Installed the RC.6 APK and upgraded it in place to RC.7. Confirmed version code 7 and launched the signed preview. The Android 14 emulator used 720 × 1440, two cores and about 2.4 GiB guest RAM.
- On an instrumented build, shared test text through the Android intent, completed one three-piece order, collected ৳1,580 in test payments, opened the system share sheet for the buyer PNG and encoded GIF and WebM. No customer message or payment was sent.
- Ran the studio and order suites using both engines. Verified personalised revisions with a ৳500 deposit. After approval, item stages changed from 1, 1, 1 to 0, 1, 0. Checked duplicate and conflicting lines, leading zeroes, Bangla numerals, undo, mirroring and isolated ink changes. Checked seven studio plates and accent pixels for every motif.
- Checked PNG exports, a six-item ZIP, a 40-frame GIF and a 640 × 640 H.264 clip in Chromium. Verified a three-page A4 sample proof. The site passed narrow and desktop layouts. Tested the Windows executable under Wine with its intentionally invalid job and compared the extracted interface to the built one.
- This does not establish physical print accuracy, buyer willingness to pay, native Windows UI performance or operation on all OEM phones. Run a trial on shop devices and verify on a real garment before accepting paid production.

## Earlier verification · 1.0.0-rc.5 · 21 December 2026

- Installed the previous APK on an Android 14 emulator, upgraded in place to version code 5 and checked the visible studio. Moved the sample logo by touch and resized it with the corner handle. Opened the garment gallery, closed it and changed to the left sleeve. An earlier rendering run crashed the emulator host on the gallery. The final build uses lighter thumbnails and fewer graphics effects. The same sequence then completed. The APK passed Android signature verification with the preview key.
- Cross-compiled Windows x64. Under Wine the EXE accepted a valid two-garment job with three transfers and no issues. Its deliberately incorrect sample produced the expected exit status of 2. The UI extracted from the EXE matched the desktop build byte for byte. The APK’s embedded studio matched the Kotlin/JS build.
- Ran tests/studio.cjs in Chromium on the extracted mobile and desktop editions. Checked all 30 choices, independent sleeves, touch cancellation, movement, resizing, zoom, panning, undo and redo, placing a sponsor across a team, importing art, generating a number, switching to trousers, custom dimensions, collision checks and binding changed offsets to the proof and work records. Checked widths from 320 to 1440 pixels.
- Repeated the 250 layout cases, 301 cross-engine comparisons, long film test, 24-player workflow, split shipments, revisions, reprints, settlement and cross-platform handoff. Generated an A4 proof with multiple styles and placement data. The release includes the sample under docs/Sample-Proof.pdf.
- Before using this release for a paid run, check a physical handset, Windows WebView2, the actual blank, output dimensions, ink and colour. Verification here uses test orders. A native Windows desktop session, physical print and live shop trial remain outstanding.

## Earlier verification · 1.0.0-rc.3 · 20 December 2026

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

## RC.4
Both studio builds passed mixed English and Bangla team intake, malformed line rejection and the prior entry, team, workflow and handoff suites. The APK signature verified. Native sharing needs handset testing. See FIELD.md.

## RC.6 · 21 December 2026

Android 14 emulator with two cores, 2560 MB configured RAM and 720 × 1440 display. Sent synthetic mixed Bangla and English text via ACTION_SEND. An instrumented APK ran tests/shopchat.cjs through the WebView with the same embedded studio as the release APK. Three pieces at ৳500 plus ৳80 delivery. Checked quantity, transaction duplication, approval, five production stages, split parcel allocation, return, redelivery, settlement and saved closure at ৳1,580. Test actions simulate operator input. No live WhatsApp account, money, courier API, physical handset or press was used.
