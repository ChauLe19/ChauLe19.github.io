# Three-Dimensional Display Technologies

---

**Paper:** Geng, J. (2013). Three-dimensional display technologies. *Advances in Optics and Photonics*, 5(4), 456–535. [doi:10.1364/AOP.5.000456](https://doi.org/10.1364/AOP.5.000456) · PMC4269274

---

## The Core Problem

The world around us is three-dimensional, yet every screen we look at is flat. For decades, displays have reproduced the visual world accurately in two axes while discarding the third — depth. The human brain devotes nearly half its processing capacity to interpreting visual information, and a significant portion of that work is reconstructing depth from a rich set of cues that flat screens simply cannot provide.

Geng's 2013 review systematically maps the entire landscape of technologies attempting to close this gap: how they work, how they differ, and what trade-offs each involves.

> "There is no single technique that can be applied to each and every specific application scenario." — Geng, Section 7

---

## How the Brain Sees Depth

Before surveying technologies, the paper grounds the reader in the biology. Human depth perception draws on two classes of cues: **physical** and **psychological**.

### Physical Depth Cues

These are properties of the visual system itself:

| Cue | Description |
|-----|-------------|
| **Accommodation** | The lens changes curvature to focus at different distances, signaling depth. |
| **Convergence** | Both eyes rotate inward to fixate on a near object; the angle signals closeness. |
| **Binocular Disparity** | Each eye sees the scene from a slightly different angle. The brain fuses these into stereo depth. |
| **Motion Parallax** | Near objects move faster across the visual field than far ones when the viewer moves. |

| ![Binocular disparity geometry](https://upload.wikimedia.org/wikipedia/commons/2/25/En.hoofdrichting.v2.svg) |
|:---:|
> *Binocular disparity: the two eyes view the world from slightly offset positions, and the brain uses the angular difference to compute depth.*

### Psychological Depth Cues

These are learned inference rules the brain applies to flat images: linear perspective, occlusion (near objects block far ones), shading and shadow, texture gradients, and prior knowledge about familiar object sizes. These are the only cues that conventional 2D displays provide — the same tricks a skilled painter uses.

---

## A Taxonomy of 3D Displays

The review classifies 3D display technologies into two broad families: **stereoscopic** systems (requiring eyewear) and **autostereoscopic** systems (no glasses needed). Pseudo-3D techniques — fog screens, graphic waterfalls, on-stage telepresence — are catalogued separately and excluded from the "true 3D" category.

### 1. Binocular Stereoscopic (Glasses-Based)

Uses polarized, active-shutter, or anaglyph glasses to deliver a different image to each eye. The brain's stereo-fusion system then perceives depth. These are the most commercially mature 3D displays, but they suffer from the **accommodation-convergence conflict** (more on this below).

| ![Anaglyph 3D glasses](https://upload.wikimedia.org/wikipedia/commons/e/e7/Anaglyph_glasses.png) |
|:---:|
> *Red-cyan anaglyph glasses: each lens filters a different color channel, delivering a separate image to each eye.*

| ![Anaglyph 3D image](https://upload.wikimedia.org/wikipedia/commons/0/0a/Hammer_anaglyph_%2814656149338%29.jpg) |
|:---:|
> *A red-cyan anaglyph image — the stereo effect appears when viewed through colored glasses.*

### 2. Multiview Autostereoscopic (No Glasses)

Sends a different image to each eye by directing light in different directions — no glasses needed. Approaches include:

- **Lenticular lens arrays** and **parallax barriers** (refraction/occlusion-based)
- **Illumination-based** systems
- **Diffraction-based** displays
- **Projection-based** multi-projector rigs
- **Eye-tracking** variants that follow the viewer's position

| ![Parallax barrier cross-section](https://upload.wikimedia.org/wikipedia/commons/b/b1/ParallaxBarrierCrossSection.svg) |
|:---:|
> *Parallax barrier: a fine-pitch opaque mask placed in front of the display panel directs different pixel columns to the left and right eyes.*

| ![Lenticular printing principle](https://upload.wikimedia.org/wikipedia/commons/f/f9/Lenticular_printing_principle.svg) |
|:---:|
> *Lenticular lens array: cylindrical micro-lenses focus each eye on a different interleaved column of pixels, achieving glasses-free stereo.*

| ![Lenticular lens ray path animation](https://upload.wikimedia.org/wikipedia/commons/c/c8/Sq3d-angle-refraction.gif) |
|:---:|
> *Animation showing the ray path through a single lenticule and how the viewing angle determines which image the eye receives.*

### 3. Volumetric Displays

Image points (voxels) exist at real physical locations in a volume, rather than on a flat surface. Static-screen designs trap light in a medium; swept-screen designs spin or oscillate a 2D display surface to paint out a volume over time. Both support natural viewing from any angle — but hidden-line removal becomes a fundamental challenge, and moving mechanical parts add reliability concerns.

| ![Voxon VX1 volumetric display](https://upload.wikimedia.org/wikipedia/commons/8/89/VX1_DICOM.jpg) |
|:---:|
> *A Voxon VX1 swept-volume display rendering DICOM medical data — each voxel occupies a real point in 3D space.*

### 4. Digital Holographic Displays

Holography reconstructs the full optical wavefront of a scene, reproducing every depth cue simultaneously. The eye's lens naturally accommodates to whatever depth it focuses on within the reconstructed scene. This is the theoretical ideal — and also the hardest to build (see below).

| ![Hologram viewed from two angles](https://upload.wikimedia.org/wikipedia/commons/5/5f/Holomouse2.jpg) |
|:---:|
> *Two photographs of the same hologram taken from different viewpoints — the reconstructed image shifts with viewing angle, just like a real object.*

| ![Hologram recording process](https://upload.wikimedia.org/wikipedia/commons/7/77/Holograph-record.svg) |
|:---:|
> *Hologram recording: a coherent laser beam is split into a reference beam and an object beam; their interference pattern is captured on film.*

| ![Hologram reconstruction process](https://upload.wikimedia.org/wikipedia/commons/a/a0/Holography-reconstruct.svg) |
|:---:|
> *Hologram reconstruction: illuminating the recorded film with a reference beam diffracts light to recreate the original wavefront.*

---

## The Accommodation-Convergence Conflict

One recurring theme in the paper is the *accommodation-convergence conflict* — an inherent shortcoming of stereoscopic displays.

The human visual system is calibrated so that convergence (where the eyes point) and accommodation (what distance the lens focuses at) are always coupled. You look at something, and your lens simultaneously focuses at that same distance.

Stereoscopic displays break this coupling. The screen is at a fixed physical distance, so the lens must focus there — but the stereo image may simulate an object much closer or farther away, so the eyes converge at a different plane. For close-range viewing (within about 2 m), this mismatch produces visual fatigue and discomfort. It is a **fundamental limitation of the approach**, not an engineering imperfection to be optimized away.

| ![Vergence-accommodation conflict diagram](https://upload.wikimedia.org/wikipedia/commons/b/b7/Vergence-Accommodation_Conflict_Diagram.png) |
|:---:|
> *The accommodation-convergence conflict: in a stereoscopic display the eyes converge on a virtual depth plane while the lens must focus at the screen's physical distance — a mismatch the visual system was never designed to handle.*

Volumetric and holographic displays do not suffer from this because their images exist at real physical locations.

---

## The Holography Problem

Holographic displays are the theoretical ideal: by reconstructing the full optical wavefront of a scene, they reproduce every depth cue simultaneously — the only display type that does.

> "Although holographic 3D display is considered to be the 'holy grail' of 3D display technology, practical implementation of holographic displays still has tremendous technical challenges." — Geng, Section 7

The fundamental barrier is **pixel pitch**. To reconstruct a wavefront with a wide viewing angle, the spatial light modulator (SLM) needs pixels smaller than **1 μm**. State-of-the-art SLMs in 2013 had pixel pitches around 8 μm, producing viewing angles of only a few degrees — a viewing cone too narrow to be practical.

---

## Technology Comparison

| Criterion | Stereoscopic | Multiview Auto. | Volumetric | Holographic |
|-----------|-------------|-----------------|------------|-------------|
| Glasses required | Yes | No | No | No |
| All depth cues supported | Partial | Partial | Most | All |
| Hidden-line removal | Natural | Natural | Difficult | Natural |
| Moving parts | None | None | Often | None |
| Market maturity (2013) | Commercial | Limited | Prototype | Research |
| Accomm.-conv. conflict | Severe | Reduced | None | None |

---

## The Wider Imaging Chain

One of the paper's more important observations is that a 3D display is only one link in a longer chain. Useful 3D imaging requires coherent solutions across six stages:

1. **Acquisition** — capturing depth-aware content
2. **Processing** — encoding and compressing 3D data
3. **Transmission** — bandwidth and latency for volumetric streams
4. **Visualization** — rendering and tone mapping
5. **Display** — the terminal device
6. **Interaction** — allowing the viewer to navigate or manipulate the scene

Advances in display hardware that outpace the other links produce only limited benefits. The paper calls for rigorous standards for 3D display performance assessment so that progress across the chain can be measured consistently.

---

## State of Play & Outlook

Writing in 2013, Geng finds most 3D display technologies still in the prototype or pre-commercial stage. High-end markets — defense visualization, medical imaging, space operations, and scientific research — are absorbing early systems where cost is secondary to capability. Mass-market applications in 3D television, cinema, mobile devices, and gaming remain dependent on resolution and cost improvements that have yet to materialize.

The paper's central conclusion: no single 3D display technology dominates because no single technology satisfies all application requirements simultaneously. The field's diversity is a feature, not fragmentation.
