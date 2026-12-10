# Mon tempo

A metronome that runs in the browser, on a phone or a computer: time
signature (1 to 12 beats), tempo (30 to 250 BPM), accented first beat, tap
tempo, four synthesised sounds (bip, wood block, cowbell, hi-hat) and a
K2000-style scanner light. No install, no account, no store.

**[Open the app](https://nicokosi.github.io/mon-tempo/)**

<img src="docs/apercu.gif" width="280" alt="Preview: the scanner sweeps on every beat, red and amber on the first beat of the bar, the signature changes from 4 to 3 beats, then the tempo rises from 100 to 110 and the sound switches from bip to cowbell">

Settings live in the URL (`?bpm=96&beats=3&sound=bois`), so a bookmark or a home
screen shortcut can hold the settings for one song. Opened without settings in
the URL, the app comes back to the last ones used.

On a computer, the space bar starts and stops the metronome, and the arrow keys
change the tempo (by 5 with Shift). Page Up and Page Down also start and stop
it, so a Bluetooth page-turner pedal keeps both hands on the instrument.

## Add it to the iPhone home screen (optional)

Open the link in Safari, then Share → Add to Home Screen.

## Run locally

    python3 -m http.server 8000   # then http://localhost:8000
    node timing.test.mjs          # logic tests

## Publish on GitHub Pages

Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`.
