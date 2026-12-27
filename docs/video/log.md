# Opening sequence video: production log

Every paid generation, with model, settings, cost and verdict. Newest at the bottom.

## 13 December 2026

Approved by Brandon in chat: three keyframes (quoted about $0.20) and a 2x Topaz upscale of seven source frames (quoted about $0.62).

### Upscales: `docs/video/frames/upscaled/`

Model `topazlabs/standard-v2/image-upscale`, `upscale_factor` 2, `face_enhancement` off, jpeg. Input: the PDF-size copies in `docs/video/frames/`.

| File | Size | Cost |
| --- | --- | --- |
| flight.jpg | 3344x1882 | $0.088 |
| runway.jpg | 3344x1882 | $0.088 |
| cockpit.jpg | 3344x1882 | $0.088 |
| s-bar.jpg | 3072x2048 | $0.088 |
| f-crabdip.jpg | 3072x2048 | $0.088 |
| f-burger.jpg | 3072x2048 | $0.088 |
| f-ribs.jpg | 3072x2048 | $0.088 |

Checked the eagle's face in `s-bar.jpg` side by side: same drawing, cleaner edges, nothing invented. The 3:2 frames (bar and food) still need cropping or extending to 16:9 before they go into a video model.

### Keyframes: `docs/video/keyframes/`

Model `google/nano-banana-3/edit`, `aspect_ratio` 16:9, `resolution` 2k (output 2720x1530). About $0.071 each, double the listed $0.034, so only one version of each was made to stay inside the approved amount.

| File | References | Verdict |
| --- | --- | --- |
| K2-a.jpg | `frames/flight.jpg`, `frames/s-bar.jpg` | Strong cinematic frame, but the eagle came out as a lifelike real bird, not the cartoon mascot with ink outlines seen in `s-bar.jpg` and `flight.jpg`. The nose is bare metal with no red spinner in view. Gauges carry small numerals. Needs Brandon's call. |
| K4-a.jpg | `frames/runway.jpg` | Works: lit runway with approach and green threshold lights, orange horizon band under navy cloud, water either side. Faint threshold stripes but no readable numbers. Likely better than the canvas approach. |
| K7-a.jpg | `frames/s-bar.jpg`, `frames/ref-draft-pour.jpg` | Works: plain black handle, unbranded glass, pour into a forming head, hand at frame edge. Background tap handles have blurred labels and a bar mat has a blurred white mark; light is a little cooler than the bar shot. |

`frames/ref-draft-pour.jpg` is a draft-tap photo found inside the brand guide PDF (1024x1536), used as the pour reference for K7.

Total spent this round: about $0.83. Balance after: $32.65 available.

### K2 redo (approved by Brandon in chat, quoted about $0.07)

| File | References | Cost | Verdict |
| --- | --- | --- | --- |
| K2-b.jpg | `frames/flight.jpg`, `frames/s-bar.jpg` | $0.059 | The eagle is now on model: cartoon mascot with ink outlines, yellow beak, smile, cap and goggles, sheepskin collar, flag patch, white cartoon gloves. Still off: blue afternoon light rather than golden hour (shot 1 is sunset gold), invented lettering on the panel placards and numerals on the dials, the red spinner hidden behind the propeller blur, and a busy canopy frame across the view ahead. |

Total spent so far: about $0.89.

### K2-b edit (approved by Brandon in chat, quoted about $0.07)

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| K2-c.jpg | `keyframes/K2-b.jpg`, edited | about $0.05 | Use this one for shot 2. Golden-hour light across sky, river, canopy, cap and collar; the main dials are plain. A few tiny labels remain at the bottom edge of the panel, mostly under the letterbox. The eagle is unchanged from K2-b. The right-hand sky is still a little cool. |

Total spent so far: about $0.94. Balance: $32.54.

### Squadron Patch on the bar frame (approved by Brandon in chat, quoted about $0.07)

Brandon asked for the 01 Squadron Patch on the eagle's jacket. Placed on the left chest of the bar frame only (shot 8 and the home page hero), where he faces camera. Not added to the cockpit, flight or runway frames: too small or at too steep an angle to read.

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| frames/s-bar-patch-raw.jpg | `frames/upscaled/s-bar.jpg` + `frames/ref-squadron-patch.jpg` + `site/img/m-jackets.jpg`, Nano Banana 3 Edit, 3:2, 2k, thinking high | $0.082 | Embroidered look and placement are right, the rest of the frame is unchanged, "THE LANDING STRIP" and "BAR & GRILL" are correct, but the hometown line came out "MHDDLE RIVER, MO". Not usable as is. |
| frames/s-bar-patch.jpg | raw file above, patch replaced locally with ffmpeg | free | The real patch artwork from `ref-squadron-patch.jpg` fitted over the generated patch (188x201 at 1656,936), graded to the bar light, with grain and a soft shadow. All lettering correct. Slightly flatter than real embroidery. This is the candidate start and end frame for shot 8, and the hero image if Brandon keeps the patch. |

`frames/ref-squadron-patch.jpg` (1254x1254) and `frames/ref-eagle-icon.jpg` (1254x1254, the eagle head icon) are the largest copies of those logos found in the brand guide PDF.

The site hero (`site/img/s-bar.jpg`) is not changed yet. Swap it for the patch version only when shot 8 is final, so the last video frame and the hero stay identical.

Total spent so far: about $1.02. Balance: $32.46.

### K2 in the logo style, facing forward (approved by Brandon in chat, quoted about $0.16 for two)

Inputs: `keyframes/K2-c.jpg`, `frames/ref-eagle-icon.jpg`, `site/img/logo-mascot.png`; Nano Banana 3 Edit, 2k, thinking high.

| File | Cost | Verdict |
| --- | --- | --- |
| K2-d.jpg | $0.105 | Goggles down with blue lenses, logo-style head and beak, facing forward along the cockpit. Closed canopy. |
| K2-e.jpg | $0.156 | Same, with a friendlier smile. Closed canopy. |

The pair cost $0.26 against the $0.16 quoted: thinking high and three references raised the price. Default thinking is used from here on. Both are superseded because of the open-cockpit rule below.

### Open cockpit (Brandon, 13 Dec)

The P-40 is flown with the canopy slid back: the eagle's head and shoulders are out in the air, as in `runway.jpg` and the logo. Added to the aircraft lock in `prompts.md` and to the checklist in `README.md`. Approved by Brandon in chat: fix the flight frame and redo K2.

| File | Inputs | Cost | Verdict |
| --- | --- | --- | --- |
| frames/flight-open.jpg | `frames/upscaled/flight.jpg` + `frames/runway.jpg`, edit, 2k, default thinking | $0.072 | Use for shot 1. Canopy slid back, head and scarf out in the slipstream, everything else unchanged. |
| keyframes/K2-f.jpg | `keyframes/K2-d.jpg` + `frames/ref-eagle-icon.jpg` + `frames/runway.jpg`, 2k, default thinking | $0.061 | Use for shot 2. Open cockpit with a small front windscreen, sky overhead, logo-style eagle with goggles down looking forward along the nose, scarf in the wind. Sky is bluer than shot 1, a few small numerals remain on the dials, the red spinner is hidden. |

Total spent so far: $1.42. Balance: $32.06.

Storyboard of the current frame for every shot: `docs/video/storyboard/` (also published as a private artifact).

### Hero eagle references

Brandon sent the "Profile icon, upgraded" portraits from brand guide page 28. Found in the PDF as transparent images and saved as `frames/ref-eagle-ace.png` (1128x1146, the Ace: goggles up on the cap, open smile, scarf) and `frames/ref-eagle-wink.png` (1115x1138, the Wink). They are the target look for the eagle, and the Wink shows how his wink is drawn, which answers the broken sunglasses in shot 8.

Storyboard published as a private artifact: https://claude.ai/artifact/Gi1PTbw12xDLSvC7DpuSGb. Phone-crop check: in shot 2 the eagle sits outside the 390px crop, so that shot needs its focus point moved right when it goes into the page.

### Eagle redrawn as the hero eagle (approved by Brandon in chat, quoted about $0.25)

Reference: `frames/ref-eagle-ace.png` and `frames/ref-eagle-wink.png`. Nano Banana 3 Edit, 2k, default thinking.

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| frames/flight-ace.jpg | `frames/flight-open.jpg` + the Ace | $0.062 | Use for shot 1. The Ace's face, goggles up on the cap, open smile, scarf in the wind; open cockpit and everything else unchanged. |
| keyframes/K2-g.jpg | `keyframes/K2-f.jpg` + the Ace | $0.064 | Use for shot 2. The Ace from behind and to his right, looking forward along the nose with an open smile, goggles up; open cockpit unchanged. Upper sky still a little blue. |
| frames/s-bar-wink.jpg | `frames/s-bar-patch.jpg` + the Wink | $0.062 | Use for shot 8 and, once final, the home page hero. Sunglasses gone; the Wink's face with goggles up and a clean wink. Only the head and the shirt V changed (now white chest feathers); the squadron patch lettering is still correct. The head is rendered softer and more 3D than the flat-drawn jacket. |

Total spent so far: $1.60. Balance: $31.88.

`frames/ref-hangar-mugs.jpg` (1448x1086): the Hangar member-mug wall from the brand guide, the reference for the etched Landing Strip mug Brandon asked about for shot 7.

Decision (Brandon, 13 Dec): shot 7 keeps the plain unbranded pint glass (`keyframes/K7-a.jpg`), not the etched Hangar mug.

Open (Brandon, 13 Dec): the windscreen in shot 2 (`keyframes/K2-g.jpg`) is a small curved deflector and should match shot 1's larger framed P-40 windscreen, so the plane reads as the same aircraft. Quoted one Nano Banana 3 edit, about $0.07; waiting for a yes.

### Shot 2 windscreen (approved by Brandon in chat, quoted about $0.07)

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| keyframes/K2-h.jpg | `keyframes/K2-g.jpg` + `frames/flight-ace.jpg` | $0.078 | Use for shot 2. The small curved deflector is replaced by the P-40's framed windscreen from shot 1 (olive-drab riveted frame, flat front and side panels); open sky over his head, everything else unchanged. |

### Food frames checked against the menu (13 Dec)

- Stack Burger (`frames/upscaled/f-burger.jpg`): matches the menu (Angus patty, American cheese, fried onions, pickles, spicy mayo, brioche, kettle chips). Keep.
- Korean BBQ Ribs (`frames/upscaled/f-ribs.jpg`): matches (glazed baby backs, fries, slaw). Keep.
- Crab Dip (`frames/upscaled/f-crabdip.jpg`): shows soft pretzels and toast points. Brandon: the restaurant serves it with homemade pita chips. Needs an edit. The menu text in `docs/website-brief.md` and `site/data/menu.json` still says "with veggies, toast and pretzels".
- No photos of the real dishes were found online (listings carry no food photos; Yelp and Instagram did not return pages). Phone photos of the real plates from the owners would be the best references.

Total spent so far: $1.68.

### Food frames remade to the current menu (approved by Brandon in chat, quoted about $0.23)

The refuel cuts are now crab dip, crab cakes and the Smash Burger. The Korean BBQ ribs are off the menu.

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| frames/upscaled/f-crabcakes.jpg | `frames/f-crabcakes.jpg` (brand guide PDF), Topaz 2x | $0.088 | Matches the menu: broiled crab cakes, mashed potatoes, vegetables. |
| frames/f-smashburger.jpg | `frames/upscaled/f-burger.jpg`, Nano Banana 3 Edit | $0.055 | Double patties, American cheese, dill pickles, spicy mayo, brioche, chips; fried onions removed. Patties a little thick for a true smash burger. |
| frames/f-crabdip-pita.jpg | `frames/upscaled/f-crabdip.jpg`, Nano Banana 3 Edit | $0.055 | Homemade pita chips with Old Bay in place of pretzels and toast, per Brandon. The wedges read more like toasted soft pita than crisp chips. The printed menu says carrots, celery and baguette: still to confirm with the owners. |

16:9 crops in `frames/16x9/`. Total spent so far: $1.88. Balance: $31.60.

### First video draft (approved by Brandon in chat: "test one shot")

| File | Model and settings | Cost | Verdict |
| --- | --- | --- | --- |
| raw/shot-01-draft.mp4 (not in git) | `bytedance/seedance-2.5/image-to-video`, start frame `frames/flight-ace.jpg`, 5 s, `draft: true` (480p, 854x480, 24 fps), audio off | $0.63 ($0.126/s, the listed rate: draft mode is not cheaper) | Plane holds frame and the river slides past below, so it reads as flying left; propeller stays a blur; open cockpit and the Ace stay on model; scarf streams; camera eases in. But in the middle (about 1.5 to 3.5 s) he turns to camera with a closed beak and a straight stare that reads as stern. Brandon: he must look friendly, a little fierce, never mean. Rule added to the character lock in `prompts.md` and the checklist in `README.md`; rerun needed. |

Remaining draft estimate at $0.126/s: shots 2, 3, 4, 5, 7 and 8 at 5 s and the three food cuts at 4 s, 42 s in all, about $5.30.

Total spent so far: $2.51. Balance: $30.97.

### Crab dip corrected (Brandon, 13 Dec: "it is served with baguette, carrots, and celery")

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| frames/f-crabdip-baguette.jpg | `frames/upscaled/f-crabdip.jpg`, Nano Banana 3 Edit | $0.058 | Use for shot 6a and the site. Pretzels removed, toasted baguette slices kept, carrot and celery sticks added; the skillet is unchanged. Matches the printed menu. `f-crabdip-pita.jpg` is kept but not used. |

Site images now use new file names so no cache serves the old ones: `f-crabdip-baguette.jpg`, `f-smashburger.jpg`, `f-crabcakes-hd.jpg`, and `s-bar-hd.jpg` (from the Topaz upscale) for the bar header on the menu.

Total spent so far: about $2.57.

### Eagle crab dip picture fixed (Brandon, 13 Dec)

| File | Input | Cost | Verdict |
| --- | --- | --- | --- |
| frames/s-crabdip-baguette.jpg | `site/img/s-crabdip.jpg` (brand guide) + `frames/ref-eagle-ace.png`, Nano Banana 3 Edit, 2:3, 2k | about $0.06 | Pretzels gone; baguette slices, carrot and celery sticks; he scoops with a baguette slice. Eyes fixed: both look the same way, at the scoop, instead of one staring ahead (the googly look). Shirt lettering intact. On the home page as `site/img/s-crabdip-baguette.jpg`. |

Total spent so far: $2.63. Balance: $30.85.

### Baltimore fly-over test (Brandon, 23 Dec 2026: "Yes, run the test")

| File | Model and settings | Cost | Verdict |
| --- | --- | --- | --- |
| raw/baltimore-test-a.mp4 (not in git) | `bytedance/seedance-2.5/reference-to-video`, reference `frames/flight-ace.jpg`, 5 s, 480p (854x480, 24 fps), 16:9, audio off | $0.63 ($0.126/s; balance $23.16 to $22.53) | Plane and the friendly eagle stay on model for the whole clip: open cockpit, goggles up, scarf streaming, propeller a blur, travels nose first to the left. City slides past with parallax at sunset: harbor with piers and boats, a glass pyramid, a brick building with smokestacks, brick rowhouses. It reads as a harbor city but is not an accurate Baltimore skyline (the towers are invented). No text or watermark. 480p is soft; a keeper needs 720p or 1080p. |

### Landing scene draft (Brandon, 23 Dec 2026: "I want you to run it")

| File | Model and settings | Cost | Verdict |
| --- | --- | --- | --- |
| raw/landing-draft-a.mp4 (not in git); encoded to `site/video/landing-480.mp4` | `bytedance/seedance-2.5/reference-to-video`, references `frames/flight-ace.jpg` and `site/img/runway.jpg`, 5 s, 480p draft (`draft: true`, 854x480, 24 fps), 16:9, audio off. Prediction and draft id `9f6c1931ee3e4dbbb58a8f2854923c4e` | $0.63 (balance $22.53 to $21.90) | One take. The plane comes down over the wet runway at dusk, touches at about 2.8 s with a little spray and rolls on. Plane and friendly eagle stay on model; the setting matches the runway still. Propeller blades read as blades, not a blur. In the opening sequence it replaces the drawn approach and the runway still. The same take can be finished at 1080p with `bytedance/seedance-2.5/draft-complete` until 30 Dec 2026 (listed $0.246/s, about $1.23), not run. |

### 1080 finals and engine sound (Brandon, 23 Dec 2026: "Yes, make it" and "I want it all 1080")

| File | Tool and settings | Cost | Verdict |
| --- | --- | --- | --- |
| raw/landing-1080-a.mp4 (not in git); encoded to `site/video/landing-1080.mp4` (H.264, 2.5 MB) | Atlas Cloud `bytedance/seedance-2.5/draft-complete`, draft `9f6c1931ee3e4dbbb58a8f2854923c4e`, 1080p, prediction `2d608c3fdbbc4ff7adff7d17aaf140d7` | **$3.51 charged** (about $0.70/s; balance $21.90 to $18.39). The model page lists $0.246/s, which is what was quoted to Brandon ($1.23), so the quote was wrong by $2.28. For the next 1080 final, quote $0.70/s | Same shot as the draft, native 1920x1080. The wheels touch at about 3.15 s (the draft touched at 2.8 s), so `landingTouch` is 3.15. |
| raw/baltimore-1080-a.mp4 (not in git); encoded to `site/video/baltimore-1080.mp4` (H.264, 3.6 MB) | Magnific video upscale, Precision mode, strength 60, 854x480 to 1920x1080, source `raw/baltimore-test-a.mp4` | 2,297 plan credits | Faithful: panel lines, rivets and the jacket flag come up sharp, the eagle's face is unchanged. |
| `docs/video/sound/engine-take-1.mp3`, `engine-take-2.mp3`; mixed to `site/audio/engine.mp3` (16 s, 225 KB) | Magnific sound effect (ElevenLabs), 20 s, two takes: a 1940s single-engine fighter in level flight | 200 plan credits | Both are steady low piston drones. Take 2 has more body above 80 Hz, so it is the one used; the mix adds soft-clipped harmonics above 220 Hz so a phone speaker can reproduce it (25% of the energy is now above 200 Hz; it was 8%). Chosen by measurement, not by ear: Brandon should listen. |


### Lighter clips (Brandon, 27 Dec 2026: C "looks pretty good still", no showstopper)

The site now plays `site/video/baltimore-1080-c.mp4` (1.6 MB) and `site/video/landing-1080-c.mp4` (1.2 MB): the same 1920 × 1080 clips, re-encoded with ffmpeg (`libx264 -preset veryslow -crf 28`, no audio track, faststart). Together 2.9 MB, down from 5.8 MB. The originals moved to `assets-src/video/` and are not published. No cost.
