import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, TOTAL_FRAMES } from "../theme";

export const WoodTableBackdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tSec = frame / fps;

  // Gentle breathing spotlight intensity
  const glowPulse = interpolate(
    Math.sin(tSec * 1.15),
    [-1, 1],
    [0.94, 1.05]
  );

  // Subtle golden dust motes floating smoothly at 60fps
  const motes = Array.from({ length: 18 }, (_, i) => {
    const seed = i * 73.13;
    const baseX = ((seed * 19) % 86) + 7;
    const baseY = ((seed * 31) % 76) + 8;
    const speedY = 2.2 + (i % 4) * 1.0;
    const driftX = Math.sin(tSec * 0.75 + seed) * 14;
    const y = (baseY - (tSec * speedY) % 80 + 80) % 80 + 5;
    const size = 2.5 + (i % 3) * 1.4;
    const opacity =
      interpolate(Math.sin(tSec * 1.8 + seed), [-1, 1], [0.1, 0.45]) *
      interpolate(frame, [0, fps, TOTAL_FRAMES - fps, TOTAL_FRAMES], [0, 1, 1, 0.4], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    return { id: i, x: baseX, y, driftX, size, opacity };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.woodDark,
        overflow: "hidden",
      }}
    >
      {/* Warm wooden tabletop gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 78% 66% at 50% 48%, ${COLORS.woodLight} 0%, ${COLORS.woodMid} 48%, ${COLORS.woodDark} 100%)`,
          transform: `scale(${glowPulse})`,
        }}
      />

      {/* Horizontal subtle wood grain lines */}
      <svg
        width="1080"
        height="1080"
        viewBox="0 0 1080 1080"
        style={{ position: "absolute", inset: 0, opacity: 0.14 }}
      >
        {Array.from({ length: 42 }, (_, i) => {
          const y = i * 27 + ((i * 13) % 9);
          const curve = ((i % 5) - 2) * 8;
          return (
            <path
              key={i}
              d={`M 0 ${y} Q 540 ${y + curve} 1080 ${y}`}
              stroke={i % 2 === 0 ? "#120a04" : "#8c6135"}
              strokeWidth={i % 3 === 0 ? 2.2 : 1.1}
              fill="none"
            />
          );
        })}
      </svg>

      {/* Top theatrical warm beam */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 24%, rgba(255, 224, 158, 0.16) 0%, rgba(255, 200, 110, 0.04) 44%, transparent 72%)",
        }}
      />

      {/* Subtle floating dust motes */}
      {motes.map((m) => (
        <div
          key={m.id}
          style={{
            position: "absolute",
            left: `${m.x}%`,
            top: `${m.y}%`,
            width: m.size,
            height: m.size,
            borderRadius: "50%",
            backgroundColor: "#ffe8b5",
            boxShadow: "0 0 8px rgba(255, 225, 160, 0.7)",
            transform: `translateX(${m.driftX}px)`,
            opacity: m.opacity,
          }}
        />
      ))}

      {/* Moody edge vignette matching reference */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 50%, transparent 48%, rgba(10, 6, 2, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
