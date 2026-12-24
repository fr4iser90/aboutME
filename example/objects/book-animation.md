# Desk Opening Animations — Asset Status (Revision R19)

This document records **which image assets exist, what they are used for, and
how the opening animations work physically** — so that no asset is swapped
“silently” and the rest state and the open state always show the same object.

## 1. Goal

All interactive desk objects shall open and close physically (short opener →
panel): the object plays an opening animation, then the document panel
(SheetLayer) grows. When the sheet closes, the object retracts.

- **Envelope** (R14): done — flat CSS geometry, flap swings open at the top.
- **Notebook** (R19): frame sequence from ONE Blender model with complete book
  anatomy (sandwich of back cover + text block + front cover, spine with hinge
  groove, square, head/tail bands, ribbon marker, endpapers, continuous elastic
  band that stays on the book); skills are rendered as handwriting lines on the
  book pages, and the book enlarges itself when opened (no sheet panel).
  Acceptance baseline: `book-anatomy.md`.
- **Folder (Mappe)**: open — still on the R15 pattern (angled rest photo →
  crossfade onto flat cover) and must be rebuilt like the notebook.
- **A4 letter**: open — folded letter, unfolds.

## 2. Non-negotiable rule (owner)

An object must **not** change physically between rest and open state: same
band, same spine, same edges, same used traces. Crossfading two independently
generated views (e.g. angled + top-down) ⇒ the object morphs ⇒ rejected. The
assets must also be **3D-real** (camera angled from vertical, visible text
block / spine thickness, contact shadow) — perfectly orthographic top-down
views read as 2D stickers.

## 3. Asset inventory — notebook (R19)

One source, one object: `frontend/public/images/nb-seq/frame_0001..0025.png` —
25 frames rendered headless from ONE Blender model (Cycles, view transform
`Standard` against AgX desaturation, shadow catcher for the contact shadow,
transparent background). The R19 model follows the book anatomy in
`book-anatomy.md` (source: Typolexikon): Z-stack back cover → back endpaper →
text block (fore-/head-/tail edge with noise irregularity) → front cover;
spine as a half cylinder at the binding edge, recessed 1.2 mm against the
stack half-depth (hinge groove as lip shadow); square: 2.5 mm board overhang
beyond the block; head and tail bands at spine head and tail; ribbon marker at
the spine, lying on the recto when open; front/back endpapers as paper leaves
(when open, the inside of the cover shows paper, not raw board); the elastic
band as ONE continuous strap loop whose lower rail stays anchored under the
back cover (when opening, only the upper rail travels down — the band stays on
the book, no foreign loop); hinge axis at the spine center of the closed
stack. Optics as in R18: camera ~30° from vertical, key light front-top / fill
from the side, mottling + dirt stains + bump + roughness variation for the
used look; paper tone corrected to warm cream (the first approach rendered
grey-green; measurement frame 9: page (199, 176, 142)).

The old R16 single cutouts (`gen-notizbuch-cover/inner/innenseite-cutout.png`)
are unused: three independently generated images could not guarantee object
identity (edges, thickness, band) — exactly the gap R17 closes. Folder assets
(`gen-mappe-*`) stay as in R15 until the folder is rebuilt.

## 4. How the notebook opening works physically

- **One image, no compositing:** `.c-notebook` carries exactly one `<img>`
  (`.nb-seq-img`); the player (`NotebookSeq` in `objects.tsx`) only swaps the
  frame. Rest = frame 1, open = frame 25 — the same image source in every
  phase, therefore no detail can change during the animation.
- **Physics lives in the model:** the cover rotates in the model about the real
  hinge axis (spine center of the closed stack) and, when open, lies flat with
  board thickness on the table surface left of the block; at the 90° phase the
  board thickness is edge-visible — no CSS flip, no flat sticker plane. The
  elastic band is ONE continuous strap loop at rest; before opening it is
  released (pulled sideways, stretched off the front cover, taken off the
  book) and in the open state it lies behind/under the back cover — no band
  strap may cross the open pages (owner decision R20, supersedes the R19
  stay-attached rule for the open state). The cover swings about the hinge
  line at the spine joint; a hinge fold keeps cover and spine connected in
  every frame (`book-anatomy.md` §1.4).
- **Player:** MutationObserver on `is-open` of the holder; `prefers-reduced-
  motion` jumps straight to the target frame. Timings/planned frame count: see
  §6 (R20 judder fix — the R19 player ran 25 frames over 800/450 ms and read
  as janky to the owner).
- **Coupling (R18):** no sheet panel — `sheet-map` no longer knows the
  notebook. The click sets `is-open` and writes `--nb-dx/--nb-dy/--nb-s`
  (LiftManager, measured BEFORE the class switch): the book enlarges centered
  to ~2.5× via CSS. A second click or Escape returns (sequence backward,
  scale 1). Handwriting/skill text on the pages is REMOVED for now (owner
  decision R20): it returns only after the font research (§6.5), and then must
  sit exactly on the ruled lines — measured, never offset.
- **Gate:** E2E checks rest → open → rest across the frame chain plus
  enlargement (bounding box > 1.8×), 0 dialogs, and the skill lines on the
  pages; physicality is audited offline frame by frame (full resolution, not a
  downscaled video view).

## 5. Acceptance checklist — moved to `book-anatomy.md`

The acceptance baseline for the notebook lives, since R19, entirely in
**`book-anatomy.md`**: complete book
anatomy per the Typolexikon source, R19 review mapped to neutral requirements,
R18 carry-over items (physics, interaction, gates), an owner-additions section,
and evidence rules (no checkmark without measurement/frame audit). The former
R18 list in this document is thereby superseded; new points go only into
`book-anatomy.md` §8.

History: the R18 acceptance (A1–D4, all checked) is replaced by
`book-anatomy.md` and superseded by the R19 model rebuild; the R19 assessment
with evidence lives in the same file.

## 6. R20 rework — R21 implemented, ROLLED BACK in R22 (2026-12-24)

Status: the R21 implementation (48 frames, joint-line rig, band release,
ribbon reposition) was reviewed by the owner at frame level and rejected as
worse than R19; R22 rolled the notebook back to the R19 frames (25 frames,
800/450 ms) with the text still removed (R20 decision). The R21 findings are
recorded neutrally in `conflicts.md` §4 and define the goals for the NEXT
careful rebuild — they are NOT implemented in the shipping object. The plan
below stays as the documented direction. Principle (owner):
the objects shall become **small works of art** — every build decision is
documented in `book-anatomy.md` (anatomy) and this file (motion) so that it
can be improved and **reproduced on other objects**.

1. **Spine/joint rig (research done, see sources):** the cover rotates about
   the hinge line at a 3–4.5 mm joint gap; the spine stays with the block; a
   hinge fold (endpaper/spine lining strip) bridges the gap so cover and spine
   stay connected in every phase. Hinge design sources: terriannleidich.com
   (hinge ~3–5 mm, clearance for lay-flat), lionpaper-istyle.com (joint gap
   3.0–4.5 mm), blog.lulu.com (joint = gap for independent cover movement,
   hinge = inner flexible joint).
2. **Band release phase before opening:** frames 1–N1 closed with band; then
   band pulled sideways (+x, toward the fore-edge), stretched (cross-section
   narrows — Poisson), taken off the book and laid behind/under the back
   cover; from frame N2 on no band strap is visible; cover opening follows.
3. **Ribbon marker reposition:** root glued at the spine head (between
   endpaper and block), open-state ribbon lies along the gutter close to the
   hinge, tip past the foot edge; closed state hidden or small tip only
   (`book-anatomy.md` §3.3).
4. **Head/tail bands:** wrapped shells hugging the spine curve at head/tail,
   protrusion ≤ ~1 mm, no tabs (`book-anatomy.md` §3.2).
5. **Text deferred:** no handwriting until fonts are researched; when added,
   ink lines sit exactly on the ruled lines (pixel-measured alignment, §5.1 of
   the anatomy file).
6. **Judder fix:** more frames and longer beats — target ≥ 40 frames, open
   ~1000 ms, close ~700 ms (R19: 25 frames / 800 / 450 ms read as janky).
7. **Future (documented, not built):** page turning requires multi-sheet page
   geometry (at least the top sheets with stack edge and slight curl); the
   owner wants the book flippable later.

## 7. Band release — physical analysis and frame plan (R23 planning, band
element ONLY — owner working rule since R22: one element at a time, own
green light per element)

Working rule (owner, 2026-12-24): each object element is rebuilt separately;
for the band, first understand the physics from literature, document it, get
the owner's green light — nothing is built before that.

### 7.1 Literature base

- **Entropic elasticity & recoil speed:** Wikipedia “Rubber band”: rubber is
  an elastomer; stretching releases heat, releasing absorbs it; the relaxed
  chain network is the high-entropy state, so stored work turns back into
  motion immediately — a released band snaps back fast (model-airplane
  rubber motors use exactly this rapid energy release). Consequence for the
  animation: the release is a FAST beat (2–3 frames), not a slow slide.
- **Poisson thinning:** Wikipedia “Poisson's ratio”: rubber ν ≈ 0.4999
  (≈ incompressible); under uniaxial pull the cross-section shrinks,
  Δd = −d·(1−(1+ε)^−ν); “a stretched rubber band becomes visibly thinner”.
  Consequence: while the band is pulled off the cover, the strap necks down
  (width AND thickness) in proportion to the stretch — no uniform scale.
- **Recoil front & dynamic buckling (the “snap and curl” physics):**
  Proc. R. Soc. A 463(2079):641, “Rubber band recoil”
  (royalsocietypublishing.org/rspa/article/463/2079/641/82087/Rubber-band-
  recoil): on sudden release a stress front travels through the band at
  (near) sound speed, reflects at the held end, and the resulting
  compression front dynamically buckles past the Euler critical length —
  that is the curl/looping (“Schlingen”). PNAS journal club
  (pnas.org, “The simple physics of stretching rubber bands”): the snapped
  band forms round loops because bending energy vs. thickness/modulus/
  curvature decides the loop size; New Scientist 1899842: high-speed
  footage of the recoil; ResearchGate 330152774 “Shooting Rubber Bands”:
  two self-similar retraction modes. Consequence: the release beat is a
  travelling snap + buckle, not a uniform scale-back.
- **Real-world handling:** fountainpennetwork.com (Moleskine band is glued /
  threaded through cover holes; owners replace it when stretched), Reddit
  r/moleskine (stretched band no longer closes the book; users re-tighten or
  wrap it). Consequence: a removed band ends up loose/curled, not as a
  perfect ring; owners often park it around the cover.
- **Owner's real-life observation (paraphrased, R20-O6 + R23 note):** pull
  the band to the right BEFORE opening, let go so it snaps behind the book;
  in real life a part of the band then sticks out at the bottom.

### 7.2 Phase-by-phase physical model (what the animation must show)

- **P1 rest (f1–f3):** loop wraps the book near the fore-edge (R19 geometry,
  unchanged), strap full width, no stretch.
- **P2 pull right (f4–f7):** the strap is pinched on the front cover and
  pulled to the right (fore-edge direction, +x in scene coords). The loop
  slides over the fore-edge corner; the strap span between pinch and book
  edge stretches: length ε up to ~40 %, cross-section necks per Poisson
  (Δd = −d·(1−(1+ε)^−0.5)); the loop tilts/lifts slightly at the pinch side
  and keeps friction contact at the corner. Ease: slow-in (hand accelerates).
- **P3 release snap (f8–f10):** once the loop clears the corner, let go:
  entropic recoil — the band contracts in 2–3 frames (fast ease-out), curls
  because it keeps the wrap curvature plus snap instability, lands on the
  table BEHIND the book (far side from camera); friction kills the curl
  within ~1–2 cm of travel.
- **P4 settled (f11 onward):** relaxed loop lies behind the book; ONE strap
  section sticks out at the foot edge (owner's real-life observation) —
  visible tip at the bottom, no strap across the covers.
- **P5 open (f12–end):** cover opens; the band stays behind the book with the
  foot tip visible. Rest↔close plays the sequence backward (band returns to
  the wrapped loop).

### 7.3 Frame plan (proposal, NOT built)

Sequence grows from 25 to ~34 frames: band phases P1–P4 occupy f1–f11, the
cover opening P5 occupies f12–f34; player timing stays ~800 ms for the open
beat plus ~350 ms for the band beat (or one 1000 ms run with the band beat
compressed into the first third). Only the band object and the cover
keyframes change; spine, ribbon, materials stay exactly as in the shipped R19
model until their own element green lights.

Open questions for the owner (answered together with the green light):
1. Foot tip: visible in the open state too (per real-life observation), yes?
2. Band beat as a separate ~350 ms beat before the open, or compressed into
   one 1000 ms run?

## 8. Open points

- **Folder (Mappe):** same rebuild as R16 (own consistent 3D design + flip),
  once the owner gives the green light.
- **A4 letter:** folded-letter opening still open.