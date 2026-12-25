# HearPlay changelog

What changed in each version, in plain language. Newest first.

## 2026-12-25.1

- **Fixed stuck lit keys during Just listen:** Cleared the previous question's highlighted/found keys when a **Just listen** moment starts so no leftover keys stay lit during the listening break. Also waits for the Bluetooth audio delay before ending **Just listen** in MIDI mode.

## 2026-12-24.2

- **Bluetooth audio delay sync (MIDI mode):** Added a **Bluetooth audio delay** slider (`Off` to `450 ms`, default **`200 ms`**) under **Settings → MIDI keyboard** that delays on-screen key animations during cadences, previews, resolutions, and **Show Me** so the key lights match the Bluetooth audio coming from your keyboard speakers. Your own key presses stay instant.
- **One-tap Bluetooth MIDI pairing (MIDIWeb Browser):** Added a **Bluetooth MIDI → Pair** button under **Settings → MIDI keyboard** (shown automatically in MIDIWeb Browser on iPhone/iPad) that opens Apple’s Bluetooth MIDI picker directly from HearPlay.

## 2026-12-24.1

- **Web MIDI keyboard support (for MIDIWeb Browser on iPhone & Chrome/Edge on Mac):** Added a new **MIDI keyboard** section in **Settings** and a compact **MIDI** button in the top bar (shown automatically in browsers that support Web MIDI). Connect your Casio CT-S1-76 over Bluetooth MIDI while keeping HearPlay's audio playing cleanly over Bluetooth to the keyboard's speakers — no microphone needed.
- **Silent MIDI pass-through by default:** **Play app sound on MIDI notes** defaults Off so your keyboard plays its own sound with no double-echo (turn it On if using a silent MIDI controller). Includes an input device picker, live connection status, **Test MIDI**, and full chord display in **Free Play**.
- **Automatic Mic/MIDI handoff:** Turning MIDI on automatically turns the microphone off so iOS keeps Bluetooth audio routed to your keyboard speakers.

## 2026-12-20.1

- **Four new Synth presets:** Added **Marimba**, **Vibraphone**, **Warm brass**, and **Warm reed** to **Settings → Sound & keyboard → Preset** (joining Warm piano, Nylon guitar, Banjo, and Electric keys). Your chosen preset and slider settings sync automatically via GitHub Gist.

## 2026-12-19.2

- **Upper tonic labeled `8`:** Updated **Settings → Cadence & pacing → Resolution style** from **Always up to 1↑** to **Always up to 8** for cleaner reading.

## 2026-12-19.1

- **Removed Jam mode:** Took out the **Jam** button and its looping groove so the top bar stays cleaner and focused on ear-training practice and **Free Play**.
- **Removed Soft backing chord toggle:** Removed the optional background chord switch from **Settings → Sound & keyboard**. Lessons that teach melodies over chords (`L12` and `L22`) continue to play their built-in chord beds automatically.

## 2026-12-18.7

- **Chord progressions now enter in order too (most common → less common):** Starts with `I–V` and `V–I` first, unlocks one more 2-chord progression every 2 clean rounds, and begins blending in 3-chord progressions (`I–IV–V`, `I–V–vi`, `ii–V–I`, etc.) in order after your first 6 clean rounds in a key.

## 2026-12-18.6

- **Phrases now enter in order (most common → least common):** When a slot opens in your 3-phrase working set, HearPlay now pulls the next pattern from the top of that step's bank instead of picking randomly—so you start with the most classic shapes first (like `1–3–5`, `5–3–1`, `7–1↑`, `2–1`, `4–3`, `6–5`). Within your 3 active phrases, rotation and ~25% learned review stay just as lively, and all progress is preserved.

## 2026-12-18.5

- **Expanded melody, motif & dictation banks (+51 phrases, 145 → 196 total):** Doubled **4-note melodies** (16 → 32), more than doubled **5-note real-tune motifs** (12 → 28), doubled **6-note melodies over moving chords** (8 → 16), and expanded **6–8 note dictation phrases** (9 → 20). All stay in one octave (`C4–C5`) until Chapter 5 and keep your existing progress intact.

## 2026-12-18.4

- **Clearer daily accuracy readout:** Renamed the keyboard screen's **Accuracy** box to **Today's Accuracy** and cleared any pre-update rounds from earlier today so your daily percentage reflects only your fresh-start rounds and updates responsively.

## 2026-12-18.3

- **New 28-step C-first hybrid curriculum (Stage 1):** Stay in C longer (Chapters 1–4) with single notes, functional 2-note pairs (never random intervals), 3-note idioms, early chords (`I, V`, then `I, IV, V, vi`, then all seven), natural ungraded phrasing, melodies over moving chords, and 6–8 note dictation before expanding to F, G, and all 12 keys in Chapter 5.
- **Any-octave tapping by default:** Tapping the right note in any octave now counts as correct on the on-screen keyboard (matching real-piano mic mode), with a new **Require exact octave** toggle in **Settings → Practice** if you want strict octave matching. Single-note scale degrees span octaves early (`C3–C5`), then chords, phrases, and melodies stay strictly in one octave (`C4–C5`) until Chapter 5.
- **Smoother entry into new phrases & chords:** Brand-new phrases and chords get a one-time unscored "hear & see it" echo preview before fading to ear-only Hunt → Clean, and new 3+ note phrases always build step by step while in your 3-phrase working set.
- **Short listen-only moments & optional Ch. 4 pause:** Every 8–10 answered questions, HearPlay can play a ~20-second groove of your current patterns with a one-tap **Skip** button in the top bar (on by default; toggleable in Settings). Chapter 4 also adds an optional ~1.5-second silent pause before answering (**Silent pause before playing (Ch. 4)** in Settings, off by default).
- **Mistake-spotting & gentle repair drills (Stage 2):** Automatically notices repeated **note swaps** (like mixing up `4` and `6`) and **memory slipping late in longer phrases**, offering brief unscored contrast or ending drills inline—and targeting step-backs directly to the step that teaches the missed notes if accuracy still drops below 55%.
- **Clean fresh start:** Lesson progress starts fresh on Step 1 of the new 28-step ladder while keeping all your Settings, daily goals, synth presets, GitHub sync login, and 61-key piano mic calibration intact.

## 2026-12-18.2

- **Back to the previous lessons:** undid the new C-first lesson ladder from 2026-12-18.1. Everything works as it did in 2026-12-17.9.
- **Your earlier progress is back:** the progress you had before that update is restored automatically. Practice done on the trial steps isn't kept.

## 2026-12-17.9

- **Repeating 3-phrase sets & growing review:** 2- to 5-note phrases and melodies now work from a **3-phrase working set** instead of random melodies every round. Once you play a phrase cleanly twice, it graduates into a growing **learned pool** (and still comes back ~25% of the time for review), while a new phrase covering new intervals takes its place.

## 2026-12-17.8

- Replaced cryptic progress numbers (like `78% · 40/40` and `Day 1 ✓`) with plain learner-friendly labels (`78% · goal 85%`, `12 left`, `Confirm tomorrow`, `Mastered ✓`) in **Progress** and on the **Current Step** card.

## 2026-12-17.7

- Kept lessons in the same key and octave for **at least 20 questions** before rotating (while still playing periodic cadences), and kept Day 2 confirmations and reviews in your current key whenever possible.

## 2026-12-17.6

- Fixed on-screen keyboard taps cutting off early when answering a lesson prompt—tapped answer notes now ring out naturally while **Free Play** and **Jam** keep hold-to-sustain and damper release.

## 2026-12-17.5

- Revised the **About** section: shortened the opening sentence and added a note about progressing into chords, inversions, and chord changes.

## 2026-12-17.4

- Added the **Free Play** shift arrows to the **two-tier 4-octave** keyboard as well, so tapping shifts both tiers by one note and holding shifts by an octave.

## 2026-12-17.3

- Made the **Free Play** keyboard shift arrows larger, and changed them so a quick tap shifts by **one note** while holding shifts by a full **octave**.

## 2026-12-17.2

- In **Free Play**, playing chords now shows the names of all pressed keys above the keyboard (up to four notes, with `…` if more are held).

## 2026-12-17.1

- Replaced **Decay** and **Sustain** with **Hold ring (while pressed)**—ranging from **None** (same as releasing) through **0.2 s – 8.0 s** of gradual fade-out to **Infinite**—and **Release ring (after lift)** (**0.05 s – 2.00 s**).

## 2026-12-16.3

- Added a **Sustain** slider to **Synth** so held keys keep singing until lifted, made key release fade out quickly and smoothly, and fixed the volume "bounce" on release.

## 2026-12-16.2

- Replaced the sampled guitar and banjo files with synthesized **Synth** presets (**Warm piano**, **Nylon guitar**, **Banjo**, **Electric keys**, and **Custom**) plus **Waveform**, **Attack**, **Decay**, **Brightness**, and **Reverb** controls and a **Play** test button in **Settings → Sound & keyboard**.

## 2026-12-16.1

- Added **Nylon guitar** (from Meta Open Sound, CC0) and **Banjo** (from FluidR3, CC BY 3.0) to the **Sound** selector in **Settings → Sound & keyboard**, with offline caching.

## 2026-12-14.11

- Noted the **I – vi – IV – V** Jam chord progression (e.g. C – Am – F – G) in the **About → How it works** section.

## 2026-12-14.10

- Reorganized **Chords & Harmony** into the same C-first flow: learn all chord skills in **C** first (roots, inversions, chord tones, and chord changes), then double back cleanly through **F** and **G**, before opening **all 12 keys**.

## 2026-12-14.9

- Reorganized the lesson ladder into a **C-first** 5-chapter progression: stay in **C** all the way from `1, 3, 5` through Dominant (`7, 2`), Subdominant (`4, 6`), and **5-note melodies**, then double back through **F** and **G** (each up to 5-note melodies), before opening all 12 keys and Chords & Harmony. All existing progress is preserved.
- Made automatic **Refreshing** (fallback) step back to the nearest earlier step in the **same key**, so only one thing changes at a time.

## 2026-12-14.8

- Added an iOS muted-video keep-awake fallback alongside Screen Wake Lock so iPhone stays awake reliably in keyboard mode.
- Kept mixed-in confidence review questions in the exact key you're currently playing across all levels so reviews never jump you to a different key mid-round.

## 2026-12-14.7

- Added a responsive **iPad** layout with **Keyboard** as the first tab in **both portrait and landscape** (2 octaves in portrait, **3 full octaves** in landscape), centered About/Settings/Progress tabs, and uninterrupted practice when rotating the iPad. iPhone keeps its existing layout.

## 2026-12-14.6

- Made the black keys very slightly shorter (`58%`) and a bit wider (`73%` of a white key) for easier tapping.

## 2026-12-14.5

- Restored the black keys to their full length (`61.5%`) inside the full-height two-octave keyboard.
- Replaced the remaining praise messages ("Got it", "Got it — once more", "Nice work · saved") with the green check mark.

## 2026-12-14.4

- Redesigned the two-octave landscape header with larger top buttons, a three-card readout strip (**Today**, **Accuracy**, **Current Step**) right above the keys, slightly shorter black keys (`54%`), and the keyboard filling all remaining vertical space with no wasted gap.

## 2026-12-14.3

- Added today's percentage correct right beside the daily counter on the keyboard screen (for example, `12 done · 28 left · 92%`).

## 2026-12-14.2

- Changed the counter under the prompt on the keyboard screen to show your daily progress (`12 done · 28 left`, or `40 done · goal reached ✓`) instead of the current step's mastery window (`40/40`).

## 2026-12-14.1

- Replaced "Nice" on correct answers with a clean green check mark.

## 2026-12-13.5

- Kept the screen awake automatically while you're in landscape keyboard mode (great when playing on a real piano without touching the phone), and let the screen sleep normally again when you rotate upright or leave the app.

## 2026-12-13.4

- Gave the real-piano microphone its own dedicated audio listener separate from piano playback so iOS Home Screen web apps don't get stuck at `vol 0%`, and added a clear notice in **Test piano mic** if iOS is muting the mic because another Safari tab is holding it.

## 2026-12-13.3

- Fixed an iOS Home Screen web app issue where the microphone could light up (with the orange mic dot) without actually hearing notes, by configuring the audio session before opening the mic, keeping the audio analyzer active, and waiting until landscape to start listening.

## 2026-12-13.2

- Made each step in the **Progress** list roomier and easier to read: the step title sits cleanly across from the **Practice** button, and a full-width line under the progress bar spells out your status in plain language (such as `Clean · 96% first-try accuracy · 26 of 40 rounds toward Day 1`, `Mastered · 95% first-try accuracy`, or `Not started yet`).

## 2026-12-13.1

- Fixed the portrait **About / Settings / Progress** tab bar so it pins cleanly at the top of the screen when you scroll down, instead of hovering midway down the page.

## 2026-12-04.3

- Recolored the app icon (`icon-512.png` and `icon-180.png`) to match HearPlay's Prompt Icons palette: light orange ear, light blue white keys, and card-background blue black keys on a pure black background.

## 2026-12-04.2

- Added a live stage progress readout (such as `12/40` or `Day 1 ✓`) right under the prompt on the main screen.
- Centered and wrapped prompt text so longer prompts never get cut off with `...`.

## 2026-12-04.1

- Made the center prompt display larger and easier to read (`24px` / `28px` on note feedback, with `25px` prompt icons).

## 2026-12-03.4

- Increased contrast on the app icon (`icon-512.png` and `icon-180.png`): brighter gold-amber ear, crisp ice-periwinkle white keys, and deeper dark black-key cutouts so it pops clearly in iOS Tinted and Glass Home Screen modes too.

## 2026-12-03.3

- Cut off any still-playing app prompt or backing chord immediately (within 25 ms) as soon as the mic hears a real piano key press, so the app cannot hear its own output after you answer.

## 2026-12-03.2

- Split mic muting into a brief attack mute (~320 ms) plus a strike-only tail window: decaying speaker audio is still ignored, while pressing a real piano key breaks through right away with no 2–3 second wait.

## 2026-12-03.1

- Fixed the app hearing its own speaker output when the mic is on: every note and chord played by the app now automatically keeps the mic muted until the full note, backing chord, and release tail finish decaying.

## 2026-12-02.6

- Added **Profile & GitHub sync** in Settings: enter a username and a GitHub `gist` token once per device to automatically sync progress to a private GitHub gist (one file per username), with user switching and conflict prompts when two devices change offline.

## 2026-12-02.5

- Removed per-round key switching on `Single notes: all 12 keys` so it stays in one key for a full cadence block (default 5 rounds) before rotating, matching the rest of the multi-key stages.

## 2026-12-02.4

- Added single-tonic steps (`C`, then `F`, then `G`) to the start of Chapter 4 (`I and V`, and `I, IV, V`) before randomizing across all 12 keys, so the entire curriculum follows MLT for piano order throughout.

## 2026-12-02.3

- Added the remaining 9 keys to Chapter 3 in **MLT for piano** (*Music Moves for Piano*) circle-of-4ths order (`B♭ → E♭ → A♭ → D♭ → F♯ → B → E → A → D`) one tonic per step before randomizing across all 12 keys.

## 2026-12-02.2

- Updated the curriculum to follow **Music Learning Theory (MLT)** order while keeping `1–7` numbers and single-tonic steps: **Tonic (`1, 3, 5`)** → **Dominant (`7, 2`)** → **Subdominant (`4, 6`, full scale)** across `C`, `F`, `G` one key at a time, then **All 12 Keys & Melodies**, then **Chords & Harmony**.

## 2026-12-02.1

- Split Chapters 1 and 2 into single-tonic steps (`C`, then `F`, then `G`, and `D`, `B♭`, `A`, `E♭` one key at a time) so you stay on one tonic across octaves before backing up to cover the next tonic.

## 2026-12-01.16

- Fixed octave confusion introduced in `2026-12-01.13`: restored full-strength spectral matching (so notes don't fall back to octave-jumping pitch detection), tightened octave tie-breaking so it doesn't pull notes down an octave, and prevented a single note's overtone from lighting a second octave key in Free Play.

## 2026-12-01.15

- Stopped a held note from re-triggering after 0.9 seconds without a fresh strike, and added a short 140ms settle delay before sliding the Free Play keyboard so brief octave flickers never yank the keyboard back and forth.

## 2026-12-01.14

- Required a slightly steadier match (`~67ms` in Free Play, `~50ms` in lessons) before lighting or sliding the keyboard, preventing brief wrong-octave flashes and back-and-forth keyboard jumps on hammer strikes.

## 2026-12-01.13

- Fixed C-key octave confusion in mic mode by normalizing out the 7× preamp before log-spectral matching and checking fundamental energy across octave siblings.
- Added **Allow any octave with mic** in Settings → **Real piano mic** (on by default; turn off to require the exact note and octave).
- In **Free Play** with the mic on, HearPlay now lights up all heard keys together (for chords as well as single notes) and lists their names.

## 2026-12-01.12

- In **Free Play** with the mic on, heard notes now light up **blue** instead of grey and stay steadily lit while the note rings instead of flickering.

## 2026-12-01.11

- In **Free Play** with the mic on, the keyboard now stays still if the heard note is already fully on screen, and only slides to center it when it is partially or fully off screen.

## 2026-12-01.10

- In **Free Play** with the mic on, the displayed keyboard now slides smoothly to center whichever note is heard.

## 2026-12-01.9

- Expanded the **Note loudness with mic** slider upper range up to **12.0×**.

## 2026-12-01.8

- Raised the mic preamp boost from 4× to **7×** (with a slightly lower quiet floor and strike threshold) so high notes register at normal touch without hitting hard.
- Expanded the **Note loudness with mic** slider range up to **5.0×** so phone speaker volume can be turned up higher in mic mode.

## 2026-12-01.7

- Added a **4× microphone preamp boost** (and lowered the quiet floor slightly) so normal and soft piano playing volumes register just as reliably as loud playing.

## 2026-12-01.6

- Turned off iOS echo cancellation on the microphone so steady or repeated piano tones aren't filtered out.
- Added a live note, match-confidence, and volume readout to **Test piano mic** so you can see exactly what the mic hears in real time.

## 2026-12-01.5

- Relaxed the mic loudness floor (`0.006`), strike threshold (`1.18×`), and repeat-note lock (allowing soft or slow repeats after ~0.9s or any brief quiet gap), and added light analyzer smoothing (`0.25`) for steadier frame-to-frame matching.

## 2026-12-01.4

- Fixed a bug in piano mic mode where repeating the same key could get locked out even after a long pause or at softer volumes. A brief quiet gap now resets the repeat lock cleanly, and softer strikes register reliably.

## 2026-12-01.3

- Updated the built-in 61-key CT-S1 profile to your new piano recording using log-compressed spectral fingerprints (which scored 61/61 across the keyboard in analysis, alongside PCA testing at 60/61).
- Reduced Safari's analyzer smoothing (`0.15`) so new key strikes aren't smeared by the previous note, and relaxed the fingerprint match threshold (`0.70`).

## 2026-12-01.2

- Built in all 61 Casio CT-S1 key fingerprints (`C2`–`C7`) analyzed from your recording, and doubled the frequency analyzer resolution (`8192` FFT) for sharper low-note matching. Any live room noise check or re-trained keys overlay on top of the built-in profile.

## 2026-12-01.1

- Switched the piano mic trainer to **spectral fingerprint matching**: recording a key now saves its full 61-bin frequency fingerprint without rejecting strikes via pitch-guessing, and live detection matches against your trained fingerprints first before falling back to pitch detection.

## 2026-11-30.3

- **Larger training keyboard:** Made the 61-key piano training keyboard in **Settings → Real piano mic** more than twice as wide and tall (`1368 × 116`) so individual white and black keys are easy to tap, and centered it on Middle C when opened.

## 2026-11-30.2

- **Train your piano mic (61 keys, C2–C7):** Added a guided key-by-key mic trainer under **Settings → Real piano mic** built for your 61-key Casio CT-S1 sitting near the speakers.
- **Train in sessions or one key at a time:** Start with **Middle (C3–B4)**, then add **Upper (C5–C7)** or **Lower (C2–B2)** whenever you like, or tap any individual key on the 61-key map to train or redo just that key.
- **2-second room noise check:** Measures your room's quiet background hum so HearPlay ignores it and listens cleanly for real key strikes, then uses each key's saved overtone fingerprint to fix octave jumps and speaker imbalance.

## 2026-11-30.1

- **Step-by-step phrase building:** In Hunt mode on 3- to 6-note melodies, HearPlay now starts by playing just the first 2 notes, then adds one note at a time as you nail each piece until you're playing the full melody. You can turn **Build phrases step by step** on or off in Portrait → Settings → Practice.
- **Calmer phrase pacing in Hunt mode:** Multi-note phrases in Hunt mode now play slightly more unhurriedly so it's easier to hear each note before answering.
- **Clearer missed-note spotlight:** When Watch & listen replays a phrase after a miss or Show Me, the exact note you missed stays lit longer so it's easy to spot.

## 2026-11-29.6

- **Each key must pass on its own:** Multi-key levels (like C, F, G or D, B♭, A, E♭) now require at least 10 answers at 85% or higher in *each* key individually before unlocking the next level, and Progress shows each key's status beneath the bar.
- **More focus on new keys:** Multi-key levels now start on and spend most of their time on keys you haven't passed yet (like F and G) instead of letting familiar C carry the score.
- **C-only two-note bridge:** Added *Two notes: 1, 3, 5 · C* right before two-note phrases in C, F, and G (27 steps total).
- **Automatic step-back when rusty:** If you struggle for a stretch on your current level (below 55% over 10+ answers), HearPlay automatically steps back one level to refresh—and can step back further if needed—until you hit 85% over 10+ answers, then brings you smoothly back up. A rough patch inside a level (below 60% over your last 8 answers) also softens back to Hunt mode.

## 2026-11-29.5

- **Fewer, clearer levels (33 → 26):** Removed the separate "lit key" hint levels so every level stays purely by ear.
- **Smoother phrase & melody ramp-up:** Whenever you start a phrase or melody level—or rotate to a new key—HearPlay starts with one single-note check in that key, then lights up only the first key of phrases in that key until you've played a couple cleanly, before dropping the lit key.
- **Confidence reviews:** Mixed-in review phrases from earlier levels light up their first key again as a quick anchor.

## 2026-11-29.4

- **Weekly backup reminder:** Progress now gently reminds you every 7 days to save a backup copy (with one-tap **Back up now** and **Later** buttons, a small dot on the **Progress** tab when due, and a **Last saved** label next to Export/Import).
- **Settings cleanup:** Moved **Soft backing chord** into **Sound & keyboard**.

## 2026-11-29.3

- **Grouped Settings sections:** Removed the redundant Settings heading and grouped settings into **Practice**, **Cadence & pacing**, **Sound & keyboard**, and **Real piano mic** cards, with the Salamander Grand Piano credit beneath the last card.
- **Progress tab updates:** Moved **Backup & reset** (Export, Import, and Reset) to the bottom of the Progress tab and removed the redundant Progress heading.

## 2026-11-29.2

- Wrapped the Salamander Grand Piano credit line onto two balanced lines at the bottom of the Settings tab.

## 2026-11-29.1

- **Portrait tabs:** Added **About**, **Settings**, and **Progress** tabs at the top of the upright screen so each section is easy to reach without scrolling past everything else.
- **Cleaner Settings footer:** Removed the extra About box at the bottom and moved the Salamander piano sound credit to a single line at the bottom of the Settings tab.

## 2026-11-28.23

- **Unlock at 85%, master at 90% (Day 2 only):** New steps now unlock at 85% accuracy, while Mastered still requires 90% on a separate day—using only that day's answers.
- **Expanding review (3, 7, 21 days):** Mastered steps are re-checked after 3, 7, and 21 days. If a step slips below 80% during a check-in, it returns to Day 1 Ready for another confirmation.

## 2026-11-28.22

- HearPlay now notices your weak spots and gives you a little extra practice on them. It tracks your first try at each scale degree, key, interval (step size), direction (up, down, repeated), phrase length and shape, chord, chord inversion and chord change.
- When one of these lags well behind your average on the step you're working on, it shows up up to about twice as often. Nothing changes until you have at least 15 answers on the step and about 60% accuracy, and the extra practice fades out as you near 90%.
- Progress now has a **Skill breakdown** with a bar for each of the seven scale degrees and a short list of your weakest areas.

## 2026-11-28.21

- Updated the **What it is** description on the portrait screen to say "HearPlay teaches you to play piano by ear."

## 2026-11-28.20

- In **Watch & listen** (after a miss or **Show Me**), HearPlay now switches to **Try again** right away when the microphone is off (or as soon as the last tone starts when the microphone is on) instead of waiting for the last note to finish ringing.

## 2026-11-28.19

- Fixed the synth envelope so the fundamental tone rings out smoothly without cutting off early.
- When the microphone is off, HearPlay now switches to listening right away as soon as a prompt starts, so fast answers are never treated as interruptions.

## 2026-11-28.18

- Matched the synth's sustain and ring-out duration to the Salamander piano so notes in phrases and resolutions no longer cut off early.

## 2026-11-28.17

- Added a **Sound** option in portrait settings to choose between **Piano (Salamander)** and **Synth**, along with a **Synth warmth – brightness** slider.

## 2026-11-28.16

- When the microphone is off, HearPlay switches to listening even sooner (right away on single notes and chords, and slightly before the last tone on phrases) so fast answers are never treated as interruptions.

## 2026-11-28.15

- You can now answer as soon as the last tone of a note, phrase, or chord starts sounding—even while it is still ringing—without triggering a replay.

## 2026-11-28.14

- Scaled the mini piano slightly smaller inside the burnt-orange ear in the app icon, and placed the smaller icon beside the HearPlay title at the same height on the portrait screen.

## 2026-11-28.13

- Styled the HearPlay title on the portrait screen in two-tone periwinkle ("Hear") and blue ("Play").

## 2026-11-28.12

- Updated the app icon, home-screen icon, opening screen icon, and Dynamic Island/lock-screen icon to the all-periwinkle-blue keyboard with two indigo sharp keys inside the burnt-orange ear, and placed the HearPlay name above the icon on the portrait screen.

## 2026-11-28.11

- Removed the "Learn Keyboard with Ease" catchphrase from the opening screen and lock-screen player info.

## 2026-11-28.10

- Renamed the app and repository from Kease to HearPlay, including the home-screen web app address (`/hearplay/`) and exported backup file names. Earlier Kease backups can still be imported.

## 2026-11-28.9

- Fixed quick double octave shifts during second-day reviews: if an older step uses a narrower octave range than your current octave, the review waits until you have earned the next octave shift instead of shifting again after 1–3 questions, and resets the clean-answer counter when it shifts.

## 2026-11-28.8

Fixes from a full audit of the app.

### Scoring and lessons
- Each question is now scored once. A miss followed by the correct retry, or Show Me, counts as one miss and one round (it used to count twice).
- Chords in high keys can always be finished: the chord moves down an octave when its top note would not fit.
- The app no longer announces a new top octave while playing a lower one.
- Second-day confirmation questions now use the step's own keys and octaves, in short blocks with a steady key.
- The warm-up now also runs when you come back to an open app after a break: 3 questions, 4 after a day away, 5 after three days.

### Microphone mode
- A single ringing piano note is counted once. The same note counts again when you strike it again.
- The mic starts listening again after the app is reopened. The button lights only while it is really listening, and one tap switches it.

### Buttons and screens
- Cadence: after an answer it leads into the next question; during a question it replays the cadence and then the question; while paused it plays and stays paused.
- Jam follows the selected mode and stops when the phone is turned upright.
- Keys no longer stay colored or pressed after a pause or a quick answer.
- App updates wait until you are not playing, including in Free Play.

### Settings and backups
- Import accepts only Kease backups and asks before replacing your progress.
- Reset says which mode it clears. Other modes are kept.
- In Dorian, Phrygian, Lydian, Mixolydian and Locrian, the cadence style list shows only choices that sound different, and the seventh-chord choice now plays a seventh chord.

### Offline and project files
- Kease no longer deletes other apps' saved offline files on the same website.
- Updated the overview and working rules, added this changelog and CLAUDE.md.

## Earlier versions

Versions up to 2026-11-28.7 were released before this changelog existed. Their history is in the repository's commit list.
