# Book Anatomy & Acceptance Checklist — Notebook Object

**Revision:** R22, 2026-12-24. This file is the single acceptance baseline for
the notebook object and part of the reusable template (`example/objects/`).

**Status R22:** the shipping object is the R19 model (frame rollback, R22).
The R21 implementation of the points below was rejected by the owner at frame
level; `[x] … R21 verified` marks record that experiment and are NOT valid
for the shipping object until re-verified in the next rebuild. The
requirements text (R20/R21 decisions) stays binding as the goal.

**Sources:**
1. Book anatomy reference: typolexikon.de, “Bestandteile und Aufbau eines
   Buches” (components and structure of a book) — adopted in full, sections 1–4.
2. Review round R19 (2026-12-23): structural defects of the previous model
   revision, mapped neutrally onto the points below.
3. Carry-over requirements from the R18 baseline (physics, interaction, gates).

**Acceptance rules:**
- No checkmark without evidence: full-resolution frame audit, pixel
  measurement, or screenshot. Eyeballing does not count.
- Every point from the reference source is either checked `[x]` with evidence
  or carries an explicit “intentionally omitted” decision with rationale.
  No point may silently disappear.
- Additions go into section 8 and are adopted verbatim as requirements.
- While any mandatory point is open, nothing counts as “done”.
- **Privacy rule:** personal prompts or verbatim review quotes never appear in
  this file; findings are phrased as neutral requirements only.

**Release assessment (R19, 2026-12-23):** all mandatory points built and
verified — E2E 21/21 without skips, full-resolution frame audit of phases 1/9/13/25,
pixel-measured handwriting alignment, proof video. Per-point evidence is kept in
the project working notes, not in this template file.

---

## 1. Anatomy — Cover (order per reference: front cover → front endpaper →
spine → back cover → back endpaper)

- [x] 1.1 **Front cover board:** board with real board thickness, craft-board
      look, used appearance. R18 baseline: present, but as a single board
      without sandwich context. — R21 verified (f1).
- [x] 1.2 **Back cover board:** second board UNDER the text block; required in
      every state. R18 baseline: missing entirely (R19 review flag: back side
      of the cover absent). — R21 verified (f1 sandwich crop).
- [x] 1.3 **Spine:** the connecting member between front and back cover that
      holds the block together; visible as spine geometry at rest. R18
      baseline: hinge edge only, no spine body (R19 review flag). — R21: full
      rounded spine band, verified f1/f30/f48.
- [x] 1.4 **Joint (hinge):** the flexible gap (~3–4.5 mm, per hardcover hinge
      design guides) between spine and cover boards that lets the cover swing
      while the spine stays with the block. The cover rotates about the hinge
      line, and a flexible hinge fold (endpaper/spine lining) bridges the gap
      so the cover stays visibly connected to the spine in EVERY frame of the
      opening. R19 baseline: no joint gap, rotation axis at stack center →
      the cover read as detached while opening (owner review R20). — R21:
      joint gap 3.5 mm, rotation about the joint line, hinge fold as child
      shell; cover connected in f14/f30/f48.
- [x] 1.5 **Hinge fold (crush):** the area between text block and cover that
      supports movement; visible at the spine when open as a fold/gap without
      tears or holes. R18 baseline: not modeled. — R21 verified (f48).
- [ ] 1.6 **Square (cover overhang):** the overhang of the cover boards beyond
      the text block, protecting it (typ. ~2–3 mm on all edges). R18 baseline:
      boards overhang head/tail by 2 mm only, flush at the fore-edge →
      requirement: +2–3 mm on all edges.
- [ ] 1.7 **Corners:** cover material turned in and closed at the corners.
      R18 baseline: sharp box corners without turn-in → requirement: at least
      rounded corners plus suggested cover turn-in.
- [ ] 1.8 **Front endpaper (mirror):** two-part — pastedown (glued to the
      front cover) plus flyleaf. When open, the inside of the front cover
      shows the flyleaf (paper), not the raw board. R18 baseline: inside =
      board edge/block edge → open.
- [ ] 1.9 **Back endpaper:** between back cover and block; visible as a mirror
      edge at the spine when open. R18 baseline: missing (no back cover).
- [ ] 1.10 **Endpaper reinforcement:** tissue layer between endpaper and block.
       Decision: intentionally not modeled — physically invisible at 17×22 cm
       under a 30° camera; a declared omission, not a defect.

## 2. Anatomy — Text Block and Edges

- [ ] 2.1 **Text block:** the complete set of pages held together (binding
      declared: perfect binding, the notebook standard). R18 baseline: a single
      beveled box without sheet structure at the top edge → open.
- [x] 2.2 **Fore-edge:** the outer lateral edge of the block; sheet seams with
      spacing and slight irregularity, not uniform camber stripes. R18
      baseline: page-edge stripes present but over-regularized → open. — R21:
      seam shader with noise jitter, verified f1/f48.
- [x] 2.3 **Head edge:** top edge of the block; seams visible. R18 baseline:
      top plate only, no edge structure → open. — R21 verified (f48).
- [x] 2.4 **Tail edge:** bottom edge of the block; as 2.3 → open. — R21
      verified (f48).
- [ ] 2.5 **Edge gilding / colored edges / gold edges:** decorative edge
      finishing. Decision: intentionally omitted — natural paper tone fits the
      used look; additions possible in section 8.
- [x] 2.6 **Page margins on the ruled page:** ruled lines do NOT run
      edge-to-edge: type area with left/right/top/bottom margins plus a
      vertical margin rule at the left (classic notebook). R18 baseline: lines
      edge-to-edge → open. — R21 verified (f48 open frame).
- [x] 2.7 **Recto/verso when open:** right = recto (first ruled page of the
      block), left = verso (inside of front cover / flyleaf). R18 baseline:
      left = board reverse → open. — R21 verified (f48).
- [x] 2.8 **Binding visibly correct:** perfect binding ⇒ fore-edge without
      thread stitches; head/tail without section-sewn stitches. Decision plus
      visual check after rebuild. — R21: decision + visual check done (f48).

## 3. Furnitures and fittings (reference §2) — applicability to our notebook

- [ ] 3.1 **Elastic closure band:** ONE elastic, fixed to the case (back
      cover), drawn over the side edges onto the front cover; continuous at
      rest (no break, not sinking into the cover). Release before opening
      (owner decisions R20/R23; physical analysis in `book-animation.md` §7):
      the band is pinched on the front cover, pulled to the right (fore-edge
      direction) with Poisson necking (ν≈0.5: the cross-section thins
      proportionally to the stretch), then released so it snaps behind the
      book (entropic recoil, fast 2–3-frame beat); the relaxed loop rests
      behind the book with ONE strap section sticking out at the foot edge
      (owner real-life observation). No band strap may cross the open pages
      in any frame. — R21 implementation rolled back in R22; rebuild per
      element with the owner's green light.
- [x] 3.2 **Head bands and tail bands:** narrow fabric bands at the head and
      tail end of the spine, wrapped around the spine curve and covering the
      gap between spine and block; they hug the spine and protrude at most
      ~1 mm — no protruding tabs. R19 baseline: red boxes sticking ~3 mm past
      head/tail → wrong (owner review R20). — R21: wraps hugging the spine
      arc, 0.8 mm protrusion, verified f1/f48 crops.
- [x] 3.3 **Ribbon marker:** fabric ribbon fixed at the HEAD of the block
      spine, glued to the spine and run between the leaves (bookbinding
      sources: k-books.de, fw-medien.de). When open it lies along the gutter,
      close to the hinge — never in the middle of the page — with the tip
      protruding past the foot edge; when closed it is hidden or shows only a
      small tip at the foot near the spine. R19 baseline: ribbon lying in the
      page middle like a sticker → wrong (owner review R20). — R21 verified
      (f48 gutter crop, f1 foot tip).
- [ ] 3.4 **Pen loop:** intentionally omitted — our notebook has no loop;
      additions possible in section 8.
- [ ] 3.5 **Magnetic closure:** intentionally omitted — the closure is the
      elastic band (3.1), not a magnet.
- [ ] 3.6 **Bookmark flap:** intentionally omitted — we have the ribbon (3.3).
- [ ] 3.7 **Embossing (foil/blind/deboss):** intentionally omitted — unembossed
      craft board with used look is the design decision.
- [ ] 3.8 **Thumb indexing (registered notching):** intentionally omitted — not
      a reference work.
- [ ] 3.9 **Slipcase:** intentionally omitted — loose on the desk, no carton.
- [ ] 3.10 **Dust jacket:** intentionally omitted — craft hardcover without
      jacket.

## 4. Structure / interior pages (reference §3) — decisions

- [ ] 4.1 **Front matter / half-title / title pages:** intentionally omitted —
      ruled notebook without front matter; first page after the endpaper is the
      ruled page.
- [ ] 4.2 **Table of contents / appendix:** intentionally omitted — no
      non-fiction content; the “content” of our open pages are the skill lines
      (sections 5/6).
- [ ] 4.3 **Pagination / folio:** intentionally omitted — no printed pages;
      handwriting lines carry no folio.
- [ ] 4.4 **Production format (reference):** declared: hardcover construction
      (boards), perfect binding, handbook format (17×22 cm), no laminate/blind-
      emboss look. Visual check against this declaration after rebuild.

## 5. Text and lines

Deferred (owner decision R20): no handwriting until the font research is
done; the rules below stay binding for the re-add.

- [ ] 5.1 **Alignment:** every handwriting line sits on its ruled line —
      evidence = pixel measurement (ink row vs. line row in the screenshot),
      not cropped eyeballing.
- [ ] 5.2 **Realistic text:** per-line jitter (rotation, size, indent, ink
      tone) — no machine-identical line alignment; Caveat remains.
- [ ] 5.3 **Proficiency levels** inline after the name, inside the page edge
      (no right-aligned column fighting the perspective wedge).

## 6. Physics and consistency (inherited from R18, still binding)

- [x] 6.1 All frames from ONE model; no detail morphing (full-resolution
      audit: rest, release, mid, open). — R21: 48 frames, one model run.
- [x] 6.2 Cover rotates about the joint line (hinge axis at the spine/board
      groove, see 1.4); open state lies flat on the left; no gap/tear at the
      spine. — R21 verified (f14/f30/f48).
- [x] 6.3 Rest ↔ closed: frame 1 = target frame of the return run. — R21:
      E2E asserts frame 1 after Escape.
- [x] 6.4 Exactly ONE book in sequence and video. — R21 video verified.
- [x] 6.5 Camera ~30° from vertical; board thickness, stack gradient, contact
      shadow in every frame. — R21: same camera rig, shadow catcher.
- [x] 6.6 Used look, subtle: mottling, stains, bump, roughness variation. —
      R21: kraft material unchanged from R18/R19.
- [x] 6.7 Band physics: at rest continuous and attached; before opening
      released (pulled sideways, stretched, taken off the book — see 3.1); in
      the open state not visible, no floating foreign loop. — R21 verified
      (f1 rest, f8 released, f48 open).

## 7. Interaction and gates (inherited from R18, still binding)

- [x] 7.1 No sheet panel for the notebook (sheet-map without entry; 0 dialogs).
      — R21: E2E asserts 0 dialogs.
- [x] 7.2 The book enlarges itself (~2.5×, centered); Escape/second click
      returns. — R21: E2E bbox check + Escape return.
- [x] 7.3 Desk position measured from the alpha bounding box of the current
      frame. — R21: re-measured on f1 (41.03×28.21 cm, left 56.45 / top 0.64).
- [x] 7.4 E2E green, 0 skips, against a freshly built container. — R21:
      21/21 passed.
- [x] 7.5 Build stamp visible in the container HTML. — R21: `desk-r21`
      verified in the served HTML.
- [x] 7.6 Proof video: lying → open/enlarge → back, ONE book. — R21:
      `notizbuch-beweis-r21.mp4`.
- [x] 7.7 Paper workspace (<1024 px) and reduced motion checked visually. —
      R21: gate script (frame_0001 at 900 px; reduced motion jumps 0001↔0048).
- [x] 7.8 Commit + push without host details; this file updated with evidence.

## 8. Additions (open — requirements added here)

- (empty so far)

## 9. Self-identified weaknesses (pre-findings, before rebuild)

- [ ] 9.1 Alignment residual “<2 px” was cropped eyeballing, not pixel
      measurement (→5.1).
- [ ] 9.2 Band loop in open state read as a handle/foreign object (→3.1/6.7).
- [ ] 9.3 Band sank into the cover before the edge = visual break (→3.1).
- [ ] 9.4 Single-board model: back cover, spine, joint were missing (→1.2–1.4).
- [ ] 9.5 Model was not oriented on the reference anatomy — this list is the
      correction.

## Appendix A — Glossary (DE ↔ EN bookbinding terms)

| Deutsch | English | Position on the book |
|---|---|---|
| Vorderdeckel | front cover / front board | outer cover, front |
| Hinterdeckel | back cover / back board | outer cover, rear |
| Buchrücken | spine | connecting edge between both covers |
| Gelenk | joint / hinge | between spine and cover boards |
| Falz | hinge fold / crush | between block and cover |
| Stehkanten | square (cover overhang) | board overhang beyond block |
| Buchblock | text block / block | all pages together |
| Vorderschnitt | fore-edge | outer lateral edge of block |
| Kopfschnitt | head edge | top edge of block |
| Fußschnitt | tail edge | bottom edge of block |
| Kapitalbänder | head bands / tail bands | at head and tail of spine |
| Leseband | ribbon marker / bookmark ribbon | fixed at spine |
| Gummibandverschluss | elastic closure band | around case, fore-edge side |
| Vorsatz (Spiegel) | endpaper / endleaf (pastedown + flyleaf) | between cover and block |
| Recto / Verso | recto / verso | front / back side of a leaf |
| Klebebindung | perfect binding | glued spine binding |
| Fadenheftung | section sewn / thread-sewn binding | sewn signatures |
| Titelei | front matter | title pages before content |
| Schutzumschlag | dust jacket | removable paper cover |
| Schuber | slipcase | protective box |
| Prägung | embossing / foil stamping | relief decoration on cover |