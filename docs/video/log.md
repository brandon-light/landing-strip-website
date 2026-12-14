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
