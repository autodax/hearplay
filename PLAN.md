# Plan

**Status:** In Progress

## Intended Changes

- [ ] Record all **61 single notes** (`C2`–`C7`, left to right, 1 clean strike per key with a short pause between) from the **61-key keyboard** in a quiet room using the iPhone at its normal practice spot.
- [ ] Record a set of **chords** from the **keyboard** (starting with major/minor triads in the middle range, plus any common chords you want tested) so HearPlay can verify and tune multi-note mic detection on the keyboard's speakers.
- [ ] Analyze the recordings to build a fresh 61-key log-compressed spectral fingerprint profile for the **keyboard** (replacing the built-in Casio CT-S1 profile in `index.html`).
- [ ] Test single-note and chord accuracy against the recording and live with the iPhone mic in **Test piano mic** and **Free Play**.
- [ ] Update `AGENTS.md` (keyboard & profile details), `CHANGELOG.md`, and `APP_VERSION` in `index.html` once ready, then commit and ask before pushing.

## Spec Template

### Record Notes & Chords from a 61-Key Keyboard

- **Goal:** Replace the built-in Casio CT-S1 microphone fingerprint profile with one tuned for a generic **61-key keyboard** so HearPlay accurately hears both single notes and chords from its speakers.
- **Expected Behavior:**
  - Single-note mic mode and **Free Play** recognize all 61 keys (`C2`–`C7`) reliably at normal playing volume without octave jumps.
  - Multi-note chord strikes light up the right keys in **Free Play** and register cleanly in chord lessons.
  - Any live room noise check or per-key re-training done inside **Settings → Real piano mic** continues to overlay on top of the built-in 61-key keyboard profile.
- **Visual / Technical Specs:**
  - Replace the existing built-in 61-key spectral fingerprint data in `index.html` (loaded by `PianoMic.loadProfile()` under `keys.micProfile.v1`).
  - Keep the existing `8192` FFT log-compressed spectral matching and `PianoMic.muteFor(...)` behavior unless testing shows the keyboard needs threshold tuning.
  - Save raw recordings locally only (do not commit large audio recordings to the public GitHub repo).
- **Approval / Preview Needed:**
  - Share the accuracy test results (out of 61 keys + chords) before updating `index.html` and ask before pushing.
- **Likely Files:**
  - `index.html` (built-in 61-key fingerprint profile & CT-S1 comments/labels)
  - `AGENTS.md`, `CHANGELOG.md`, `PLAN.md` (on completion / push)
- **Verification:**
  - Offline accuracy check against the recorded notes and chords (target ~61/61 on single notes).
  - Live iPhone test in **Settings → Real piano mic → Test piano mic** and **Free Play** in landscape (`874 × 402`).
