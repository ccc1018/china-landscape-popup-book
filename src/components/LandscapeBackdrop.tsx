import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, sec, TIMELINE } from "../theme";

interface LandscapeBackdropProps {
  /** 0 = folded down, 1 = fully upright */
  openProgress: number;
}

export const LandscapeBackdrop: React.FC<LandscapeBackdropProps> = ({
  openProgress,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tSec = frame / fps;

  // Back wall rises as book opens
  const wallRotateX = interpolate(openProgress, [0, 1], [-90, 0]);
  const wallOpacity = interpolate(openProgress, [0.15, 0.42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Layered parallax / pop-up reveals inside the back page
  const moonPop = spring({
    frame: frame - (TIMELINE.backdropRevealStart + sec(0.5)),
    fps,
    config: { damping: 18, stiffness: 100 },
  });

  const peaksPop = spring({
    frame: frame - (TIMELINE.backdropRevealStart + sec(0.25)),
    fps,
    config: { damping: 18, stiffness: 95 },
  });

  const pavilionPop = spring({
    frame: frame - (TIMELINE.backdropRevealStart + sec(0.8)),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  // Gentle silky 60fps living motion: drifting clouds, swaying lantern beam, shimmering moon reflection
  const cloudDrift1 = Math.sin(tSec * 0.55) * 18;
  const cloudDrift2 = Math.cos(tSec * 0.42 + 1.2) * 22;
  const beamAngle = Math.sin(tSec * 0.95) * 7 - 4;
  const beamOpacity = interpolate(
    frame,
    [TIMELINE.backdropRevealStart + sec(1.0), TIMELINE.backdropRevealStart + sec(1.9)],
    [0, 0.55],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Midground turquoise paper-cut waves popping up along the crease
  const wavePop = spring({
    frame: frame - TIMELINE.wavesPopStart,
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const waveShift = Math.sin(tSec * 1.35) * 6;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 152,
        width: 760,
        height: 365,
        marginLeft: -380,
        transformOrigin: "50% 100%",
        transform: `perspective(1400px) rotateX(${wallRotateX}deg)`,
        opacity: wallOpacity,
        zIndex: 10,
      }}
    >
      {/* Outer dark teal hardcover backing frame */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          backgroundColor: COLORS.coverTealDark,
          padding: 10,
          boxSizing: "border-box",
          borderRadius: "6px 6px 2px 2px",
          boxShadow:
            "0 -10px 30px rgba(0,0,0,0.45), 24px 18px 42px rgba(0,0,0,0.58)",
        }}
      >
        {/* Inner illustrated paper-cut backdrop SVG */}
        <svg
          width="740"
          height="345"
          viewBox="0 0 740 345"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            borderRadius: 2,
            overflow: "hidden",
          }}
        >
          <defs>
            {/* Rich celadon-indigo to warm golden dawn sky (echoing reference's teal-to-amber sky) */}
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0a353b" />
              <stop offset="45%" stopColor="#175a5b" />
              <stop offset="78%" stopColor="#5c8e7c" />
              <stop offset="100%" stopColor="#dfb078" />
            </linearGradient>

            {/* Dark mineral teal river */}
            <linearGradient id="riverGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0e3b46" />
              <stop offset="100%" stopColor="#08242c" />
            </linearGradient>

            {/* Warm lantern beam from the right cliff pavilion */}
            <linearGradient id="lanternBeam" x1="0" y1="0.5" x2="1" y2="0.5">
              <stop offset="0%" stopColor="#ffe599" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#ffe599" stopOpacity="0" />
            </linearGradient>

            {/* Paper cutout drop shadow filter */}
            <filter id="paperShadow" x="-15%" y="-15%" width="130%" height="130%">
              <feDropShadow
                dx="0"
                dy="4"
                stdDeviation="3"
                floodColor="#000000"
                floodOpacity="0.38"
              />
            </filter>
          </defs>

          {/* Sky background */}
          <rect x="0" y="0" width="740" height="245" fill="url(#skyGrad)" />

          {/* Subtle stars in upper sky */}
          {[
            [62, 34, 1.5],
            [118, 52, 1.2],
            [176, 26, 1.8],
            [292, 42, 1.4],
            [355, 22, 1.6],
            [422, 48, 1.3],
            [486, 28, 1.7],
            [548, 56, 1.2],
            [682, 36, 1.5],
            [708, 68, 1.1],
            [86, 82, 1.1],
            [445, 76, 1.2],
          ].map(([cx, cy, r], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r={r}
              fill="#f8eed4"
              opacity={0.35 + 0.35 * Math.sin(tSec * 2.1 + i)}
            />
          ))}

          {/* Glowing paper-cut full moon */}
          <g
            transform={`translate(225, ${interpolate(moonPop, [0, 1], [150, 96])}) scale(${interpolate(
              moonPop,
              [0, 1],
              [0.65, 1]
            )})`}
            filter="url(#paperShadow)"
          >
            <circle cx="0" cy="0" r="54" fill="#f3e6c8" />
            {/* Subtle paper-cut moon craters / texture */}
            <circle cx="-16" cy="-12" r="10" fill="#e6d6b3" opacity="0.7" />
            <circle cx="18" cy="14" r="7" fill="#e6d6b3" opacity="0.65" />
            <circle cx="8" cy="-22" r="5" fill="#e6d6b3" opacity="0.55" />
          </g>

          {/* Drifting paper-cut auspicious clouds */}
          <g
            transform={`translate(${cloudDrift1}, 0)`}
            opacity={0.85 * peaksPop}
            filter="url(#paperShadow)"
          >
            <path
              d="M 55 112 Q 72 98 92 108 Q 108 92 132 106 Q 150 100 162 115 L 48 115 Z"
              fill="#ece2c8"
              opacity="0.72"
            />
          </g>
          <g
            transform={`translate(${cloudDrift2}, 0)`}
            opacity={0.78 * peaksPop}
            filter="url(#paperShadow)"
          >
            <path
              d="M 380 86 Q 400 72 424 82 Q 444 68 468 82 Q 486 78 498 92 L 372 92 Z"
              fill="#ece2c8"
              opacity="0.65"
            />
          </g>

          {/* Far misty Guilin karst peaks (Layer 1) */}
          <g
            transform={`translate(0, ${interpolate(peaksPop, [0, 1], [50, 0])})`}
            filter="url(#paperShadow)"
          >
            <path
              d="M -10 245 L 35 162 Q 52 138 68 164 L 118 205 L 165 148 Q 186 122 206 150 L 260 198 L 312 132 Q 332 108 352 136 L 410 192 L 458 145 Q 478 122 496 150 L 555 202 L 610 165 L 750 245 Z"
              fill="#3d6e68"
            />
          </g>

          {/* Midground deeper green karst peaks (Layer 2) */}
          <g
            transform={`translate(0, ${interpolate(peaksPop, [0, 1], [65, 0])})`}
            filter="url(#paperShadow)"
          >
            <path
              d="M -10 250 L 72 178 Q 92 156 112 182 L 158 218 L 222 176 Q 242 158 262 182 L 325 224 L 385 166 Q 406 144 426 170 L 490 220 L 560 184 L 620 250 Z"
              fill="#224f50"
            />
          </g>

          {/* Left lakeside Jiangnan white-wall black-tile village silhouettes (echoing reference's colorful houses!) */}
          <g
            transform={`translate(0, ${interpolate(peaksPop, [0, 1], [35, 0])})`}
            filter="url(#paperShadow)"
          >
            {[
              { x: 26, w: 30, h: 36, roof: "#c83e31" },
              { x: 60, w: 26, h: 30, roof: "#2a7f62" },
              { x: 90, w: 34, h: 42, roof: "#d99b38" },
              { x: 128, w: 28, h: 32, roof: "#2d5f9a" },
              { x: 160, w: 30, h: 35, roof: "#7e4a86" },
            ].map((h, idx) => (
              <g key={idx}>
                <rect
                  x={h.x}
                  y={238 - h.h}
                  width={h.w}
                  height={h.h}
                  fill="#f0e6cf"
                />
                {/* Swept Chinese gable roof */}
                <path
                  d={`M ${h.x - 5} ${238 - h.h + 2} Q ${h.x + h.w / 2} ${
                    238 - h.h - 14
                  } ${h.x + h.w + 5} ${238 - h.h + 2} Z`}
                  fill={h.roof}
                />
                {/* Tiny warm glowing windows */}
                <rect
                  x={h.x + 7}
                  y={238 - h.h + 10}
                  width="5"
                  height="7"
                  fill="#e5a94c"
                />
                <rect
                  x={h.x + h.w - 12}
                  y={238 - h.h + 10}
                  width="5"
                  height="7"
                  fill="#e5a94c"
                />
              </g>
            ))}
          </g>

          {/* Dark emerald river foreground */}
          <rect x="0" y="236" width="740" height="110" fill="url(#riverGrad)" />

          {/* Moon reflection ripples on water (directly echoing reference!) */}
          {Array.from({ length: 10 }, (_, i) => {
            const ry = 244 + i * 9;
            const rw = 42 - i * 2.6 + Math.sin(tSec * 2.4 + i * 1.1) * 4;
            return (
              <rect
                key={i}
                x={225 - rw / 2}
                y={ry}
                width={Math.max(8, rw)}
                height={2.6}
                rx={1.3}
                fill="#ebdcb8"
                opacity={0.62 - i * 0.045}
              />
            );
          })}

          {/* Right dark rocky cliff + traditional Chinese cliffside pavilion ("望江亭") */}
          <g
            transform={`translate(0, ${interpolate(pavilionPop, [0, 1], [40, 0])})`}
            filter="url(#paperShadow)"
          >
            {/* Dark cliff silhouette */}
            <path
              d="M 520 345 L 520 220 Q 545 194 590 192 L 740 188 L 740 345 Z"
              fill="#231a12"
            />
            {/* Mossy green cliff cap */}
            <path
              d="M 522 218 Q 550 192 595 190 L 740 186 L 740 198 L 585 201 Q 548 205 522 224 Z"
              fill="#4d6e35"
            />

            {/* Sweeping warm golden lantern light beam (echoing lighthouse beam in reference) */}
            <g
              transform={`translate(626, 128) rotate(${beamAngle})`}
              opacity={beamOpacity}
            >
              <polygon
                points="0,-10 175,-42 175,38 0,10"
                fill="url(#lanternBeam)"
              />
            </g>

            {/* Traditional 2-tier Chinese Pavilion */}
            {/* Base platform */}
            <rect x="594" y="180" width="64" height="12" fill="#d9ccb0" />
            {/* Pillars */}
            <rect x="604" y="146" width="5" height="34" fill="#c83e31" />
            <rect x="643" y="146" width="5" height="34" fill="#c83e31" />
            {/* Glowing warm interior lantern */}
            <circle cx="626" cy="158" r="10" fill="#ffdf80" opacity="0.92" />
            <circle cx="626" cy="158" r="18" fill="#ffdf80" opacity="0.28" />
            {/* Lower curved eaves */}
            <path
              d="M 584 149 Q 626 126 668 149 L 656 152 Q 626 138 596 152 Z"
              fill="#c83e31"
            />
            {/* Upper tier wall */}
            <rect x="610" y="118" width="32" height="22" fill="#f0e4c8" />
            <rect x="618" y="122" width="16" height="14" fill="#ffda75" />
            {/* Upper sweeping pagoda roof */}
            <path
              d="M 594 122 Q 626 94 658 122 L 648 124 Q 626 108 604 124 Z"
              fill="#b83428"
            />
            {/* Gold finial spire */}
            <polygon points="626,84 622,102 630,102" fill="#e5be5c" />
          </g>

          {/* Foreground paper-cut turquoise waves along the hinge crease */}
          <g
            transform={`translate(${waveShift}, ${interpolate(
              wavePop,
              [0, 1],
              [60, 0]
            )})`}
            filter="url(#paperShadow)"
          >
            <path
              d="M -20 345 L -20 310 Q 15 292 45 310 Q 75 292 105 310 Q 135 292 165 310 Q 195 292 225 310 Q 255 292 285 310 Q 315 292 345 310 Q 375 292 405 310 Q 435 292 465 310 Q 495 292 525 310 Q 555 292 585 310 Q 615 292 645 310 Q 675 292 705 310 Q 735 292 765 310 L 765 345 Z"
              fill="#278277"
              stroke="#dfeee7"
              strokeWidth="2.5"
            />
            <path
              d="M -20 345 L -20 326 Q 22 310 58 326 Q 94 310 130 326 Q 166 310 202 326 Q 238 310 274 326 Q 310 310 346 326 Q 382 310 418 326 Q 454 310 490 326 Q 526 310 562 326 Q 598 310 634 326 Q 670 310 706 326 Q 742 310 778 326 L 778 345 Z"
              fill="#19615b"
              stroke="#c4e3da"
              strokeWidth="2"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
