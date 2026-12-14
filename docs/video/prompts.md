# Opening sequence video: prompts

Read `README.md` in this folder first. These prompts are written for image-to-video models. Each one describes motion and camera, because the source frame already carries the look. Adapt the wording to the model you pick: some want one flowing paragraph, some want a separate negative prompt, some ignore negatives entirely. In that case fold the "avoid" list into the main prompt as plain statements.

Source frames: wherever a shot names a file in `site/img/`, start from the larger copy with the same name in `docs/video/frames/`.

Settings for every clip unless a shot says otherwise: 5 seconds, 16:9, 1080p, 24 fps, audio off, one continuous shot.

## Shared blocks

Paste these into every video prompt.

**Look**

> Photoreal cinematic footage, shot on a large-format cinema camera with anamorphic lenses. Natural motion blur, shallow depth of field, soft halation on highlights, fine film grain. Warm golden-hour color with deep navy shadows. The image must match the supplied frame exactly in style, color and lighting.

**Character lock**

> The pilot is a friendly cartoon bald eagle mascot rendered with realistic feathers: white head, bright yellow beak, brown leather flying cap with goggles, brown leather bomber jacket with a cream sheepskin collar and a small American flag patch on the shoulder. Keep his design, proportions and costume identical to the supplied frame for the whole shot. His expression is friendly, confident and a little fierce, a lovable character: big open friendly eyes, a smile, never a frown, furrowed brow, glare or anything mean or angry. This is a family place.

**Aircraft lock**

> The aircraft is a WWII-era P-40 fighter in weathered desert-tan camouflage with a painted shark mouth, a red propeller spinner and white-star roundels. The cockpit is open: the canopy is slid all the way back, so the eagle's head and shoulders are out in the open air above the cockpit rim, behind a small front windscreen, as in `runway.jpg` and the logo. Never show glass or a canopy frame over or around his head. Keep its shape, paint and markings identical to the supplied frame. It is a peaceful flight: no gunfire, no smoke, no damage.

**Avoid** (negative prompt)

> text, captions, subtitles, watermark, logo, signage lettering, extra characters, humans in focus, extra limbs, extra fingers, deformed beak, melting or morphing shapes, changing costume, changing paint scheme, gunfire, tracers, explosions, fire, smoke trail, crash, camera cuts, scene change, jump cut, fast zoom, shaky cam, cartoon flat shading, low detail, oversaturation

---

## Shot 1: Evening patrol

- Mode: image-to-video
- Start frame: `site/img/flight.jpg` (upscaled, cropped to 16:9)
- The nose points left in this frame, so the plane travels left.

> Air-to-air shot from a chase plane flying alongside. The P-40 cruises steadily toward frame left, nose first, holding its position in frame while the world moves behind it. The propeller is a fast translucent blur. The aircraft bobs gently on the air and rolls a few degrees toward camera, then levels. The eagle pilot's cream scarf whips back in the slipstream; he turns his head toward camera and gives a confident grin. Behind the plane, sunlit clouds and the river landscape far below drift from left to right with strong parallax. The low sun at frame left flares softly through the propeller arc. The camera floats slightly, as if handheld from another aircraft, and eases a little closer.
>
> [Look] [Character lock] [Aircraft lock]

Check: direction of travel, propeller stays a blur, scarf moves, markings unchanged.

---

## Keyframe K2: over the eagle's shoulder

Make this still first. It is the start frame for shot 2.

- Mode: image generation with character references
- References: `site/img/flight.jpg` (aircraft, cockpit, eagle in flying kit) and `site/img/s-bar.jpg` (eagle's face and jacket in close-up)
- Size: 16:9, at least 1920x1080

> Photoreal cinematic still, inside the cockpit of a WWII P-40 fighter in flight at golden hour. The camera sits just behind and to the right of the pilot, looking forward over his shoulder. In the right foreground, soft and close: the back of the eagle pilot's brown leather flying cap, the strap of his goggles, white head feathers at the edge of the cap, and the cream sheepskin collar of his bomber jacket. His gloved wing-hand rests on the control stick. Below the windscreen, a worn black instrument panel with round dials glowing warm. Through the framed canopy glass: the long tan nose of the aircraft, the blurred disc of the spinning propeller, and beyond it towering sunlit clouds with a wide river and wooded shoreline far below. Low sun from the front left, flaring across scratched canopy glass. 24mm lens, shallow depth of field with focus on the view ahead, fine film grain, warm gold and deep navy palette. No text, no readable numbers.
>
> [Character lock]

Check: the eagle is recognizably the same character, the cockpit reads as the same aircraft, and there is clear sky ahead to fly into. Keep the eagle within the right third so the phone crop can favor the view ahead.

## Shot 2: In the cockpit

- Mode: image-to-video
- Start frame: keyframe K2
- This is the shot where the viewer should feel they are flying.

> We are inside the cockpit, flying forward. Wisps of cloud rush toward the windscreen and tear past both sides of the canopy; the aircraft punches through a thin cloud and the sky opens up ahead. The horizon tilts smoothly as the eagle pilot eases the stick and banks to the right, then begins to level. The airframe trembles with engine vibration and the instrument needles quiver. Sunlight sweeps across the scratched canopy glass and over the pilot's shoulder as the heading changes. The eagle glances down at the instrument panel for a moment, then leans to look out the left side toward the ground below, searching. The camera is fixed to the aircraft, so the cockpit stays steady in frame while the world outside moves fast.
>
> [Look] [Character lock]

Check: strong sense of forward speed, the horizon tilt reads as a bank, the eagle's head movement is small and natural, nothing in the cockpit morphs.

---

## Shot 3: Low fuel

- Mode: image-to-video
- Start frame: `site/img/cockpit.jpg` (upscaled, cropped to 16:9)
- The "Low fuel" lamp and all words are added by the page. Do not ask the model for them.

> Extreme close-up of a vintage aircraft instrument panel in flight. The whole panel trembles finely with engine vibration. The altimeter's long needle unwinds slowly counter-clockwise as the aircraft descends; the airspeed needle quivers and sags slightly. Warm amber light from the low sun slides across the dial glass and the worn black metal, and a soft reflection passes over the largest dial. The camera pushes in very slowly toward the center dial. Nothing is added to the panel: the same dials, the same switches, the same markings as the supplied frame.
>
> [Look]

Avoid, in addition to the shared list: new gauges, changing numerals, warning lights appearing, hands entering frame.

Check: numerals on the dials stay legible and unchanged. If the model scrambles the numbers, shorten the clip in the cut or keep the still.

---

## Keyframe K4: short final

Make this still first. It is the start frame for shot 4. The current canvas version stays as the fallback, so skip this shot if the result is not clearly better.

- Mode: image generation
- Reference for palette and runway look: `site/img/runway.jpg`
- Size: 16:9, at least 1920x1080

> Photoreal cinematic still, pilot's-eye view from the cockpit of a WWII P-40 fighter on final approach at dusk. Low in frame: the dark top of the long engine cowling and the faint blurred disc of the propeller. Ahead and below: a single wet runway seen in perspective, about a mile away, outlined by two converging rows of warm white edge lights, a bar of green threshold lights at the near end, and a line of white approach lights leading up to it. The tarmac is rain-wet and mirrors the lights. A heavy deep-navy cloud deck fills the upper sky with a burning orange band along the horizon. Scattered amber town lights and dark water inlets lie either side of the airfield. 28mm lens, slight windscreen reflections, fine film grain. No text, no readable runway numbers.

## Shot 4: Final approach

- Mode: image-to-video
- Start frame: keyframe K4

> Pilot's-eye view, descending steadily toward the runway on a stable approach. The runway lights grow and spread apart as we get closer and lower; the wet tarmac rushes up and its reflections stretch. The approach lights pulse in sequence toward the threshold. The aircraft sways a little and the pilot makes small corrections, so the horizon rocks gently by a degree or two. In the final second the nose lifts slightly as the aircraft flares just above the runway, with the edge lights streaking past on both sides. The clip ends an instant before the wheels touch.
>
> [Look]

Check: the approach is smooth and continuous, lights stay in two clean rows, no text appears on the runway.

---

## Shot 5: Wheels down

- Mode: start-and-end-frame video if the model supports a last frame. Otherwise image-to-video (version B).
- End frame: `site/img/runway.jpg` (upscaled, cropped to 16:9)
- The nose points right in this frame, so the plane travels right.

**Version A, preferred: land into the still**

> Low, wide tracking shot beside a rain-wet runway at dusk. The P-40 enters from frame left, a few feet above the runway with its landing gear down, traveling left to right, nose first. The main wheels touch and throw up twin sheets of spray; the aircraft settles, the tail comes down, and it decelerates, rolling to a stop in the right half of the frame. The propeller slows from a blur until the individual blades are visible and it comes to rest. Runway lights shimmer in the wet tarmac and the spray drifts and settles. As the aircraft stops, the eagle pilot looks toward camera and gives a thumbs-up. The final frame matches the supplied end frame exactly.
>
> [Look] [Character lock] [Aircraft lock]

**Version B, fallback: start from the still**

- Start frame: `site/img/runway.jpg`

> The P-40 has just rolled to a stop on the rain-wet runway at dusk. The propeller ticks over slowly and comes to rest. Fine mist from the landing drifts across the tarmac and settles; the runway lights shimmer and ripple in the standing water. The eagle pilot holds his thumbs-up, nods once and grins. Storm clouds move slowly across the sky and the orange light on the horizon glows. The camera makes a slow, low push toward the nose of the aircraft.
>
> [Look] [Character lock] [Aircraft lock]

Check: direction of travel in version A, spray looks like water and not smoke, the last frame cross-fades cleanly to `runway.jpg`.

---

## Shots 6a, 6b, 6c: Refuel

- Mode: image-to-video, one clip per dish
- Start frames: `docs/video/frames/16x9/f-crabdip-baguette.jpg`, `f-crabcakes.jpg`, `f-smashburger.jpg` (already cropped to 16:9; the ribs are off the current menu)
- 3 seconds is enough if the model allows it. Each is on screen for well under a second.
- Do not put dish names in the video. Names and prices come from the menu, never from a prompt.

Shared food prompt:

> Macro food cinematography on a dark wooden bar top under warm amber light. The camera pushes in slowly with a slight sideways drift, giving gentle parallax against soft glowing bokeh in the background. The dish itself stays exactly as in the supplied frame: same shape, same portions, same plating. No hands, no utensils, nothing enters the frame.
>
> [Look]

Add one line per dish:

- **6a, crab dip:** "Steam curls up from the hot skillet. The golden cheddar jack crust bubbles gently at the edges and glistens. The baguette slices, carrots and celery stay still."
- **6b, crab cakes:** "Light glints off the golden broiled crust of the two crab cakes and a thin wisp of steam rises. The mashed potatoes and vegetables stay still."
- **6c, Smash Burger:** "The melted American cheese glistens over the two patties and a single slow drip of spicy mayo runs down the side. A faint wisp of steam rises from the hot beef."

Check: food does not change shape, melt oddly or multiply. Steam should be subtle. If a clip looks wrong, keep the still with its current push-in: it already works.

---

## Keyframe K7 and Shot 7: Draft pour

The owner asked for beer pouring from a draft tap. Two ways to do it. Version A fits the dusk-to-bar continuity best.

**Version A, preferred: macro pour at the bar**

- Mode: text-to-video, or generate keyframe K7 with the first sentence below and animate it
- Optional style reference for the bar's light and color: `site/img/s-bar.jpg`

> Macro shot at a warm, dimly lit aviation-themed bar. A polished chrome draft tap with a plain dark handle is pulled forward, and golden lager streams into a tilted, unbranded pint glass. The beer swirls and churns with fine bubbles, the level climbs, and the glass is brought upright as a thick creamy head rises to the rim and just crowns it. Beads of condensation run down the outside of the glass. Amber bar lights and brass fittings glow as soft bokeh in the background. Slow, smooth push-in at glass height. A bartender's hand may hold the glass at the very edge of frame, but no face is shown.
>
> [Look]

Avoid, in addition to the shared list: brand names on the tap handle or glass, overflowing foam, spilled beer, anyone drinking.

The glass is left unbranded on purpose. If the owner wants the logo on the glass, add it afterward as a tracked overlay, or use the branded pint in `site/img/m-pint.jpg` as a reference and review the lettering very carefully.

**Version B, alternate: the eagle at the Refueling Station pump**

- Mode: image-to-video
- Start frame: `site/img/s-refuel.jpg`. It is 900x900 and shot in daylight, so it must be upscaled and extended to 16:9 first, and it breaks the dusk continuity. It may suit the "Refueling station" section of the home page better than the opening sequence.

> The eagle mascot stands at a vintage gas-pump-style beer tap and pulls the handle. Golden beer streams into the tilted pint glass in his other hand; the foam rises to the rim. He watches the pour, then looks up at camera with a wide, happy grin. Sunlight sparkles in the beer. The camera pushes in slowly toward the glass. All signage in the supplied frame stays exactly as it is, sharp and unchanged.
>
> [Look] [Character lock]

Check: any lettering in frame ("Refueling Station", "Bar & Grill") must stay perfectly legible. If it warps at all, do not use the clip.

---

## Shot 8: Glasses up

- Mode: start-and-end-frame video, with the same image as both first and last frame
- Start and end frame: `site/img/s-bar.jpg` (upscaled, cropped to 16:9). This is also the home page hero, so the clip must end on it.

> At a warm, glowing aviation-themed bar, the eagle mascot lifts his full pint of beer toward the camera in a friendly toast, tips his head with a confident smile, then lowers the glass back to the bar and settles into exactly his starting pose. The foam on the beer wobbles gently and a bead of condensation runs down the glass. The brass lamp beside him glows and flickers softly. Far behind him, out of focus, a few patrons move slightly and the evening light shifts in the windows. The camera pushes in very slowly. The final frame matches the first frame exactly.
>
> [Look] [Character lock]

Avoid, in addition to the shared list: drinking or chugging, spilling, the glass changing shape, the model airplanes on the ceiling moving.

Check: the toast reads clearly, the eagle stays on model in close-up (this is the shot where errors show most), and the last frame cross-fades invisibly into the hero image.

---

## If the character drifts

Close-ups of the eagle are the highest risk. In order, try:

1. A model with stronger reference or identity control, passing both `flight.jpg` and `s-bar.jpg` as character references.
2. A shorter clip (3 to 4 seconds) with less movement in the prompt.
3. Start-and-end-frame mode with the same still at both ends, which forces the model back on model.
4. Keep the still with its camera move for that shot. A good still beats a bad clip.
