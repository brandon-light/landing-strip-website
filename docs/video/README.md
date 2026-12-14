# Opening sequence video: production plan

Goal: replace the still-photo scenes in the home page opening sequence with generated video clips, so it looks like a film studio made it. The story and the on-screen text stay as they are. The prompts are in `prompts.md`.

## The story

The eagle is out flying at sunset. He is hungry and thirsty and the tank is nearly empty. The nearest refueling station is The Landing Strip Bar & Grill. He turns in, lands at dusk, and refuels: food, a fresh draft beer, and a toast at the bar. The last frame is the home page hero.

## Shot list

Generate each clip at 5 seconds, 16:9, 1080p, 24 fps, no audio. The cut uses 1.5 to 3 seconds of each.

Sound and the radio script (approved 13 December) are in `sound.md`: the clips stay silent, and one mixed audio track plays when the visitor taps Sound on. The radio lines also appear on screen as captions.

| # | Shot | What we see | Source frame | In the cut |
| --- | --- | --- | --- | --- |
| 1 | Evening patrol | Air-to-air: the P-40 flying nose-first at sunset, eagle in the cockpit | `site/img/flight.jpg` | 2.5s |
| 2 | In the cockpit | Over the eagle's shoulder, flying through cloud. The viewer is in the plane | New keyframe K2 | 3.0s |
| 3 | Low fuel | Instrument panel close-up, needles moving | `site/img/cockpit.jpg` | 2.5s |
| 4 | Final approach | Pilot's-eye view down to a lit runway at dusk | New keyframe K4 | 2.5s |
| 5 | Wheels down | The P-40 touches down and rolls out on the wet runway | Ends on `site/img/runway.jpg` | 2.0s |
| 6a | Refuel: crab dip | Macro food shot, steam and bubbling cheese, with baguette, carrots and celery | `docs/video/frames/16x9/f-crabdip-baguette.jpg` | 0.7s |
| 6b | Refuel: crab cakes | Macro food shot, broiled jumbo lump crab cakes | `docs/video/frames/16x9/f-crabcakes.jpg` | 0.7s |
| 6c | Refuel: Smash Burger | Macro food shot | `docs/video/frames/16x9/f-smashburger.jpg` | 0.7s |
| 7 | Draft pour | Beer pouring from a draft tap into a pint glass | New keyframe K7, or text-to-video | 1.5s |
| 8 | Glasses up | The eagle raises his beer at the bar | Starts and ends on `site/img/s-bar.jpg` | 2.5s |

That totals about 18.6 seconds. Treat 18 seconds as the ceiling. If it drags, shorten shots 1, 3 and 4 first. Shots 2, 7 and 8 are the ones the owner asked for by name.

## Making ten clips look like one film

Each clip comes from its own generation, so without rules they will not match. These rules apply to every keyframe, prompt and encode. Added 14 December 2026.

**One look.** Two lighting states only: golden hour outside (shots 1 to 5) and warm tungsten inside (shots 6 to 8). Shot 5 is the hand-over: dusk sky, runway lights already on. Every keyframe is graded to the same reference still before it is used as a start frame, so the model starts from the right colour instead of being corrected afterwards. Reference stills: `site/img/flight.webp` for outside, `site/img/s-bar.webp` for inside.

**One grade at encode.** All clips go through the same ffmpeg colour step (one curve, one saturation value, the same fine film grain) in the encode command, so small differences between generations are evened out. Settle the values on shots 1 and 8 first, then apply them unchanged to the rest.

**One camera language.** The camera always moves forward or holds: a slow push-in, a follow from behind, or a locked-off macro. No orbits, no whip pans, no zooms, no handheld shake. Every prompt names the lens the same way (35mm for the eagle and the plane, 85mm macro for food and the pour) and ends with the same style line, kept in `prompts.md`.

**Cuts that join.** Each cut carries direction or shape across:

- 1 to 2: the plane flies left to right; inside the cockpit the clouds move right to left.
- 2 to 3: his eyes drop to the panel, then the panel fills the frame.
- 3 to 4: the fuel needle points down and left; the runway sits down and left in the windscreen.
- 4 to 5: the runway lights rush toward the lens, then the wheels meet them.
- 5 to 6a: spray off the wet runway, then steam off the crab dip.
- 6c to 7: the round burger bun, then the round rim of the pint glass.
- 7 to 8: the beer rises in the glass, then the glass rises in his hand.

**The eagle stays the same bird.** Use the same character reference (`docs/video/frames/ref-eagle-ace.png`) for every keyframe with him in it. Check each one for the same goggles, jacket, patch and beak colour before making video from it.

**One sound bed.** One mixed track for the whole sequence, as in `sound.md`: engine outside, room tone inside, with the cross-over on the touchdown.

**Order that protects the money.** Grade and approve all keyframes as stills first (cents each). Then one draft per shot. Assemble the rough cut from drafts and judge it as a film before paying for any final. Shots only go to final once the rough cut works.

## Order of work

1. **Confirm tools.** Atlas Cloud should be available as an MCP server. Brandon added it to his Claude account as a connector, so it may already be listed. If it is not, run `claude mcp add --transport http --scope user atlas-cloud https://mcp.atlascloud.ai/mcp`, then `/mcp` to sign in.
2. **Discover models.** Use the Atlas model list and model info tools. Do not guess model IDs or parameter names: read each model's live schema. Atlas's own guidance for the default video route is Seedance 2.5, then Kling 4.0, then Wan 3.0, then Seedance 2.0. You need image-to-video for most shots and start-and-end-frame control for shots 5 and 8, so check which models support a last frame.
3. **Prepare the source frames.** Use the copies in `docs/video/frames/`, not the ones in `site/img/`. They are the same pictures at the largest size found inside the brand guide PDF: flight, runway and cockpit are 1672x941 (already 16:9), the bar and the three food shots are 1536x1024 (3:2), and `s-refuel.jpg` is 900x900. The site copies were shrunk from these. Whether anything larger exists is a question only Brandon can answer: the brand guide pictures look generated, so the files from that tool would be the true originals. If he has none, upscale these 2x with an image upscaler (quote the cost first) and crop or extend every input to exactly 16:9.
4. **Make the three new keyframes** (K2, K4, K7) as still images, using `flight.jpg` and `s-bar.jpg` as character references for the eagle. Show them to Brandon before spending on video. A wrong keyframe wastes every clip made from it.
5. **Draft pass.** Generate each shot once at the cheapest draft setting to check motion and direction. Atlas quotes a price before anything runs. Show Brandon the quote and wait for his yes. Never treat "continue" or "retry" as approval for a new charge.
6. **Review against the checklist below.** Regenerate only the shots that fail.
7. **Final pass** at 1080p for the shots that passed.
8. **Download, encode, integrate, test.** See the sections below.

## Review checklist for every clip

- The plane travels toward its own nose. In `flight.jpg` the nose points left, so it travels left. In `runway.jpg` the nose points right, so it travels right.
- The eagle looks friendly, confident and a little fierce, a lovable character, never mean or angry (Brandon, 13 Dec: it is a family place with family days). No frown, no furrowed brow, no glare.
- The eagle stays on model: white head, yellow beak, brown leather flying cap, goggles, brown bomber jacket with sheepskin collar and a flag patch. No extra fingers, no melting beak, no second character.
- The P-40 keeps its tan camouflage, shark mouth, red spinner and star roundels. No guns firing, no smoke, no damage.
- Open cockpit (Brandon, 13 Dec): the canopy is slid back and the eagle's head and shoulders are out in the air, as in `runway.jpg` and the logo. No glass or canopy frame over his head. `flight.jpg` breaks this and needs an edit before shot 1.
- No generated text, captions, logos or watermarks anywhere in frame. All words are added by the page, never baked into the video.
- One continuous shot, no cuts inside the clip.
- Light matches the neighbors: golden hour for shots 1 to 3, dusk for 4 and 5, warm bar light for 6 to 8.
- Shot 5 ends on the runway still, and shot 8 ends on the bar still, closely enough that a cross-fade to the still is invisible.
- Family-friendly: the toast is a raise of the glass, no chugging, nothing rowdy.

## Encoding

Keep the downloaded originals out of the repository (they are large). Put encoded files in `site/video/`:

    ffmpeg -i shot-01-original.mp4 -ss 0.5 -t 3 -an \
      -vf "scale=1280:720:flags=lanczos,fps=24" \
      -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart \
      site/video/intro-01-flight.mp4

- 1280x720, 24 fps, H.264, no audio track, `+faststart`.
- Trim each clip to the part used in the cut, plus half a second of handle.
- Budget: 8 MB for all clips together. Raise CRF before raising the budget.
- File names: `intro-01-flight.mp4`, `intro-02-cockpit.mp4`, `intro-03-gauges.mp4`, `intro-04-approach.mp4`, `intro-05-touchdown.mp4`, `intro-06a-crabdip.mp4`, `intro-06b-burger.mp4`, `intro-06c-ribs.mp4`, `intro-07-pour.mp4`, `intro-08-toast.mp4`.
- Export the first frame of each clip as a JPG poster next to it (`intro-01-flight.jpg`), so the scene has something to show before the video is ready.

## Integrating into the page

All of this is in `intro()` in `site/js/site.js`, the `.intro` rules in `site/css/site.css`, and the `intro` object inside `<script id="site-data">` in `site/index.html`.

How the sequence works now:

- Each scene is a `.lay` layer (`i-fl`, `i-ck`, `i-ap`, `i-rn`, `i-f1`, `i-f2`, `i-f3`, `i-br`) whose opacity and transform are set every frame from one clock, `T`, in seconds.
- Text is HTML on top of the layers: the caption (`.cap`), the low-fuel block (`.warn`), the end title (`.ttl`), and the altitude, heading and fuel readout (`.hud`).
- Film grain, a vignette, letterbox bars and a touchdown jolt are applied over everything.
- The approach (scene 3) is drawn on a canvas by `drawApp()`.

What to change:

1. Add `<video muted playsinline preload="auto" poster="...">` to each scene layer, above the still image. Keep the still underneath as the fallback.
2. Start each video with `play()` when its scene begins, and set its `currentTime` from the scene clock if it drifts by more than a tenth of a second.
3. If a video has not reached `canplay` when its scene starts, or `play()` rejects, leave the still showing with its existing camera move. The sequence must never stall or show black.
4. Add the two new scenes (in the cockpit, draft pour) as new layers and re-time the clock. Update the scene times in `docs/HANDOFF.md` when you do.
5. Keep the canvas approach as the fallback for shot 4. Only replace it if the generated approach is clearly better.
6. Keep every existing behavior: Skip button, Escape key, once per session, the Replay button, no auto-play under reduced motion, and waiting until the tab is visible before starting.
7. Skip video (use the stills) when `navigator.connection && navigator.connection.saveData` is true.
8. Keep the grain, vignette and letterbox overlays. They hide small differences between clips and make them feel like one film.
9. The home page hero uses the same bar image as the last shot. Fade from the final video frame to the page, and check that nothing jumps.

Framing on phones: the layers use `object-fit: cover`, so a 16:9 clip is cropped hard in portrait. The current stills set `object-position` per scene to keep the subject in frame. Check each clip at 390px wide and adjust. Tell the video model to keep the subject inside the central third where the prompts say so.

## Testing before pushing

- Desktop 1440px and phone 390px: watch the whole sequence twice, once fresh and once with Replay.
- Throttle the network to slow 4G: the sequence should start on stills and never show black or stall.
- Reduced motion on: no auto-play; Replay still works.
- No console errors. Total transfer for the home page should stay reasonable: note the before and after size in the commit message.

## Costs and approvals

Every generation costs Brandon money. Show him each quote and get a clear yes in the chat before confirming it. Drafts first, finals second. If a shot fails review twice, stop and ask him how he wants to proceed instead of spending a third time.
