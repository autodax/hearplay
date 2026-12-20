# Plan

**Status:** Completed

## Intended Changes

- [x] Verify GitHub Gist sync saves and restores sound source, synth preset, and custom synth slider settings (`state.settings`).
- [x] Build an interactive preset audition page (`tools/sound-audition.html`) using HearPlay's exact synth engine so Steve can listen to candidate presets (Pipe organ, Harpsichord, Marimba, Music box, Soft strings, Warm brass, plus bonus Vibraphone and Warm reed) alongside the 4 existing presets and pick favorites.
- [x] Add Steve's chosen presets (`Marimba`, `Vibraphone`, `Warm brass`, `Warm reed`) to `SYNTH_PRESETS` and the `Preset` dropdown (`#synthPresetSelect`) in `index.html`.
- [x] Verify the updated `index.html` diff and syntax cleanly.
- [x] Bump `APP_VERSION` to `2026-12-20.1` in `index.html`, update `CHANGELOG.md` and `AGENTS.md`, commit locally, and mark `PLAN.md` Completed.

## Spec Template

### Add New Synth Sound Presets

- **Goal:** Give HearPlay a wider variety of distinct instrument presets in the Synth **Preset** dropdown so ear training can be practiced across contrasting timbres (keyboard, mallet/chime, strings, brass/woodwind), all syncing automatically via GitHub Gist.
- **Expected Behavior:**
  - First, Steve opens `tools/sound-audition.html` locally in his browser to audition 8 new candidate presets alongside the 4 existing ones (using single-note, cadence, melody, and live mini-keyboard buttons) and picks which ones to keep.
  - Once chosen, the new presets appear in Settings → Sound → Synth → **Preset**, populate the existing Waveform/Attack/Hold/Release/Brightness/Reverb sliders, and sync automatically across devices in `state.settings` via the private GitHub gist.
- **Visual / Technical Specs:**
  - Pure HTML/CSS/JS, no external dependencies.
  - All new presets use HearPlay's existing 6 synth waveforms (`triangle`, `plucked`, `twang`, `sine`, `sawtooth`, `square`) and existing slider parameter ranges so custom tweaking and GitHub Gist sync remain 100% backward-compatible across devices.
  - Audition page lives in `tools/sound-audition.html` (git-tracked helper or local preview tool) and mirrors `AudioEngine.playSynthVoice` verbatim.
- **Approval / Preview Needed:**
  - Steve auditions and picks his favorite presets from `tools/sound-audition.html` before any changes are applied to `index.html`.
  - Show a screenshot preview of the updated Settings Sound section before pushing.
- **Likely Files:**
  - `tools/sound-audition.html` (new preview/audition page)
  - `index.html` (`#synthPresetSelect` options and `SYNTH_PRESETS` map)
  - `CHANGELOG.md`, `AGENTS.md`, `PLAN.md` (on completion / push)
- **Verification:**
  - Audition each preset (single note, cadence, melody, live held key) in `tools/sound-audition.html`.
  - After applying picks to `index.html`, test selecting each preset in Settings, verify sliders update and stay matched (not flipping to `Custom`), verify `Test note` plays cleanly, and check layout at `874 × 402`.
