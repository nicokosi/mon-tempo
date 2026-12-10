---
name: Mon tempo
description: A browser metronome built like a stage effects pedal
colors:
  scanner-red: "#ff2a1a"
  accent-amber: "#ffb020"
  pedal-black: "#0b0b0d"
  display-black: "#000000"
  control-grey: "#1c1c21"
  unlit-grey: "#5e5e68"
  label-white: "#f2f2f2"
  muted-grey: "#8a8a92"
typography:
  display:
    fontFamily: "-apple-system, system-ui, sans-serif"
    fontSize: "96px"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "tnum"
  title:
    fontFamily: "-apple-system, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "-apple-system, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  segment: "3px"
  display: "8px"
  control: "14px"
spacing:
  xs: "6px"
  sm: "12px"
  md: "16px"
  lg: "24px"
components:
  button-start:
    backgroundColor: "{colors.scanner-red}"
    textColor: "{colors.label-white}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    height: "96px"
  button-stop:
    backgroundColor: "{colors.control-grey}"
    textColor: "{colors.label-white}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    height: "96px"
  button-control:
    backgroundColor: "{colors.control-grey}"
    textColor: "{colors.label-white}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    height: "56px"
  button-step:
    backgroundColor: "{colors.control-grey}"
    textColor: "{colors.label-white}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    height: "56px"
    width: "64px"
  select:
    backgroundColor: "{colors.control-grey}"
    textColor: "{colors.label-white}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "56px"
  scanner:
    backgroundColor: "{colors.display-black}"
    rounded: "{rounded.display}"
    padding: "8px"
    height: "clamp(48px, 18vh, 180px)"
---

# Design System: Mon tempo

## Overview

**Creative North Star: "The Effects Pedal"**

Mon tempo looks like a piece of stage gear: a black box with a display, one
LED strip and a few big controls, built to be read at a glance and pressed
without looking while the hands are busy with an instrument. It is a single
column, at most 480px wide, that fills the phone screen from the scanner at
the top to the Start button at the bottom.

The palette is almost entirely black and grey. Colour is reserved for
things that carry time: the red scanner sweeping on each beat, the red
beat dot, the amber first beat. Everything else is flat, matte and quiet.
The type is the system font, used at three sizes, with one oversized
tabular number for the tempo, like the readout on a pedal.

**Key Characteristics:**
- Dark, flat surfaces; light comes only from the scanner and the beat dots.
- Big thumb-sized controls (56px minimum, 96px for Start/Stop).
- One oversized numeral (96px) as the display.
- No decoration, no animation besides the beat itself.

## Colors

Near-black with two signal lights: red for the beat, amber for the first beat.

### Primary
- **Scanner Red** (`scanner-red`): the scanner segments and their glow, the current beat dot, the Start button, the range slider. It is the colour of time passing.

### Secondary
- **Accent Amber** (`accent-amber`): marks the first beat of the bar (its dot is ringed in amber and lights amber, and the scanner lights amber on that beat) and draws the focus ring. It never fills a control.

### Neutral
- **Pedal Black** (`pedal-black`): the page background, the theme colour and the home screen splash.
- **Display Black** (`display-black`): pure black behind the scanner, a recessed display window set into the pedal.
- **Control Grey** (`control-grey`): every button and select at rest, the Stop state.
- **Unlit Grey** (`unlit-grey`): unlit beat dots. It is 3:1 against Pedal Black, the minimum for a graphic that must be read, so the bar can be counted from the music stand.
- **Label White** (`label-white`): all text and symbols.
- **Muted Grey** (`muted-grey`): the "pulsations par minute" unit under the tempo, status messages, and the tempo number itself while the metronome runs, so only what beats stays at full light.

### Named Rules
**The Light Means Time Rule.** Red and amber appear only on elements that show or start the beat. A new feature that is not about the beat stays in black, grey and white.

**The Amber Is the One Rule.** Amber means "beat one" (and keyboard focus). Never use it for a second meaning.

## Typography

**Display Font:** system UI (`-apple-system, system-ui, sans-serif`)
**Body Font:** the same system stack

**Character:** One native family at three sizes, no web font to download, so the app opens instantly and offline. Hierarchy comes from size and weight, not from typefaces.

### Hierarchy
- **Display** (700, 96px, line-height 1, tabular figures): the tempo number only. Tabular figures keep it from jumping as the value changes. On screens under 700px tall it shrinks with the height (`clamp(56px, 14vh, 96px)`) so Start/Stop stays on screen.
- **Title** (700 for Start/Stop, 400 for − and +; 28px): the main button label and the step buttons' symbols.
- **Body** (400, 18px, line-height 1.3): every other label, select and button.

### Named Rules
**The One Readout Rule.** Only the tempo uses the display size. Nothing else competes with it.

## Layout

A single vertical column, `max-width: 480px`, centred, with 16px side padding and at least 24px top and bottom (more where the safe area insets need it, for the iPhone notch and home bar). The column holds three groups, spread with `justify-content: space-between` and a 24px minimum gap, so the free space falls between groups, never inside one:

1. **Beat:** scanner and beat dots, 12px apart.
2. **Tempo:** the readout (24px above the controls), the tempo row (64px, slider, 64px) and Tap tempo at full width.
3. **Bar and start:** beats and sound selects side by side, then Start/Stop, always last and in reach of the thumb.

Inside a group, controls are 12px apart. On narrow screens the two selects stack (each needs 150px), and the beat dots wrap or shrink so a full bar always fits (see Beat Dots).

Spacing steps are 6px (inside the scanner), 12px (inside a group), 16px (page sides) and 24px (minimum between groups).

**Short screens (under 700px tall, such as an iPhone SE):** what is read shrinks, touch targets do not. Groups are 16px apart with 8px inside, the page padding is 16px, the scanner is `clamp(32px, 7vh, 80px)`, the beat dots stay on one line and shrink, the readout loses its margin, and Start/Stop is 72px tall. Controls stay at 56px.

**Phone in landscape (under 500px tall):** two columns up to 900px wide. The beat group spans the full width at the top (scanner `clamp(40px, 14vh, 80px)`), the tempo group sits bottom left and the bar and start group bottom right, under the thumb. Side padding follows the notch (`safe-area-inset-left/right`).

**Selects:** the beats select takes its natural width and the sound select the rest; under 360px wide they stack.

Start/Stop never needs scrolling to reach, at any supported size (checked at 320x568, 375x667, 390x844, 667x375, 844x390, 1280x800).

## Elevation & Depth

Flat. There are no shadows on surfaces; depth comes from tone: Display Black is set into Pedal Black, Control Grey sits above it. The only shadow in the system is the scanner's glow (`box-shadow: 0 0 12px` in Scanner Red), and it is light, not elevation.

### Named Rules
**The Only Glow Rule.** Only lit scanner segments glow. No glow, gradient or drop shadow on buttons, text or panels.

## Shapes

Softly rounded rectangles at three radii: controls 14px, the scanner window 8px, scanner segments 3px. Beat dots are the only circles (16px). No borders: shapes are told apart by fill.

## Components

### Buttons
Big, matte, for the thumb: flat fills, no border, no effect; you can press them without looking.
- **Shape:** gently rounded (14px).
- **Start:** full width, 96px tall (72px on short screens), Scanner Red fill, Label White bold 28px label "Démarrer".
- **Stop (running):** same size, switches to Control Grey with Label White text "Arrêter". The label alone carries the state (no `aria-pressed`, which made screen readers announce two contradictory states).
- **Control ("Taper le tempo"):** Control Grey, at least 56px tall, body text. Two taps set the tempo when stopped; while playing it takes four, so a stray brush cannot change the tempo mid-practice.
- **Step (− / +):** 64px wide, 56px tall, 28px symbol, with "Ralentir" / "Accélérer" accessible labels. Holding one keeps stepping: by 1 (first repeat after 400ms, then every 80ms), then after 10 steps by 5 every 250ms, landing on multiples of 5 so a round tempo is easy to stop on.
- **Pressed:** brightens (`filter: brightness(1.4)`) while held; there is no hover style, since the main target is touch.
- **Focus:** 3px Accent Amber outline, 2px offset, on keyboard focus only.

### Inputs / Fields
- **Selects (beats, sound):** same as a control button: Control Grey, 14px radius, 56px tall, 12px side padding, centred text, no border. Options read "4 temps", "Son : bip".
- **Range slider (tempo):** native slider, full width of its column, tinted with `accent-color` Scanner Red. Its box is 56px tall so the thin track is easy to grab. It is disabled (35% opacity) while the metronome runs, so a stray thumb cannot change the tempo mid-practice; − / + and Taper le tempo stay live for deliberate changes.

### Scanner (signature component)
A recessed pure black window (8px radius, 8px padding) whose height follows the screen (`clamp(48px, 18vh, 180px)`, about 150px on an iPhone) so it reads from the music stand, holding nine Scanner Red segments (3px radius, 6px apart). One segment is fully lit at a time and the others fade (each frame keeps 80% of the previous level), so the light leaves a trail as it sweeps one way per beat, reaching an end exactly on each click. Unlit segments stay at 10% opacity, so the strip is always visible. On the first beat of the bar the whole strip turns Accent Amber, so the downbeat reads from the corner of the eye without looking at the dots. With reduced motion, the light jumps from end to end instead of sweeping.

### Status Line
When the metronome stops on its own (the page went to the background), "Arrêté (app en arrière-plan)" replaces "pulsations par minute" under the tempo, in the same Muted Grey, until the next start. It takes the unit's place so it adds no height and Start/Stop stays on screen; screen readers announce it (`role="status"`).

### Beat Dots
One circle per beat, sized with the screen (`clamp(20px, min(6.5vh, (100vw - 32px) / 8), 56px)`, about 45px on an iPhone), centred under the scanner. Dots come in groups so a long bar can be counted at a glance: up to 6 beats form one group, 9 and 12 form groups of 3 (9/8, 12/8), and other bars over 6 split in two halves. Dots in a group are 6 to 12px apart, groups 14 to 24px apart, and a group wraps to the next line as a whole, so 12 beats read as two lines of 3+3. On short screens the dots stay on one line and shrink instead. Unlit dots are Unlit Grey; the current beat lights Scanner Red. The first dot is always ringed in Accent Amber (2px outline, 2px offset) and lights amber.

## Do's and Don'ts

### Do:
- **Do** keep every touch target at least 56px tall, and Start/Stop at 96px (72px on short screens), always on screen without scrolling.
- **Do** keep the beat display (scanner and dots) the most visible thing on screen while running: the tempo number dims to Muted Grey.
- **Do** keep colour for the beat: Scanner Red for each beat and for Start, Accent Amber for beat one and focus.
- **Do** use the system font stack and tabular figures for numbers.
- **Do** keep the single column under 480px with Start/Stop at the bottom.
- **Do** honour `prefers-reduced-motion` for any movement.

### Don't:
- **Don't** add shadows, gradients or glows outside the scanner segments.
- **Don't** load web fonts, images or other files the app needs to work: it must run offline.
- **Don't** add borders to controls; tell them apart by fill.
- **Don't** give the tempo number company at its size.
