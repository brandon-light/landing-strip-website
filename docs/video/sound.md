# Opening sequence: sound and radio script

Draft. Brandon approved the radio script on 13 December 2026 but is not committed to sound yet: revisit once the video exists, and the timing may change if the cut runs a little longer. Read `README.md` in this folder first.

## How sound works on the page

- Browsers will not play sound on their own, so the opening always starts silent. The words on screen tell the whole story without sound.
- A small "Sound on" button sits in a corner of the opening. A tap starts one mixed audio track at the current point of the sequence clock `T` and keeps it in sync (correct `currentTime` if it drifts by more than a tenth of a second). A second tap mutes it. The choice is remembered for the session.
- No sound under `prefers-reduced-motion` unless the visitor presses Replay and then Sound on. Skip and Escape stop the audio with the picture.
- One file: `site/video/intro-sound.mp3`, mono or stereo 96 to 128 kbps, about 200 KB, trimmed to the length of the cut.

## Radio script

Short lines, delivered fast like real radio talk. The tower voice is crackly and band-limited; the eagle is warm, confident and friendly. Both are original voices, never an imitation of a real person. Family-friendly throughout.

The words appear on screen as radio captions at the same moments, so a silent viewer gets the same story. The existing place captions stay: "Evening patrol · Over Middle River, Maryland", the "Low fuel" lamp, "Final approach · Runway 15", "Cleared to land", "Wheels down", "Now refueling" and the end title. The radio captions replace the long text of the current low-fuel panel.

| Shot | Who | Line | Starts |
| --- | --- | --- | --- |
| 1, evening patrol | Tower | "Eagle One, Tower. Check your fuel, you're running low." | about 0.8s into shot 1 |
| 2, in the cockpit | Eagle | "Copy, Tower. Tank's near empty and I'm hungry. Nearest refueling station?" | start of shot 2 |
| 3, low fuel | Tower | "The Landing Strip Bar & Grill. Turn inbound, runway one-five." | start of shot 3 |
| 4, final approach | Eagle | "Wheels down in thirty. Over and out." | start of shot 4 |
| 8, glasses up | Eagle | "Wheels down, glasses up. That's the way I lift my cup." | as he raises the glass |

Timing: the four radio lines run from shot 1 to shot 4, about 10.5 seconds of picture for roughly 10 to 11 seconds of speech, so each line starts slightly earlier than the table Brandon approved (which began at shot 2) to fit the 18-second cut. Measure the real takes; if they still run long, trim "Check your fuel," first, then stretch shots 2 to 4 by up to a second in total. The bar line (Brandon's wording, 13 December) is spoken and shown as his radio caption; the end title on screen stays "Wheels down, glasses up", the brand line, which sits only on the bar shot. Spoken, the bar line runs about 3 seconds against 2.5 seconds of picture: let it carry into the end-title fade, or lengthen shot 8 to 3 seconds.

## Sound effects

| Shots | Sounds |
| --- | --- |
| 1 to 4 | Piston engine drone and propeller, wind rush in the open cockpit, a click and soft static before and after each radio line, the needles' faint tick on the gauges |
| 5 | Gear thunk, tire chirp, spray, the propeller winding down and stopping |
| 6a to 6c | Skillet sizzle and bubbling cheese, a soft whoosh on each cut |
| 7 | Tap handle pulled, beer pouring and foaming in the glass, glass set on the bar |
| 8 | Warm bar murmur, a clink on the toast, the hero fade |

## Tools and cost (Atlas Cloud, quote before each run)

| Tool | Model | Use | Listed price |
| --- | --- | --- | --- |
| Voices | `elevenlabs/v4/text-to-speech` | The five radio lines, a few takes each | $0.08 per 1,000 characters |
| Synced effects | `mirelo/sfx-2.0/video-to-audio` | Effects timed to the finished cut, speech off | $0.016 per second of video |
| Extra effects | `elevenlabs/sfx-v3/text-to-sound-effects` | Radio static and click, anything the picture does not show | $0.12 per minute |

Estimate: under $1 in total. Make sound only after the video drafts are approved, because every effect is timed to the final cut.

## Mixing

ffmpeg, from the cut's timeline:

- Band-pass the tower voice (about 300 to 3,400 Hz) with light distortion and static for the radio sound; keep the eagle's voice fuller with a lighter radio filter.
- Duck the engine under each radio line.
- Fade the bed out with the end title; peak around -1 dBFS, overall level around -16 LUFS so it is not loud on phones.

## Brandon's timing note (23 Dec 2026)

The plane sound runs only while the plane is flying and landing. It stops once the plane has landed: no engine over the food or the bar. In the current timeline that means the engine plays from the start, through the Baltimore clip, the flight and the cockpit, to the touchdown in the landing clip, then fades out over the roll-out (about one second) and is silent from "Now refueling" on. No sound has been generated yet.

## What is built (23 Dec 2026)

- `site/audio/engine.mp3` is fetched only when a visitor presses "Sound on" (top right of the opening sequence, next to "Skip to landing"). Nothing plays until then.
- It plays through Web Audio (a gain node), because iPhones ignore `audio.volume`. Full level from the start to the touchdown, then it fades and drops in pitch over about 1.75 s and stops; the button hides once the engine has stopped. Silent over the food and the bar.
- The choice lasts for the page visit, so "Replay the flight in" keeps the sound on.
- Not built: radio voices, touchdown chirp, bar ambience (see the script above).

## Second mix (23 Dec 2026): Brandon heard nothing

He pressed "Sound on" on the live preview and heard nothing. The track was playing (measured at the output: about -20 dBFS, context running), but three quarters of its energy sat below 200 Hz, which laptop and phone speakers barely reproduce. `site/audio/engine-b.mp3` is the remix: sub-bass cut at 55 Hz, strong soft-clipped harmonics between 160 Hz and 2.4 kHz, compressed, normalised to -13 LUFS. Measured at the output it is about -15.6 dBFS with 48% of the energy above 200 Hz (was 26%), roughly 7 dB louder in the range small speakers play. Gain in `site.js` is now 1.0. Still not confirmed by ear.

## Still silent for Brandon (23 Dec 2026, later)

Checked: the Mac's output is the built-in speakers at volume 100, not muted. In the app's browser pane and in Chrome the audio context is running with a real output path, and the engine measures about -15.8 dBFS at the source. Played once in his Chrome by me. Not yet known where he was listening or whether he heard the Chrome run. Added `navigator.audioSession.type = 'playback'` so an iPhone with its ring switch on silent still plays the engine after "Sound on" (Web Audio is otherwise muted by that switch).

## Resolved, and the throttle curve (23 Dec 2026)

Brandon hears it now; the silence came down to which browser he was listening in, not the site. His note: throttle the engine down a little more, a little sooner before it lands, for a more realistic up and down. The level now runs: full through Baltimore, the flight and the cockpit; eases back to about 55% (and drops in pitch) over the approach, starting about four seconds before touchdown; a small touch of power just before the flare (to about 65%); then cut and faded out over the roll-out. Numbers are in the `thr` and `blip` terms in `intro()` in `site/js/site.js`.

