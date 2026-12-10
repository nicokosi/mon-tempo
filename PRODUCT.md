# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The author, practising as a musician: the phone or computer sits next to
the instrument and keeps time during practice. No other audience is
confirmed.

## Product Purpose

A metronome that opens instantly in a browser and keeps steady time:
time signature, tempo, accented first beat, tap tempo, a choice of click
sound and a visual beat. Success is starting a click within seconds of
picking up the instrument, and trusting its timing.

## Positioning

Zero install: a single web page, with no store, no account and no ads.
Opening the link is the whole setup.

## Operating Context

- Used during solo practice, hands often busy with the instrument.
- Opened from a link or added to the iPhone home screen from Safari
  (standalone display, dark status bar).
- On a computer, the space bar starts and stops it.
- Settings are carried in the URL (`?bpm=96&beats=3&sound=bois`), so a
  bookmark or home screen shortcut can hold one song's settings.

## Capabilities and Constraints

- Tempo 30 to 250 BPM, 1 to 12 beats per bar, accented first beat, tap
  tempo, four synthesised sounds (bip, bois, cloche, charleston), a
  scanner light that sweeps on every beat, beat dots, screen wake lock.
- Must work offline: sounds are synthesised with Web Audio, never loaded
  from files.
- Static HTML, CSS and ES modules served as is from GitHub Pages; no
  build step. Timing logic is tested with `node timing.test.mjs`.
- App copy is in French; the README is in English.

## Brand Commitments

- Name: "Mon tempo" (home screen title "Tempo").
- The red K2000-style scanner light is a deliberate feature the author
  asked for.

## Evidence on Hand

- `docs/apercu.gif`: animated preview of the app, used in the README.
- No testimonials, user counts or reviews exist; do not invent any.

## Product Principles

1. Nothing between opening and playing: no install, sign-up or loading.
2. Timing accuracy comes before any visual or feature addition.
3. Everything works offline, from the first visit.
4. A setting worth keeping fits in the URL.
