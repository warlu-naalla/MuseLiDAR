# MuseLiDAR v2 Presentation Prompt & 20-Slide Blueprint

Send **`ppt_assets.zip`** (unzipped so `ppt_assets/*.png` are accessible) and paste everything below the divider line directly to your presentation agent.

---

Update and regenerate our widescreen (`16:9`) presentation deck into a **20-slide, visual-first, keyword-driven presentation** keeping our exact Dark Navy + Warm Cream visual theme (`#0F1B2D`, `#F7F5F0`, `#FFFFFF` cards with `#E5E0D8` borders and `3px` accent stripes in Copper `#D96B27`, Royal Blue `#2563EB`, and Slate `#94A3B8`).

### Strict Design & Copy Rules
1. **Keywords & Numbers Over Sentences:** Replace prose sentences and dense bullet lists with short **keywords, arrows (`→`), and bold numbers** (`< 10` words per item) so slides act as clean visual anchors while speaking.
2. **Never Crop or Stretch PNGs:** Every chart, diagram, dataset image, and math visual in `ppt_assets/` is already cream/white theme-matched — embed with preserved aspect ratio (`contain`).
3. **Strict Track Separation:** Slides 1–6 MUST NOT mention `SAM 3` or `MuseLiDAR`. Present Track A cleanly first (Slide 6), then Track B (Slides 7–19).
4. **Data Consistency:** Keep all Track B mIoU figures rounded identically to 1 decimal (`11.9 / 30.3 / 62.5 / 64.4`, and `1/10/100%` = `30.0/57.4/74.2`, `31.0/57.1/74.5`, `45.4/61.1/73.9`, `46.2/62.0/75.7`).
5. **Speaker Notes:** Include concise `2–3` spoken sentences in the presenter notes on every slide.

---

### Asset Mapping (`ppt_assets/`)
- Slide 3 (Dataset): `11a_nuscenes_car_sensors.png` + `11b_nuscenes_dataset_samples.png`
- Slide 6 (Track A): `03_tracka_checkpoints.png`
- Slide 7 (Shared Backbone): `12_waffleiron_architecture.png`
- Slide 9 (Baseline Failures): `01_slic_vs_sam3.png`
- Slide 10 (MuseLiDAR Fix): `02b_frustum_weights_full.png` *(4 panels including `d_edge` heatmap + frustum bleed + decay)*
- Slide 11 (MuseLiDAR Loss): `13_muselidar_loss_rendered.png` *(typeset equations — do not retype equations in text!)*
- Slide 12 (Training Curves): `14b_training_curves_2x2.png`
- Slide 14 (PCA): `05_pca_features.png`
- Slide 15 (Label Efficiency): `06_label_efficiency_curve.png`
- Slide 16 (Per-Class IoU): `07_perclass_iou.png`
- Slide 17 (100% BEV): `08_bev_qualitative_100pct.png`

---

### Complete 20-Slide Blueprint

#### Slide 1 · Title Slide (Dark Navy `#0F1B2D` + Concentric Copper LiDAR Rings)
- **Eyebrow:** `PROBLEM STATEMENT 19 · VISION-TO-LIDAR DISTILLATION`
- **Main Title:** **`MuseLiDAR`** *(huge bold title!)*
- **Subtitle:** `Label-Efficient 3D LiDAR Semantic Segmentation via 2D-to-3D Distillation`
- **Footer:** `G S Shashi Samanvith Reddy · Venkateshwarlu Naalla · Rahul Singhal · IIIT Hyderabad · December 2026`
- **Notes:** Introduce MuseLiDAR and our goal: train a LiDAR-only 3D network with scarce labels by distilling knowledge from 2D vision models.

#### Slide 2 · `01 · THE PROBLEM` · Labeling every 3D point is expensive
- **Left Keyword Bullets:**
  - `Dense 3D labels · 16 nuScenes classes`
  - `34,149 keyframes · slow manual annotation`
  - `Rare road users: pedestrians, cones, bicycles`
- **Right Copper-Stripe Card:** Giant `1%` · `283 scans · 7 scenes` · `Can 3D segmentation still succeed?`
- **Notes:** Frame why dense 3D LiDAR annotation is costly and why label efficiency matters most at 1% labels.

#### Slide 3 · `02 · THE DATASET` · nuScenes-lidarseg Multi-Modal Benchmark
- **Layout:** Left (~42% width): `11a_nuscenes_car_sensors.png` (car sensor setup); Right (~55% width): `11b_nuscenes_dataset_samples.png` (6 RGB cameras + 32-beam BEV LiDAR sample); Bottom pill strip.
- **Bottom Keyword Pills (NO prose):**
  - `850 Scenes · 34,149 Scans` *(Navy pill)*
  - `32-Beam LiDAR [x, y, z, inten., r]`
  - `6 RGB Cameras (900×1600)`
  - `16 Semantic Classes`
  - `Splits: 600 SSL | 7 (1%) | 70 (10%) | 700 (100%) | 150 val`
- **Notes:** Show the nuScenes sensor rig: roof 32-beam LiDAR plus 6 surround cameras synchronized at keyframes, annotated into 16 semantic classes.

#### Slide 4 · `03 · THE PIPELINE` · Two-Stage Pretraining & LiDAR-Only Deployment
- **Layout:** Crisp 2-row technical flow diagram with keyword sub-tags below each box (keep generous spacing).
- **Row 1 (`STAGE 1 · UNLABELED 2D→3D PRETRAINING · 600 SCENES · 15 EP · 0 LABELS`):**
  1. `LiDAR [x,y,z,i,r] + 6 Cams` (`20k pts · 448×798`) →
  2. `4-Step SE(3) + Pinhole Proj.` (`LiDAR → Ego → World → Cam`) →
  3. `Frozen DINOv2-B/14 Teacher` (`768-d grid · Region/Bleed Filter`) →
  4. *(Copper outline)* `WaffleIron-48-256 + Proj Head` (`256→768 · Distillation Loss`)
- **Row 2 (`STAGE 2 · DOWNSTREAM & TEST-TIME DEPLOYMENT · 0 CAMERAS`):**
  1. `Drop Cams, Teacher & Proj Head` →
  2. *(Copper outline)* `Keep Pretrained Backbone` (`6.84M weights only`) →
  3. `16-Class Head (CE + Lovász)` (`LP / 1% / 10% / 100% FT`) →
  4. *(Navy pill `#111D30`)* `LiDAR-Only Test Time (Glare · Night · Rain)`
- **Notes:** Contrast Stage 1 and Stage 2 clearly: cameras, SE(3) projections, DINOv2, and projection heads are only used in unlabeled Stage 1, then completely dropped for LiDAR-only Stage 2 and deployment.

#### Slide 5 · `04 · THE LITERATURE` · Three Paradigms & Shared Protocol
- **Strictly NO SAM 3 or MuseLiDAR mention!**
- **3 Clean Accent Cards (Keywords Only):**
  - `BASELINE` (Slate): **Random Init** · `Scratch weights` · `3D labels only`
  - `3D-ONLY SSL` (Slate): **BEVContrast** · `No cameras` · `Dual-view BEV geometry`
  - `2D → 3D` (Blue): **SLidR & ScaLR** · `Image / DINOv2 teacher` · `Point-pixel transfer`
- **Bottom Protocol Pills:** `nuScenes val · 6,019 scans` *(Navy)* · `Linear Probe (frozen)` · `Fine-Tune: 1% · 10% · 100%`
- **Notes:** Introduce the three literature families and define our shared evaluation protocol once.

#### Slide 6 · `05 · TRACK A · LITERATURE CHECK` · Released Checkpoints
- **Strictly NO SAM 3 or MuseLiDAR mention!**
- **Layout:** Left clean 4-row table (`SR-UNet + SLidR` & `MinkUNet34 + BEVContrast`); Right `03_tracka_checkpoints.png`; Bottom muted bridge strip.
- **Table:**
  `SR-UNet (37.8M)` Random `8.2 / 27.4 / 56.0 / 72.8` vs. SLidR `37.9 / 37.9 / 58.7 / 74.3` *(peach)*;
  `MinkUNet34` Random `4.4* / 33.9 / 58.4 / 70.6` vs. BEVContrast `16.8* / 37.6 / 59.3 / 70.9` *(peach)*.
  Footnote: `*MinkUNet34 LP used 10% (20 ep); SR-UNet LP used 100% (5 ep). Refs: SLidR 39.0, BEVContrast 37.9 @ 1%.`
- **Bottom Bridge:** `Different sparse-conv backbones & LP protocols → Build Track B on one unified backbone`
- **Notes:** Released checkpoints match published numbers cleanly, but differing architectures prevent an apples-to-apples 2D vs. 3D comparison.

#### Slide 7 · `06 · TRACK B · SHARED BACKBONE` · `WaffleIron-48-256` Architecture & Controls
- **Replaces old text-heavy Slide 5 — ZERO prose boxes!**
- **Centerpiece Visual (~65% slide height):** `12_waffleiron_architecture.png`
- **Bottom 4 Crisp KPI Pills:**
  - `6.84M Params (Embed 200k · 48-Block 6.64M · Head 4.1k)` *(Navy)*
  - `0.6m Grid · ±50m XY · ±5m Z`
  - `15-Ep SSL · eff_bs=4 · Seed 42`
  - `SHA-Locked: 600 / 7 / 70 / 700 Scenes`
- **Notes:** Walk left-to-right through WaffleIron: 5D points + 16 nearest neighbors feed into 48 alternating 2D SpatialMix (XY, XZ, YZ planes) and ChannelMix blocks under one locked compute budget.

#### Slide 8 · `07 · TRACK B · 4 CONTENDERS COMPARED` · Design Keywords Side-by-Side
- **Layout:** 4 equal-width vertical white cards styled like the 3-card literature slide — **strictly keywords/spec tags only, zero sentences!**
  1. **Card 1 (`BASELINE` · Slate): `Random Init`**
     - *Input:* `5D LiDAR + 16-NN`
     - *Pretraining:* `None (scratch)`
     - *Norm / Head:* `BatchNorm · 16-Class`
     - *Loss:* `CE + Lovász-Softmax`
  2. **Card 2 (`3D-ONLY SSL` · Slate): `BEVContrast`**
     - *Views:* `2× 3D (70° cut · 15% drop)`
     - *Pooling:* `Canonical 0.6m BEV tiles`
     - *Norm / Head:* `BatchNorm · MLP 256→64`
     - *SSL Loss:* `Symmetric InfoNCE (τ=0.07)`
  3. **Card 3 (`2D → 3D` · Blue): `ScaLR`**
     - *Teacher:* `Frozen DINOv2-B/14 (768-d)`
     - *Mask / Bleed:* `None (uniform w=1)`
     - *Norm / Head:* `LayerNorm · Linear 256→768`
     - *SSL Loss:* `Pointwise Cosine`
  4. **Card 4 (`OURS · 2D → 3D` · Copper): `MuseLiDAR`**
     - *Regions:* `SAM 3 (13) + SLIC-150 fill`
     - *Bleed Filter:* `Depth P_15 Δz + d_edge`
     - *Norm / Head:* `LayerNorm · Linear 256→768`
     - *SSL Loss:* `w-Cosine + 0.1 Region InfoNCE`
- **Notes:** Compare all four Track B entries at a glance using exact design choices under the same WaffleIron backbone.

#### Slide 9 · `08 · BASELINE LIMITATIONS` · What Fails in Existing Models
- **Layout:** Top row: 3 concise failure cards (keywords + metric only); Bottom: `01_slic_vs_sam3.png`.
  - **`Random Init` Failure:** `No semantic prior` · `30.0% @ 1%` · `Rare classes collapse`
  - **`BEVContrast` Failure:** `Geometry only (no texture)` · `31.0% @ 1% (+1.0)` · `Blind to small semantics`
  - **`ScaLR` / SLIC Failure:** `Uniform w=1` · `Parallax bleed behind cars` · `SLIC cuts trucks/poles · Edge blur`
- **Bottom Visual:** `01_slic_vs_sam3.png`
- **Notes:** Explain concrete failure modes: random init starves at 1%, BEVContrast misses textures/semantics, and mask-free / SLIC-based 2D distillation suffers from parallax bleed and superpixel fragmentation.

#### Slide 10 · `09 · OUR FIX · MUSELIDAR` · Masks, Frustum Trust & Region Contrast
- **Layout:** Left (~38% width): 3 numbered keyword strips + 3 small pills; Right (~59% width): `02b_frustum_weights_full.png` *(showing all 4 visuals including `Mask-Edge Distance d_edge`, `2D Regions`, `Frustum Confidence w_i`, and `Decay Curve`)*.
- **Left 3 Strips:**
  - `1 · SAM 3 + SLIC Regions` — `13 concepts · 80.4% coverage · smallest-first · 144,654 cached`
  - `2 · Depth + Edge Trust` — `P_15(m) Δz decay (σ_z=0.6m) · d_edge fade (σ_e=4.0px) · w̄=0.265`
  - `3 · Region Contrast` — `Mask-pooled InfoNCE (λ=0.1) · object-level separation`
- **Bottom Left Pills:** `4.44 GiB Cache` *(Navy)* · `4.1 GB VRAM · Fits 11 GB 2080 Ti`
- **Notes:** Point directly to the four panels on the right: SAM 3 + SLIC maps clean object polygons (top-left), d_edge maps boundary uncertainty (top-right), green/red projections show bleed suppression in 3D space (bottom-left), and weights drop sharply beyond 0.6 m depth overshoot (bottom-right).

#### Slide 11 · `10 · MUSELIDAR OBJECTIVE` · Loss Function Formulation
- **Layout:** Centered large `13_muselidar_loss_rendered.png` (~72% slide height) + 3 clean bottom keyword chips.
- **Bottom Chips:**
  - `Special Case: w_i=1, λ=0 ⇒ Exact ScaLR`
  - `SSL Only · Dropped Before Test Time`
  - `Downstream: CE + Lovász-Softmax`
- **Notes:** Walk through the three rendered formulas cleanly: frustum trust weights down-weight occluded and boundary points, weighted cosine pulls reliable 3D points to DINOv2, and region InfoNCE contrasts pooled masks.

#### Slide 12 · `11 · TRAINING DYNAMICS` · SSL Pretraining & Downstream Val Curves
- **Layout:** Full-width visual `14b_training_curves_2x2.png` + 2 crisp takeaway pills below.
- **Bottom Pills:**
  - `SSL (15 ep): L_region drops 3.82 → 1.90 · L_point → 0.245`
  - `Downstream: 1% jumps @ ep 5 (46.2%) · 100% climbs fastest to 75.7%`
- **Notes:** Show training stability across both stages: top curves track smooth 15-epoch SSL optimization, while bottom curves reveal rapid 1% few-shot adaptation at epoch 5 and steady 100% convergence.

#### Slide 13 · `12 · TRACK B · LINEAR PROBE` · Frozen Representation Quality
- **Layout:** Crisp vector horizontal bars (`Random 11.9%`, `BEVContrast 30.3%`, `ScaLR 62.5%`, `MuseLiDAR 64.4%`) + clean KPI banner: `2D Teachers > 2× 3D-Only SSL · MuseLiDAR +1.86 over ScaLR`.
- **Notes:** Freezing the backbone and training only a 4,112-weight linear classifier shows pure feature quality: 2D teachers double BEVContrast, with MuseLiDAR highest at 64.4%.

#### Slide 14 · `13 · FEATURE SPACE` · Unsupervised Semantic Clustering
- **Layout:** `05_pca_features.png` + crisp keyword footer: `Before SSL: Raw XYZ Coordinates` | `After 15-Ep MuseLiDAR (0 Labels): Vehicles · Road · Foliage Separate`.
- **Notes:** PCA projection confirms without any 3D labels that pretraining shifts point representations from raw coordinates into clean semantic groups.

#### Slide 15 · `14 · TRACK B · LABEL EFFICIENCY` · `1% → 10% → 100%` Curve *(ENHANCED)*
- **Layout:** Left (~57%): `06_label_efficiency_curve.png`; Right (~40%): compact table on top + **3 bold KPI delta cards stacked cleanly below (no dull footnote paragraph!)**.
- **Right Compact Table (`1% | 10% | 100%`):**
  - `Random Init`: `30.0 | 57.4 | 74.2`
  - `BEVContrast`: `31.0 | 57.1 | 74.5`
  - `ScaLR`: `45.4 | 61.1 | 73.9`
  - `MuseLiDAR`: `46.2 | 62.0 | 75.7` *(peach)*
- **3 Crisp KPI Cards Below Table:**
  1. *(Copper accent)* **`+16.2 pts` @ 1%** (`283 scans · 1% Final-Ep: 44.2 vs 44.5`)
  2. *(Blue accent)* **`+4.5 pts` @ 10%** (`2,817 scans vs. Random`)
  3. *(Navy accent)* **`75.7%` @ 100%** (`Top 20-ep Convergence`)
- **Notes:** Label efficiency peaks where labels are scarcest (+16.2 points at 1% over random init), narrows at 10%, and converges around 74–75.7% at 100%.

#### Slide 16 · `15 · TRACK B · PER-CLASS IMPACT` · Small Objects & Trade-Offs
- **Layout:** `07_perclass_iou.png` (~68% height) + 3 ultra-short keyword strips below (`LP Wins: Ped +8.1 · Cone +8.5 · Bike +6.4 · Car +4.8` | `1% FT: Moto +14.4 · Cone +3.4 · Truck -14.2` | `Tail Limits: Barrier 0% @ 1% · Bike ~35% @ 100%`).
- **Notes:** Fine masks lift small road users strongly on frozen probing (+8.1 pedestrian, +8.5 cone), while 1% FT shows mixed variance on a 7-scene split.

#### Slide 17 · `16 · TRACK B · 100% PREDICTIONS` · Qualitative BEV & Recall
- **Layout:** Left (~64%): `08_bev_qualitative_100pct.png`; Right (~33%): keyword Confusion Matrix card (`Road 98% · Car 96% · Bus 94% · Truck 92%`, `Bicycle 54% (vs ScaLR 48%)`, `Top Errors: Bike→Manmade 18% · C.Veh→Truck 17%`).
- **Notes:** Predictions preserve road corridors and vehicles cleanly with LiDAR alone, lifting bicycle recall 6 points over ScaLR.

#### Slide 18 · `17 · SCIENTIFIC HONESTY` · Caveats & Next Controls
- **Layout:** 2×2 keyword cards (slate stripe):
  1. **Single Seed (42):** `1% (+0.8) & 10% (+0.8) near noise · LP (+1.9) clearest`
  2. **13 Class Prompts:** `Taxonomy alignment in SAM · Test generic "object" prompt`
  3. **Bundled + LayerNorm:** `Masks + weights (w̄=0.265, 4px vs 14px) + 2D LayerNorm together`
  4. **Val Picking & 20-Ep 100%:** `1% peaks early · 100% reflects 20-ep speed, not ceiling`
- **Notes:** Present all four methodological controls transparently before Q&A.

#### Slide 19 · `18 · TAKEAWAYS` · Train With Cameras, Deploy LiDAR Alone (Dark Navy `#0F1B2D`)
- **3 Bold Numbered Takeaways:**
  1. `2D teachers > 2× 3D-only SSL on frozen features (64.4 vs. 30.3 mIoU) · 0 cameras at test`
  2. `Biggest payoff at scarce labels: +16.2 mIoU @ 1% (283 scans) → converges by 100%`
  3. `Mask + bleed weights sharpen small classes in LP · generic-prompt & w_min controls next`
- **Footer:** `Next: generic "object" SAM · w_min=0.2 & LayerNorm controls · SemanticKITTI & Waymo`
- **Notes:** Close cleanly on Problem Statement 19: camera knowledge transfers to a camera-free LiDAR model most powerfully under scarce labels.

#### Slide 20 · `REFERENCES` · Datasets, Backbones & Methods
- **Layout:** Warm Cream `#F7F5F0`, clean 2-column white card grid (`4` concise citations per column, muted slate typography):
  1. **nuScenes:** Caesar et al., *CVPR 2020* (Motional)
  2. **WaffleIron:** Puy, Boulch & Marlet, *ICCV 2023*
  3. **SLidR:** Sautier et al., *CVPR 2022*
  4. **BEVContrast:** Sautier et al., *3DV 2024*
  5. **ScaLR:** Puy et al., *CVPR 2024*
  6. **DINOv2:** Oquab et al., *TMLR 2024*
  7. **SAM 3:** Carion et al. (Meta AI), *arXiv:2511.16719, 2025*
  8. **Lovász-Softmax:** Berman et al., *CVPR 2018* · **SLIC:** Achanta et al., *TPAMI 2012*
- **Notes:** Thank the audience and invite questions.
```
