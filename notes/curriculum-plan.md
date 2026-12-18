# HearPlay Redesign Plan: C-First Hybrid Ladder & Mistake-Spotting

This document captures the full, merged design for HearPlay's **Stage 1** (C-first hybrid step ladder) and **Stage 2** (mistake-spotting and repair drills), updated with Steve's feedback from the `2026-12-18.1` trial and Dec 18 design review.

*Status: Design notes ready for implementation when Steve asks to start Stage 1. Nothing in `index.html` has been changed yet.*

---

## Core Pedagogy & Goal

Steve practices primarily on the **on-screen landscape iPhone keyboard** (and optionally with a real piano mic). The goal is to hear any melody or chord progression by scale-degree function (`1–7`, never solfège) and play it directly—all the way to melodic dictation—without needing traditional multi-key finger technique first.

The progression combines two complementary research-backed frameworks:

1. **Edwin Gordon (Music Learning Theory):** Sound before symbol; harmonic context first; functional order (**Tonic `1, 3, 5` → Dominant `7, 2` → Subdominant `4, 6`**); arpeggiated chord idioms early (`1–3–5`, `5–7–2`) to prevent **contour-guessing** (sliding by up/down shape without hearing scale-degree function).
2. **Gary Karpinski (*Aural Skills Acquisition*):** Working-memory **chunking** past the 3–4 item limit; building longer melodies by stitching familiar idioms; natural rhythmic grouping/meter as memory glue; implied harmony; and optional short audiation retention pauses.

---

## Lessons Learned From the `2026-12-18.1` Trial (Must Fix in Stage 1)

The first trial (`2026-12-18.1`, reverted in `2026-12-18.2`) felt too steep right after updating because:
- **Two-note steps were skipped:** Chapters 1, 2, and 3 jumped straight from single notes to 3-note phrases.
- **Octave shifts + strict octave matching hit immediately:** Moving out of `C4` across `[C3, C4, C5]` while requiring exact octave taps felt punishing for a play-by-ear goal.
- **Step-by-step phrase building shut off in Clean mode:** Carried-over or quick-check steps jumped straight to full 3-note phrases.
- **Carried-over reviews fired immediately** before settling into the new ladder.

### Confirmed Guardrails (Steve, Dec 18 2026)
- **Accept any octave by default** on the on-screen keyboard (`midi % 12` pitch-class match, matching real-piano mic behavior), with an optional **"Require exact octave"** toggle in Settings (off by default).
- **Single-octave chords, phrases & melodies first:** Single-note scale degrees can span octaves (`C3–C5` in Step 2), but all **chords, phrases, and melodies in Chapters 1–4 stay strictly inside one octave around middle C (`C4–C5`)** before expanding to additional octaves later in Chapter 5.
- **Explicit 2-note functional-pair bridges (never random intervals):** Whenever new scale degrees enter, a dedicated 2-note step uses **in-key functional and tendency pairs only** (e.g., `1–3`, `3–5`, `5–1`; `7–1`, `2–1`, `5–7`, `5–2`; `4–3`, `6–5`, `4–6`, `6–1`)—never random intervals—before moving to 3-note chord idioms.
- **Always build new 3+ note phrases step by step** (`2 of N → ... → full`, even in Clean mode) while a phrase is still being learned in the 3-phrase working set.
- **One-time preview for brand-new phrases and chords:** The very first time a new chord or working-set phrase appears, play and light it once (with an immediate echo/imitation tap-back) before fading straight into **Hunt → Clean** retrieval. Never leave lit-key previews on permanently (avoids the expertise reversal effect / visual-memory shortcut).
- **Ease in carried-over reviews** after migrating so `3/7/21`-day checks don't ambush the learner on day 1 of the new ladder.

---

## Stage 1 · C-First Hybrid Step Ladder (~28 Steps)

### What You'll Notice
- **Stay in C much longer (Chapters 1–4):** Master single notes, patterns, natural phrasing, 2-bar melodies, chords, and chord progressions in C before transferring to other keys in Chapter 5.
- **Chords enter early:** `I` and `V` roots appear in Chapter 1; `I`/`V` triads and melodies over soft chords appear in Chapter 2; `I, IV, V, vi` appear in Chapter 3.
- **One-time "hear & see it" preview on brand-new material:** When a brand-new phrase enters the 3-phrase working set or a brand-new chord/inversion is introduced, HearPlay plays and lights it once so you can echo it back; every round after that goes straight to **Hunt → Clean** by ear (with **Show Me** / **Watch & listen** on misses).
- **100% musical patterns (no random contour walks):** Every phrase comes from functional idioms (`1–3–5`, `5–7–2`, `3–2–1`, `4–6–1`), stitched 2-chunk pairs, or curated real-tune motifs.
- **Natural ungraded rhythm:** Phrases of 3+ notes play with musical phrasing (gentle bar grouping and longer landing notes). Only the notes are graded, never tap timing.
- **Short listen-only moments:** Every ~8–10 answered questions, HearPlay can play ~20 seconds of current patterns over a soft groove with nothing to answer (one-tap Skip, toggleable in Settings, pauses `PianoMic` cleanly).
- **Everything works identically in all 7 modes** (all patterns are stored by scale degree, never hardcoded to C major MIDI), with each mode keeping its own progress.

### The ~28-Step Ladder

| # | Step | Notes / Scope | Maps as Done If Previously Mastered |
| --- | --- | --- | --- |
| **Ch. 1** | **Key of C · Home Chord (`1, 3, 5`) & Beat Feel** | | |
| 1 | Single notes: `1, 3, 5` around middle C | `C4` window | `m01` |
| 2 | Single notes: `1, 3, 5` heard across octaves | Plays `C3–C5`; any matching `C/E/G` key accepted | `m02` |
| 3 | Home-chord 2-note functional pairs (`1–3`, `3–5`, `5–1`, etc.) | Functional chord pairs only (never random intervals), one octave (`C4–C5`) | `m05` |
| 4 | Home-chord 3-note idioms (`1–3–5`, `5–3–1`, `1–5–3`, `3–1–5`) | Evenly spaced, one octave (`C4–C5`) | `m12` |
| 5 | Chord roots: `I` and `V` | Early harmony anchor | `m26c` |
| 6 | Home-chord patterns with natural rhythm | 3–4 notes in `1, 3, 5` with bar phrasing | Quick check |
| **Ch. 2** | **Key of C · Pull Toward Home (`7, 2`) & Cadence Phrases** | | |
| 7 | Single notes: add `7` and `2` | `1, 2, 3, 5, 7` around `C4` | `m13` |
| 8 | Two-note tendency & pull pairs (`7–1`, `2–1`, `5–7`, `5–2`) | In-key functional pairs only (never random intervals), one octave | `m15` |
| 9 | Three-note pull idioms (`5–7–2`, `2–7–5`, `7–2–1`) | `1, 2, 3, 5, 7`, evenly spaced | `m16` (partial / quick check) |
| 10 | Ending phrases with rhythm (`3–2–1`, `1–7–1`, `5–2–1`, `1–2–3`) | 3 notes with natural cadence holds | `m16` |
| 11 | Chord tones: `I` and `V` triads | One at a time, then together | `m30c` / `m31c` (quick check) |
| 12 | 3-note melodies over a soft `I` or `V` chord | Soft backing chord active | New |
| **Ch. 3** | **Key of C · Color Notes (`4, 6`) & Full Harmony** | | |
| 13 | Single notes: add `4` and `6` | Full 7-note scale around `C4` | `m18` |
| 14 | Two-note color & resolution pairs (`4–3`, `6–5`, `4–6`, `6–1`) | In-key functional pairs only (never random intervals), one octave | `m19` |
| 15 | Three-note color & neighbor idioms (`4–6–1`, `6–4–1`, `5–6–5`, `3–4–3`) | Full scale, with rhythm | `m19c3` |
| 16 | Chord roots: `I, IV, V, vi` | The 4 core pop/folk chords | `m27c` (quick check with `vi`) |
| 17 | Chord roots: all seven | `I–vii°` | `m28c` |
| 18 | 4-note melodies (two joined idioms with rhythm) | Chunked pairs | `m19c4` |
| 19 | Chord tones & inversions: `I, IV, V, vi` | Arpeggiated/block + inversions | `m29c`, `m32c` |
| **Ch. 4** | **Key of C · Real-Style Melodies & Chord Progressions** | | |
| 20 | 5-note real-tune style motifs | Curated motifs + 2-chunk phrases | `m19c5` |
| 21 | 2- and 3-chord progressions (`I, IV, V, vi, ii`) | Real chord changes | `m33c` |
| 22 | 6-note melodies over moving chords (`I→V`, `IV→I`, `I→vi`) | 2-bar melodies with chord changes | New |
| 23 | Longer 6–8 note dictation phrases | Optional ~1.5 s "hear it in your head" pause (Settings, off to start) | New |
| 24 | Optional: outside color notes (`♭7, ♯4, ♭3`) | Chromatic embellishments in C | New (optional) |
| **Ch. 5** | **Fast Transfer to Other Keys** | | |
| 25 | Key of F sprint | Single-note scale → single-octave melodies over chords → progressions | `m19f5` + `m33f` |
| 26 | Key of G sprint | Same in G | `m19g5` + `m33g` |
| 27 | Circle-of-4ths key tour (`B♭ → E♭ → A♭ → D♭ → F♯ → B → E → A → D`) | Mixed melodies + progressions per key; expands to additional octaves | `m20d` (partial / quick check) |
| 28 | All 12 keys: rotating melodies and progressions | Full 12-key & multi-octave fluency (`C2–C7`) | `m25` + `m33` |

### What Stays From `2026-12-17.9`
- 3-phrase working set graduating at 2 clean plays into ~25% learned review pool (`phraseDecks`).
- Single-note opener in a new key (`isKeyIntroSingle`) and lit first key when starting a key or reviewing.
- Two-day mastery (`85%` Day 1 → `90%` separate Day 2), expanding `3/7/21`-day reviews, per-key `keyHist` gates, 20+ question key lock (`MIN_KEY_QUESTIONS`), Hunt → Clean auto-tightening, stepwise resolution on single notes.
- Real piano mic, two-tier 4-octave keyboard, iPad layout, Jam, cadences, Settings, backups, and GitHub gist sync.

### Saved Progress Migration
- Steps matching mastered old IDs carry over immediately.
- Newly inserted steps sitting *below* the user's furthest carried-over step get a short **Quick Check** (~10 questions at 85%: pass → done; miss → normal step).
- Old progress is archived in `ladderArchive` (never deleted), with a one-line note on Progress that the ladder was updated.
- Carried-over review timers are given a short grace period (~1–2 days or ~15 regular rounds) before popping up.

---

## Stage 2 · Mistake-Spotting & Repair Drills

*Built after Stage 1 ships, drawing on Stage 1's pattern library and targeting Stage 1's steps.*

### Core Rules & Guardrails
- **First tap per note only:** Hunt retries don't count toward mistake detection.
- **No hair-trigger:** Requires **3 or more** of the same mistake pattern within the last **8 scored questions** in the current step and key.
- **One drill at a time,** with ~15-question cooldown before repeating the same drill.
- **Short & non-punitive:** Announced inline in the status bar (e.g., *"Quick drill: 4 vs 6"*—no modal popup), exits after **3 clean answers in a row** or **6 rounds max**, and **drill rounds never count against 85%/90% step mastery**.
- **Pauses during warm-ups, Day 2 confirmations, and scheduled reviews.**
- **Works by scale degree (`1–7`)** across all 7 modes and all keys.

### Active Patterns at Stage 2 Launch (2 Patterns)

1. **Swapping Two Notes (e.g., `4 ↔ 6`, `7 ↔ 2`)**
   - *Detects:* Repeatedly pressing one specific scale degree in place of another (either direction).
   - *Repair:* Play a quick cadence to anchor the key, then 3–5 contrast rounds on those two notes (always resolved/anchored in the key), followed by biasing the 3-phrase deck toward phrases containing those notes for ~20 questions.
   - *Progress note:* `"Often swaps 4 and 6 · mixing in contrast rounds"`

2. **Memory Slipping Late in a Phrase**
   - *Detects:* In phrases of 4+ notes, notes 1–2 are nearly always right while the first error consistently lands on note 3 or later.
   - *Repair:* Keep step-by-step phrase building active (even in Clean mode) and slow phrase playback by ~10%. If slips persist, temporarily step down 1 note in length using two joined idioms, restoring full phrases after 5 clean full-length rounds.
   - *Progress note:* `"Memory slips after note 3 · building phrases step by step"`

*(Note: "Right note, wrong octave" from the original Stage 2 draft is **removed**, because HearPlay accepts the right note in any octave by default.)*

### Quietly Watched Patterns (~2 Weeks or ~300 Answers Before Activating)
Recorded silently in the background (no UI or drills yet) to verify they spot real issues without false alarms:
- **Off by one step:** Right up/down contour, shifted by 1 scale degree (lost tonal anchor).
- **Missing leaps:** Stepwise moves clean, wider skips repeatedly wrong.
- **Chord inversions:** Root-position chords clean, inversions repeatedly wrong.
- **New-key wobble:** Strong in C, accuracy drops immediately after rotating to a new key.

### Smarter Step-Backs (`<55%`)
- Stage 2 always tries a matching repair drill first.
- If overall accuracy still falls below `55%` over 10–12 regular questions, the automatic step-back jumps directly to the Stage 1 step that teaches the missed notes (for instance, missing `4` and `6` steps back to *Single notes: add 4 and 6*), keeping the *Return* button and gradual climb back up.
