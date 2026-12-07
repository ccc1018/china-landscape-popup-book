# 山河立体志 · 大美中国 (China Landscape Pop-Up Book)

A **1080×1080** (27 seconds, 60 fps) Chinese landscape promotional short video built with [Remotion](https://www.remotion.dev/), inspired by tactile 3D paper-craft pop-up book animations, featuring silky-smooth 60 fps camera choreography and sequential close-up shots highlighting each scenic landmark.

## Visual Highlights

- **Warm Spotlight Wooden Desk**: Dark walnut wood-grain stage with theatrical overhead lighting, floating dust motes, and vignette framing.
- **Hardcover Cloth Book & 3D Hinge**: Deep teal cover with double gold-foil borders, embossed title (`大美中国 · 山河志`), 5 colored bookmark tabs, and flanking paper cards (`山川` / `风雅`).
- **Layered Paper-Cut Backdrop**: Celadon-to-dawn sky, glowing paper-cut moon with river reflections, misty Guilin karst peaks, Jiangnan lakeside village, sweeping lantern beam from a cliffside pavilion (`望江亭`), and layered turquoise waves.
- **Four-Season Accordion Folding Screen (`四折屏风`)**: Zigzag 3D fold-out panels showcasing **春·桂林**, **夏·西湖**, **秋·长城**, and **冬·雪域** with dark-blue top style tags (`青绿` / `烟雨` / `金秋` / `日照`).
- **Foreground 3D Die-Cut Paper Standees**: Bamboo raft & lantern fisherman, multi-tiered Chinese pagoda, vermilion Jiangnan arch bridge, gliding red-crowned paper crane, and a traveler with an oil-paper umbrella — each popping up with spring physics and grounded shadows.
- **5 Sequential Close-Up Showcase Shots**: After the book opens, a smooth eased 2.5D camera pushes in and pans across all five scenic highlights (**桂林山水**, **万里长城**, **西湖断桥**, **江南水乡**, **雪域圣山**), popping up each die-cut standee with a warm spotlight halo, highlighted front label card, and floating advantage callout card (`CloseupCallout.tsx`).
- **Hand-Cut Paper Subtitles & Seal Stamp**: Irregular cream paper subtitle strips at the bottom and a vermilion `大美中国` seal stamp in the finale.

## Quick Start

```bash
# Install dependencies
npm install

# Launch Remotion Studio for interactive preview
npm run dev

# Typecheck
npm run typecheck

# Render a preview still frame
npm run still

# Render the full 1080x1080 MP4 video (24s @ 30fps)
npm run render
```

The rendered video is output to `out/china-landscape-popup.mp4`.

## Project Structure

- `src/index.ts` — Remotion entry point
- `src/Root.tsx` — Composition registration (`ChinaLandscapePopup`, 1080×1080, 720 frames @ 30fps)
- `src/theme.ts` — Palette, typography, tab definitions, subtitle cues, and timeline markers
- `src/ChinaLandscapePopup.tsx` — Main 3D pop-up book choreography and camera motion
- `src/components/WoodTableBackdrop.tsx` — Wooden tabletop and warm spotlight atmosphere
- `src/components/BookCover.tsx` — Closed cloth cover, gold foil frame, bookmark tabs, and flanking cards
- `src/components/LandscapeBackdrop.tsx` — Upright illustrated paper-cut Chinese landscape backdrop
- `src/components/FoldingScreen.tsx` — 4-panel zigzag accordion folding screen (Four Seasons)
- `src/components/PopupStandees.tsx` — 5 foreground 3D die-cut paper standees
- `src/components/LabelCards.tsx` — 5 angled front-edge paper label cards
- `src/components/SubtitleStrip.tsx` — Hand-cut paper subtitle strip
- `src/components/SealStamp.tsx` — Traditional vermilion seal stamp
