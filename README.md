# Neumorphic Buttons Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/neumorphic-buttons-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Runnable HTML/CSS/JavaScript reconstruction of the uploaded **6.03-second** screen recording (720 × 1280, 30 fps).

## Run
1. Extract `neumorphic-buttons-animation.zip`.
2. Open `index.html` in Chrome, Edge, Firefox or Safari.
3. Click **Play** to morph the play control into an animated twelve-bar visualizer and click again to pause.
4. Click **Share** to reveal X, Facebook and copy-link options.
5. Press Escape to close the share options and pause the visualizer.

No npm install, build tool, backend or API key is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## What the video shows

Title: **Neumorphic Buttons Animation**

A dark green-black page with a large pale mint panel. Inside are two soft, raised neumorphic controls:
- **Play**: circular outlined play glyph and the word Play. It changes into a pause glyph and twelve animated vertical teal bars.
- **Share**: share-network glyph and the word Share. It expands into three round social actions: X, Facebook and link.

Below the panel is the handle `@_code_and_chill_`.
The bottom of the screen shows three code cards: `index.html`, `app.css`, and `app.js`.

## Readable original source fragments transcribed from the video

The video shows the following snippets in its code cards. Formatting and line wrapping are normalized; identifiers and visible numeric values are retained.

### `index.html`
```html
<!-- every face is laid out at all
     times, in ONE cell, pinned LEFT
     -- the pill's width is the one
     it is WEARING -->
<span class="slot" data-slot>
  <div class="relief" data-state="idle">
    <button class="relief_hit"/>
    <span class="relief_icon">
      <svg viewBox="0 0 24 24">
        <circle class="relief_ring"/>
        <path class="relief_glyph"/>
      </svg>
    </span>
    <span class="relief_deck">
      <span data-face="idle">Play</span>
      <span data-face="playing">
        <svg viewBox="0 0 91 24">
          <path data-bars/>
        </svg>
      </span>
    </span>
  </div>
</span>
```

### `app.css`
```css
/* neumorphism has NO FILL: the
   face is the pixel behind it —
   only light makes it a button */
.relief {
  background: var(--surface);
  box-shadow:
    calc(var(--u) * var(--d) * -1)
    calc(var(--u) * var(--d) * -1)
    calc(var(--u) * var(--blur))
    var(--lit),
    calc(var(--u) * var(--d))
    calc(var(--u) * var(--d))
    calc(var(--u) * var(--blur))
    var(--shade);
  /* measured: the ink tracks the
     pill edge on every frame of
     the growth — it is UNCOVERED */
  overflow: hidden;
  width: var(--w, auto);
  transition: width var(--w-ease);
}
```

### `app.js`
```js
// TWO QUADS, at p=0 they tile the
// play triangle, split down its
// diagonal; at p=1 they are the pause
// bars, so the triangle STANDS UP
const TRI = [[9.2,7.6],[12.8,9.8],
             [12.8,14.2],[9.2,16.4],
             [12.8,9.8],[16.4,12],
             [16.4,12],[12.8,14.2]];

// twelve bars, ONE path, round caps
// — a bar at rest is a zero-length
// stroke, which draws as a DOT
for (let i = 0; i < BARS; i++) {
  const h = 9.4 * levels[i];
  d += `M${x(i)} ${12 - h}v${2 * h}`;
}

// and the levels are REAL: twelve
// log bands off an analyserNode, of
// audio through a .wav sample
analyser.getByteFrequencyData(bins);
const r = t => shown[i] ? .55 : .12;
shown[i] += (t - shown[i]) * r;
```

These are the readable on-screen source fragments, not the complete original repository. The uploaded clip does not expose every source line or all supporting functions, so the rest of the app has been reconstructed.

## Included functionality
- Soft raised neumorphic controls using layered light/dark shadows (not flat button fills).
- Play control width morphs to reveal a pause state and twelve animated bars.
- Share control expands to reveal X, Facebook and copy-link actions.
- Responsive layout: code panels stack on smaller screens.
- Reduced-motion preference support.
- Escape key closes the share row and pauses the visualizer.

## Files
- `index.html` — title, demo panel, SVG icons and three source-preview cards.
- `app.css` — neumorphic surface, raised shadows, state transitions and responsive layout.
- `app.js` — play/pause visualizer animation and share interactions.
- `README.md` — source fragments and run instructions.

## Accuracy and limitations
This is a screen-based reconstruction, not the original code repository. The play bars are animated procedural levels to recreate the visible analyser-style effect. The video mentions a `.wav` sample and an `analyserNode`, but the audio asset and full audio setup are not visible in the clip, so no original audio file or exact audio analysis is claimed. X and Facebook actions display a selection message; copy-link attempts to copy the current page URL.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
