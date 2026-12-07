import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, FONT_SERIF, sec, SUBTITLES } from "../theme";

export const SubtitleStrip: React.FC = () => {
  const frame = useCurrentFrame();

  const activeCue = SUBTITLES.find((c) => frame >= c.start && frame <= c.end);
  if (!activeCue) {
    return null;
  }

  const fadeIn = interpolate(
    frame,
    [activeCue.start, activeCue.start + sec(0.32)],
    [0, 1],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const fadeOut = interpolate(
    frame,
    [activeCue.end - sec(0.32), activeCue.end],
    [1, 0],
    {
      easing: Easing.in(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const opacity = Math.min(fadeIn, fadeOut);
  const translateY = interpolate(fadeIn, [0, 1], [10, 0]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 34,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 60,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      {/* Hand-cut irregular paper strip matching the reference video */}
      <div
        style={{
          backgroundColor: "#f5efe0",
          padding: "14px 44px",
          clipPath:
            "polygon(2% 4%, 28% 0%, 64% 3%, 98% 0%, 100% 48%, 98% 96%, 72% 100%, 34% 97%, 1% 100%, 0% 52%)",
          boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
          filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.45))",
        }}
      >
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 34,
            fontWeight: 700,
            color: COLORS.paperInk,
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
          }}
        >
          {activeCue.text}
        </span>
      </div>
    </div>
  );
};
