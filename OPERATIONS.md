# ChhapTally shop guide

## Start with the customer's list

Select **New job** or **+**. Choose the garment workflow for a finished product. For a print-only customer choose transfer mode and use the film instructions below. The welcome order is an example. Its artwork is for demonstration.

Enter the customer quantity independently of the list. A request for 24 jerseys with a front and a back requires 24 garments and 48 prints. Set the required positions first. Choose **Each item differs** if there is no common requirement. The app cannot infer an omitted request from a chat. Keep the original order and compare the final list to it.

## Enter mixed items

Use **Add items** for one garment or several identical pieces. Duplicate a garment to keep its style, colour and print areas while changing the person. Choose any area name, such as Right cuff, and add the distance from a seam. The wearer’s left and right determine placement. Separate two pieces of art on one face by naming them Back name and Back number. Use **Confirmed different positions** for a buyer-approved exception. **Fill missing** fills one position across the garments missing it and skips exceptions.

Name and number identify the item. Select **Name only**, **Number only** or **Name + number** in the desired area to render actual lettering. Check the ink against the fabric. For a shared logo, reuse its design name, attach the image once under **Proof & price**, and set its width. All its copies share dimensions. A smaller logo needs its own name. Choose **Enter size in inches** to convert to millimetres. An area note specifies the position on the garment. Sheet coordinates locate a transfer on film.

## Design and measure a garment

1. Choose **Design** or tap a garment picture. Use the wearer selector or the arrows to switch pieces. The style name on the canvas opens the gallery. A free-text style without a match uses a flat panel. Changing the underlying shape clears its previous measurements and manual offsets, so review the areas and labels again.
2. Pick the front, back, sleeve, cuff, hood or leg. Left and right are the wearer's sides. Turn to the shoulder or leg you mean before loading a logo. Use **Custom** for another flat surface and give each print a distinct position label.
3. Measure a rectangle clear of seams, folds, zips, collars and pockets. **Set area** accepts millimetres or converted inches. Specify how to find that rectangle on the item, for example “top edge 60 mm below collar”. Apply it to matching sizes only after checking the blanks. The sketches show typical proportions. They do not define physical dimensions.
4. Select **Add print**. Import a PNG or JPG, reuse a logo, or create lettering from the person's order details. A logo placed over existing art may need moving. Use the print buttons below the canvas to select covered prints. Drag the image to move it or pull the round corner to resize it proportionally. Tap **Flat view** for more room. Use the hand tool to pan when zoomed, then tap it again to edit.
5. **Set** applies width and offsets measured from the top left of this print rectangle. **Fit print** respects usable film and panel size. A new size can change the sheet arrangement. Check the film after edits. **Apply to team** targets matching styles. It can add an absent logo when marked “Add”. Existing prints keep their own artwork. Select the width option only if the positions need a common width. Group edits stop if a target panel cannot fit the result.
6. Compare the location label, operator note and physical measurements with the blank. Resolve collisions on edited panels before approval. An untouched order can use written instructions without a measured diagram. The engine cannot detect wrong artwork content, a misleading label or an inaccurate real-world measurement. Verify the buyer proof and press a sample. The work card and cut list carry the offsets. The cut list distinguishes garment offsets from coordinates on the transfer film.
7. Keep the full job JSON for migration. A roster spreadsheet alone does not store the panel geometry, artwork, payments or approval. Edit in the current studio on both devices. Reopen an approved order through **Proof → Revise** before changing print dimensions.

## Import from a table

Open **Chat or Excel**. Review before appending, especially if the order already contains items. The example workbook has 24 rows. Create a fresh order for 24 with Front + Back, import the workbook and link a permitted crest image once. Use **Template** for the full column set. Replace the example rows.

- Use a single-sheet XLSX up to 5 MB with plain values, or paste TSV, CSV, a Markdown table or a JSON array of row objects. Keep one header row. Save shirt numbers as text to retain leading zeroes. Spreadsheet formulas, macros and display formats are outside the importer. Paste visible values for other workbook formats.
- Include size, style, color and at least one design. Name, number, qty, unit price in the unit column, notes and exception are optional. Quantity defaults to one. Repeated names and numbers can be intentional, so check them yourself.
- Use a design name or `{both}`, `{name}`, `{number}` in front, back, left chest, right chest, left sleeve or right sleeve. The other column accepts `Hood=Badge@35 mm down;Hem=Wordmark`. Keep these delimiter characters out of design names and placement notes when exchanging tables. Use a JSON backup for a lossless transfer.
- The optional prompt helps format a redacted list using a separate chat service. ChhapTally makes no AI requests. Review every returned row against the original message.

## Confirm a price and proof

Enter the default price, manual per-item overrides, discount and delivery charge. Private estimates combine average blank cost, labour per print, trimmed film cost, other expenses and recorded replacement costs. Add courier fees, ink, waste and overhead yourself. The full-sheet rate may be higher. Check a zero quote before approving.

Give each new image a single design name. Transparent PNG edges trim by default. Choose **Keep original padding** for a deliberately padded canvas. The image editor shows the stored file’s dimensions and fingerprint. Check white artwork, orientation, spellings, exact sizes and all item-specific notes. The sketches illustrate common areas and styles. Rely on the written dimensions, placement notes, and a physical test for the final position and colour.

Save the customer proof PDF and share it through the buyer’s usual channel. **Record approval** after the buyer accepts the stated revision. Preserve the reply separately. The app stores a reference, time and a fingerprint of the order. It cannot authenticate the customer. **Revise** supersedes this proof. Retire all earlier print files and labels. Unchanged items resume their stages after a fresh approval. Recheck changed garments, blank availability and previous waste before continuing. Return active parcels first.

## Print and finish

Select **Sheet**. On phones, use the lower Order, Sheet and Checks tabs for film work. Open **Export** for a transparent print PNG, or take all sheets and reports in one ZIP. Compare centimetres or millimetres against the approved dimensions. A red print check or missing approval blocks final garment printing. Check the output pixels, sheet length and target dpi. Trimming unused film or rebuilding shorter sheets may keep the target detail. Confirming a lower dpi explicitly reduces the output resolution.

Use the ZIP’s cut-and-match CSV with the exported sheets. Its left coordinates account for export mirroring. The separate Excel cut list and work ticket describe the unmirrored layout. Re-export them after any layout change. Use the item number and bag label to keep the correct transfer with each blank.

Use **Production** after doing each physical step. Confirm blank, print and cut, press, quality check, then pack. Batch update applies one step to selected eligible items. Open an item to reverse a mistake before dispatch. Record a damaged design or whole garment and cost. The replacement file covers just the requested work. Confirm the mirroring for the replacement. A whole-garment remake needs a new blank.

## Payments and handover

Record the deposit, subsequent receipts, courier settlement or refund when money actually changes hands. Use distinct transaction references. The app neither moves money nor contacts the courier. For a payment error record a compensating entry with an explanation. A cancelled job with prior receipts still needs refunds.

Select only packed pieces for a handover. Pickup records the collector immediately. Courier jobs require a tracking reference and a separate receipt confirmation. Select a subset for split shipments. A returned parcel goes back to Packed for inspection, rework or redispatch. Confirm any outstanding amount before releasing goods. Close only after every item is delivered and the balance is zero. Start a repeat order for another run.

## Save and switch devices

Real garment orders are indexed automatically on this device. **Saved jobs** also holds manual snapshots of sheets and demo jobs. Local storage can disappear when a browser profile is cleared or an app is removed. Watch the save status and keep private JSON backups. A workbook omits artwork and history. JSON includes customer contacts, payments and internal costs. Send customers their PDF only.

Use one working copy of an order at a time. Export the current JSON, open it on the other device, confirm the order number, revision and payments, then continue there. There is no cloud sync or merge. A restored order can replace a newer copy. A saved order's reference helps detect accidental changes and is not a digital signature. This release reads format 1 film projects. Garment jobs use format 2 to prevent older versions from dropping the extra checks.


## Compare an existing layout

Use the sample CSV files for column names. Save a spreadsheet as UTF-8 comma-separated data. Positions are in millimetres from the upper left. Sheet numbers start at 1. The width and height of a rotated placement describe its final bounding box. Allowed rotations are 0, 90, 180 and 270 degrees clockwise.

- The order uses sku, width_mm, height_mm and qty. Repeated SKUs within the order are rejected. Use a distinct SKU per file, colour, size and revision.
- The layout uses sku, sheet, x_mm, y_mm, width_mm and height_mm. The rotation column is optional. A missing rotation column means zero.
- An optional art_sha256 column carries the SHA-256 fingerprint of each stored image. For best results, save a project and export the approved CSV from ChhapTally. Trimming transparent borders can change the stored bytes. A differently encoded copy may therefore need visual review. The check is for exact file equality. It cannot establish who approved an image.
- Importing an order preserves existing placements and reuses linked files for matching SKUs. Importing a layout replaces placements. Check the suggested change before confirming. Without a fingerprint, a matching name alone cannot confirm a revision.
- A CSV can only describe the sheet it came from. If another editor changed the print file after the CSV was made, obtain a fresh placement list. Exporting a corrected layout here creates a fresh print image. It does not alter a third-party file.

## Decide whether to print

A mismatch of more than 0.5 mm on either dimension blocks export. Missing artwork, different pinned revisions, extra or missing copies, unlisted artwork, overlaps, short gaps and margin violations also block export. The checker uses rectangular bounds, including spaces between irregular contours. It may flag a pair of nested shapes a human cutter would accept. Auto arrange uses a heuristic and does not guarantee minimum waste.

Review every warning. A JPEG's solid background may print. Check transparent PNG edges visually. A low-resolution warning means the original lacks detail at the ordered size. Raising output dpi cannot recreate pixels. Confirm permission to print all customer artwork.

**Run a physical proof.** Start with one known-size design. Import the PNG into the printer's raster image processor at actual size. Confirm the width and height in mm, disable unintended scaling, mirror exactly once, and configure white ink and colour using the printer workflow. Print a sample, measure both axes and check the transfer. Stop if actual results differ from the approved order. The application does not control the printer or validate colours, ink adhesion or hardware.

## Limits

Up to 100 designs and 500 placements per job. A single file can be up to 12 MB and 24 megapixels. Combined encoded image data is capped at 32 million base64 characters, approximately 24 MB before encoding. Transparent exterior pixels are trimmed unless you choose to keep padding. Print dimensions refer to the resulting image. Export individual sheets or a complete ZIP. Limits are 110 megapixels, 16,000 px wide and 72–600 dpi. Long sheets require CompressionStream. Large jobs can exceed device memory or compression limits earlier. Split those jobs. Empty sheet numbers cannot be exported.

The app processes files locally and makes no network requests. Saved exports, backups, device storage, browser profiles and destinations chosen in the system file picker remain under your control. Delete saved projects you no longer need.

## Transfer-only tools

Use **Saved jobs** in the job menu to save named, dated snapshots alongside the active job. They remain local to that installation. Export the JSON separately for backup. Removing a snapshot does not remove the current job.

**Sheet settings** now offers optional 90° rotation during arrangement. Keep it off for directional work. A rebuilt sheet discards manual orientation. The algorithm prefers fewer sheets and then the shortest combined film length.

**Film & cost** uses your BDT price per linear metre and additional job costs. It compares full lengths with lengths trimmed after the lowest copy plus the bottom safe margin. Box area measures rectangles and cannot estimate ink coverage. Estimates exclude any expenses you have not entered. Allow for your specific printer's leader and trailer.

**Export → All sheets & reports** creates one ZIP of PNGs, print instructions, the check report and two placement/order CSVs. Empty sheets are skipped. It does not include the editable project. Select Trim unused film only for roll output. The width stays fixed. Double-check each sheet's height at actual size in the RIP. Export separately if the compressed PNG set reaches 115 MB on Android or 480 MB elsewhere, or if memory runs low.

## Chat and COD

Share plain text or paste one person per line. Use Name, Number, Size in that order. Remove timestamps, totals and side instructions. Mixed styles can use Excel. Drafts stay on this device until accepted or discarded. Confirm the list before creating a job. Never enter payment PINs.

Enter a separate collection for each courier parcel. Zero means no collection. Match the courier slip and tracking reference to the merchant panel. Confirm any adjustment with the carrier first. Returns free the pending amount. Delivery alone does not settle the invoice. Verify the gross payout against the merchant statement before marking it received. Fees and partial remittances require separate reconciliation.

## Buyer previews and revisions

- Use Colour & 3D to adjust a sample. Use the labelled Front or Back view for a detailed still where available. Drag for the approximate shape. Fabric colours and motifs are blank specifications. Only the assigned artwork is included in DTF output.
- Share a checklist only with the authorised team organiser. Names and shirt numbers are visible. Prices are optional on single cards and hidden on ZIP cards. Each page contains up to 12 people. Android grants access to a selected preview through the system chooser. Cached share files expire after 24 hours. Saving or sending to another app may leave copies beyond the shop's control.
- For changes, compare lines in name, number, size order. Match ambiguous cases manually. A missing line never deletes a garment. Recheck uploaded graphics manually. Do not reuse a superseded sheet. Confirm the updated proof before resuming unchanged work. Active parcels must be returned before revision.
- Keep a private job backup. Use the same or newer release for the whole shop. Older versions cannot interpret fabric instructions.
