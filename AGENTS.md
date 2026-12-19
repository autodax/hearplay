> **Session Startup:** Before making any changes, always check for a PLAN.md file in the project root. If it exists and has uncompleted items, read it and follow it as your instructions. If it is empty or marked completed, ignore it and ask what to work on next.
>
> **Keeping PLAN.md updated:** Whenever we plan a new change, feature, or fix, write the intended changes and their full specs into `PLAN.md` (setting **Status** to `In Progress` with unchecked `[ ]` items) before or as work begins so I can pick up seamlessly in a new chat or AI. Update specs as decisions change, check off `[x]` items as they finish, and mark `PLAN.md` **Completed** once all items are done.

# HearPlay: rules and handoff guide for AI agents (`AGENTS.md`)

This file (`AGENTS.md`) is the single AI source of truth for all project rules, context, decisions, and status; `CLAUDE.md` just points here. Read this file first, and keep it current.

This repo is **HearPlay**, Steve's standalone play-by-ear piano keyboard web app for GitHub Pages (`https://autodax.github.io/hearplay/`). Companion to Steve's Ear Trainer (`autodax/ear`), but a clean-slate standalone app focused on playing directly on a piano keyboard by ear.

**This repo is public.** Anything written here, including these notes, can be read by anyone.
Never put personal details in the repo: no addresses, account numbers, balances, salary, or tokens.

## Working with Steve

- Steve prefers plain language over code (he can read some code, but doesn't want to). Describe changes in plain language: what he'll see and do, not how it's built. Don't paste code into replies.
- Use clickable choice buttons (via the question modal, which always includes a free-response write-in option) for **every** question (Steve asked for multiple choice always, Dec 18 2026)—including asking whether to push or make more tweaks.
- He uses an iPhone (Safari, and saved to the home screen as a web app), in **landscape orientation** for this app. Mobile-first.
- When a choice is visual (icons, layouts, sounds), show a few options side by side before committing to one, and **always show a screenshot preview before pushing any visual or layout change**.
- **Never push until Steve explicitly tells you to push.** Make the changes, test them, and show a screenshot preview for any visual/layout change—then offer clickable choice buttons (e.g. Push now / Make more tweaks) and wait for his go-ahead before committing and pushing.
- Once he says to push: push it, then say briefly what changed and anything he must do (for example, swipe the app away and reopen it). Always put the version number (`APP_VERSION`) **at the very end** of that message so he can spot it easily, every time something is pushed.

## Start here

Read `README.md` for the human overview and `CHANGELOG.md` for what changed in each version.

## Files and organization

- `index.html`: standalone landscape iPhone web app (`APP_VERSION` in script).
- `manifest.json`: landscape home-screen web app settings (`name: HearPlay`, `scope: /hearplay/`).
- `keys-sw.js`: offline service worker caching the page, icons, and Salamander piano samples for the full 88-key range. **This site hosts other apps too: HearPlay may only create or delete saved offline files whose names start with `keys-cache-`.**
- `icon-180.png`, `icon-512.png`: Recolored Dec 4 2026 to match the Prompt Icons palette with higher contrast for iOS Tinted and Glass modes (`?v=3`). Also set as `MediaMetadata` artwork in `AudioEngine` for the Dynamic Island and lock screen while playing.
- `piano/`: Salamander Grand Piano `.m4a` samples (CC BY 3.0, Alexander Holm, copied from `autodax/ear`).
- `CHANGELOG.md`: plain-language list of changes per version.
- `notes/curriculum-plan.md`: full Stage 1 (C-first hybrid step ladder) and Stage 2 (mistake-spotting & repair drills) plan.
- `assets/piano-warm-ivory.png`, `assets/piano-warm-ivory-template.png`: reference and clean two-octave warm ivory keyboard artwork.

## Every change

1. `git fetch` and rebase onto `origin/main` before pushing.
2. Test before pushing, using a landscape iPhone-sized viewport (e.g. `874 × 402` or home-screen landscape dimensions).
3. Commit messages in plain language, describing what changed for the user.
4. Keep this `AGENTS.md` current in the same commit whenever a decision is made, a preference is learned, or an idea evolves. Only record Steve's stated decisions under **Decisions**; keep proposals and guesses separate.
5. With every push: raise `APP_VERSION` in `index.html`, add a plain-language entry at the top of `CHANGELOG.md`, and if any saved offline file changed, raise the cache number in `keys-sw.js`.

## Status, decisions, and open ideas

### Decisions (Steve's, Nov 25–29 2026)
- **Name & opening screen:** Renamed from **Kease** to **HearPlay** (Nov 28 2026), and removed the *"Learn Keyboard with Ease"* catchphrase. Portrait opening screen leads with the large two-tone **HearPlay** title ("Hear" in periwinkle `#7eabff`, "Play" in blue `#5a86ee`) beside a matching-height (`40px`) app icon, directly above **How it works** (with landscape/lying-down guidance and inline landscape phone icon) and larger section headings.
- **Landscape orientation, minimal top strip (Option B + Set B custom icons, Nov 27 2026):** Landscape orientation on iPhone with minimal top strip. Removed Level dropdown, step dots, and Pause button from the landscape top bar (Level stays in Portrait → Settings and Progress Practice buttons; rotating to portrait or leaving auto-pauses cleanly). Top strip has **Jam** and **Cadence** on the left, bigger 17 px bold status text with Set B sky/amber SVG icons spaced 11 px from text, and **Show Me**, **Play/Replay**, and **Free Play** on the right.
- **GarageBand-style 3D keys & 2-octave visibility:** Ivory-white keys with subtle top cast shadow and recessed grey pressed state, sculpted 3D black keys, all keys bright (no dimming). Active keys marked with a periwinkle bottom lip (**Highlight active keys** toggle in Portrait → Settings); during lessons with highlights on, non-active keys are ignored silently. **C key labels** (`C2`–`C6`) default On, toggleable in Settings; no dot on illuminated keys. Two-octave key height sits at `302px` with side margin `max(12px, 36% safe-area)`. Optional **Two-tier 4-octave keyboard** in Portrait → Settings.
- **Playing lying down:** No orientation lock button; holding the iPhone upside down (cameras at the bottom) keeps iOS in whichever full-size landscape direction is active.
- **Audio, Synth & Mute switch:** Must play with mute switch on (`navigator.audioSession.type = 'playback'` + silent looping `<audio>` retried on `touchstart`/`touchend`/`click`). **Sound** selector in Portrait → Settings: **Piano (Salamander)** default, or **Synth** with presets (**Warm piano**, **Nylon guitar**, **Banjo**, **Electric keys**, **Custom**) plus **Waveform**, **Attack**, **Hold ring (while pressed)** (`None`, `0.2 s – 8.0 s`, `Infinite`), **Release ring (after lift)** (`0.05 s – 2.00 s`), **Brightness**, **Reverb**, and a **Play** test button.
- **Drag across keys & hold-to-sustain:** Sliding plays each key smoothly; in **Free Play** and **Jam**, holding sustains with damper fade-out on lift; on-screen keyboard lesson answers ring out naturally.
- **Free Play chord readout & shift arrows (Dec 17 2026):** Shows all pressed chord key names (up to four, with `…` if more). Enlarged shift arrows on both 2-octave and two-tier 4-octave keyboards shift by 1 note on tap and 1 octave on hold.
- **No replay on correct & polite wait:** ~1.85 s calm pause after correct answer (no phrase replay). Tapping keys while pausing delays next test ~1.4 s; when mic is off, HearPlay switches to listening immediately as the prompt or **Watch & listen** starts; when mic is on, tapping before the last tone cancels/waits until that last tone starts.
- **Earned octave shifts & hunt retry:** Shift octave only after 6+ clean answers and 2 clean in a row, playing a `I-IV-V-I` cadence in the new octave. In Hunt mode, extra tries say *"Got it — once more"* and replay once cleanly. No "Higher / Lower" text during hunting; **Show me** rescue button in top strip.
- **Two-day 90% mastery, per-key gates & rusty fallback (updated Nov 29 2026):** Unlock **Day 1 Ready** at **≥85%** clean accuracy across rolling window (**40** prompts for 1–2 note skills, **30** for 3–6 note melodies/chords) **plus** on explicit multi-key levels (`C, F, G`, `D, B♭, A, E♭`) each key individually must reach **≥10 answers at ≥85%** (`state.keyHist`, last 15 per key), with key selection heavily favoring unpassed/new keys over familiar C and Progress showing per-key progress under the bar. Confirm **Mastered** at **≥90% on a separate calendar day** (that day's answers only, ≥1/3 of window; dropping below **65%** over 8+ Day 2 answers demotes back to in-progress). Expanding re-checks at **3, 7, and 21 days**; slipping below **80%** demotes to **Day 1 Ready**. A rough patch inside a level (<60% over last 8 answers) softens back to **Hunt** mode; prolonged poor performance on an Auto level (<55% over 10–12 recent answers) triggers cascading automatic **fallback** (`state.fallback`) stepping back one level at a time to refresh until hitting ≥85% over 10+ answers, then stepping smoothly back up (with a **Return** button on the Progress tab).
- **C-first MLT Spiral Sequence, 3-phrase working set & 7 Musical Modes (updated Dec 17 2026):** Reorganized into a **C-first** 5-chapter MLT progression: stay in **C** from `1, 3, 5` → Dominant (`7, 2`) → Subdominant (`4, 6`) → **5-note melodies**, then double back through **F** and **G**, before opening all 12 keys and **Chords & Harmony** (which also progresses **C** → **F** → **G** → all 12 keys). Automatic **Refreshing** (fallback) steps back to the nearest earlier step in the **same key**. Keeps lessons in the same key and octave for at least 20 questions before rotating, and keeps Day 2 confirmations and mixed-in confidence reviews in the current key. 2–5 note phrases and melodies use a **3-phrase working set** where twice-clean phrases graduate into a growing **learned pool** (~25% review). All **7 Musical Modes** (Major, Dorian, Phrygian, Lydian, Mixolydian, Minor, Locrian) in Portrait → Settings with separate saved progress (`state.mode` + `state.modeStore`). Includes **Cadence style**, **Cadence frequency**, **Resolution style**, and **Cadence / Notes / Resolution speed** selectors, plus **Soft backing chord** toggle (under **Sound & keyboard**).
- **Single-note resolution & error sound (Nov 27 2026):** Stepwise resolution starts on the next note toward nearest tonic; wrong guess in Clean mode plays low error tone then full resolution from correct note.
- **Full 88-key track, C2–C7 lessons, fractional-octave centering:** Smooth 1.5 s glide centering active keys (**Vary octaves** toggle in Settings), smart non-repeating exercise supply (`pickNoRepeat`), 48 melody hooks, on-demand **Jam** groove.
- **Portrait = tabbed About, Settings, Progress & backups (updated Dec 17 2026):** Pinned tab bar (**About**, **Settings**, **Progress**) remembers the active tab; **About** notes chords, inversions, chord changes, and the `I – vi – IV – V` Jam progression. Settings are grouped into **Practice**, **Cadence & pacing**, **Sound & keyboard**, **Real piano mic**, and **Profile & GitHub sync** (multi-user private GitHub gist `hearplay-progress-<username>.json`). Progress uses plain learner-friendly labels (`78% · goal 85%`, `12 left`, `Confirm tomorrow`, `Mastered ✓`), Ear Trainer palette (`#7eabff`, `#5a86ee`, `#bfe3ff`, `#d9895a`, **no green on progress bars**; green check mark on correct lesson answers), two-step Reset confirmation, and **Backup & reset** with a 7-day backup reminder.
- **Responsive iPad layout & keep-awake (Dec 14 2026):** iPad shows **Keyboard** as the first tab in both portrait (2 octaves) and landscape (3 full octaves), centered tabs, and uninterrupted practice on rotation. Screen stays awake automatically in keyboard mode (Screen Wake Lock + iOS muted-video fallback).
- **Daily goals & keyboard readout (updated Dec 14 2026):** **Daily rounds** (Off or 10–100, default 40) and **Daily duration** (Off or 10–60 min, default 15) sliders, celebrating once per day when first target is reached. Three-card readout strip with bigger buttons, centered wrapping prompt text, live stage/daily counter, and today's percentage correct.
- **Piano Microphone Mode & 61-key calibration (updated Dec 13 2026):** Optional **Listen to real piano** toggle + synced **Mic** button in top bar, using a dedicated audio listener for iOS Home Screen web app routing (defers start until landscape). NSDF McLeod pitch detection (`C2`–`C7`), `play-and-record` audioSession, `echoCancellation: true`, strict `PianoMic.muteFor(...)` windows (stays muted until app notes and backing chord finish decaying, while allowing immediate piano strikes and cutting off app output on strike), **Note loudness with mic** slider (`0.02×`–`1.5×`, `0.15×` sweet spot), **Match volume**, **Test piano mic**. Accepts pitch classes in any octave mapped onto active keys, touchscreen remains active, shows **Roll chord** tag on simultaneous chords. Includes **Train your piano (61 keys, C2–C7)** in Portrait → Settings → Real piano mic for Steve's Casio CT-S1 (phone on top near speakers): 2-second quiet-room noise floor check, session presets (**Middle C3–B4**, **Upper C5–C7**, **Lower C2–B2**), interactive 61-key map to train or redo any single key (2 strikes per key), saving 6-harmonic overtone fingerprints on-device (`keys.micProfile.v1`) to resolve octave jumps and speaker asymmetry.
- **Adaptive weak-spot targeting (built Nov 29 2026):** Tracks first-try answers per mode in `state.items` (last 12 per feature: `deg`, `key`, `int`, `dir`, `len`, `contour`, `cdeg`, `inv`, `chg`). Activates at ≥15 answers and ≥60% step accuracy; weights lagging features (≥5 answers, ≥15 pts behind) up to 2× (fading out from 90% to 100%).
- **C-first hybrid & mistake-spotting design choices (Dec 18 2026):** On-screen tapping is primary (finger technique across keys is secondary), so staying in C longer and bringing rhythm and chords in early is preferred. **Accept the right note in any octave by default** (with an optional Settings toggle for strict octaves), allow single-note scale degrees to span octaves (`C3–C5`), then **return strictly to one octave (`C4–C5`) for all chords, phrases, and melodies in Chapters 1–4** before expanding to additional octaves later in Chapter 5. Confine all two-note bridge steps to **in-key functional and tendency pairs only (never random intervals)**, always build new 3+ note phrases step by step, include a **one-time "hear & see it" preview** (unscored warm-up with immediate echo tap-back) for brand-new phrases and chords before fading straight to Hunt → Clean retrieval, include short listen-only moments (~20 s groove every 8–10 answered questions, on by default with a one-tap Skip button and Settings toggle), and offer an optional Ch. 4 silent audiation pause (off by default). **Progress migration dropped** — start lesson progress fresh on the new 28-step ladder (`ladder: 2`) while preserving all Settings, daily goals, synth presets, GitHub sync login, and 61-key piano mic calibration. For Stage 2 mistake-spotting, start with **Note Swaps** and **Late-Phrase Memory Slips** active while quietly logging the other four patterns, and remove wrong-octave mistake detection.

### Choices made during audit fixes (`v2026-11-28.8`, Nov 28 2026; unconfirmed by Steve)
- **Scoring:** one scored result per question (`scoreOnce()`, never `recordOutcome()` directly).
- **Step-by-step phrase bridge (`v2026-11-30.1`):** On 3–6 note phrases in Hunt mode, **Build phrases step by step** (`phraseBridgeToggle`, default On) builds from 2 notes up to the full phrase (`phraseTargetLen`), paired with slightly calmer Hunt phrase pacing (`0.82×`) and a longer highlight on the missed note during **Watch & listen**.
- **Confirmation questions:** blocks of one cadence length using the step's own keys/octaves (~65% while due); waits for earned octave shift if outside range and resets `cleanInOctave`.
- **Warm-up length:** 3 questions after >10 min away, 4 after a day, 5 after three days.
- **Cadence during answer playback:** plays before the next question.
- **Church-mode cadence styles:** reduced to Mode cadence, I chord, Seventh chord on I, Several tonics, Single tonic.
- **Reset:** clears only the current mode and says so.
- **Mic counting:** recently heard note counts again only after a fresh strike.

### Technical notes & iPhone PWA lessons
- **Touch suppression:** attach non-passive `touchstart` with `e.preventDefault()` on the keyboard to suppress iOS Safari's long-press magnifying glass.
- **Auto-updates:** checks GitHub `APP_VERSION` on open and foreground (`checkForUpdate()`), reloads via `?v=<version>` when idle (`busyForUpdate()`), guarded by `sessionStorage` `keys.updateTried`.
- **Key flashes:** `flashKey()` keeps its own timers so `clearTimers()` can't leave a key colored.
- **Landscape viewport:** design for `874 × 402` / standalone safe areas for Dynamic Island and home indicator.

### To do & open ideas
- **Dec 18 2026 — Stage 1 (28-step C-first hybrid ladder) & Stage 2 (mistake-spotting & repair drills) built (`v2026-12-18.3`):** Implemented both stages together in `index.html` with a clean fresh start on `ladder: 2` (Settings, daily goals, synth presets, GitHub sync, and 61-key mic calibration preserved). Full blueprint is in `notes/curriculum-plan.md`.
- Long-term goal: seamless, level-less adaptive progression without hard level walls (sprinkled ~20–25% confidence review, automatic warm-up/recap, temporary hunting on new skills).

### Keeping this current
- Update this `AGENTS.md` and `CHANGELOG.md` in the same commit whenever a decision is made, a preference is learned, or an idea evolves.
