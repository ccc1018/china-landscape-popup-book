import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SERIF, TIMELINE } from "../theme";

export const SealStamp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < TIMELINE.sealStampFrame) {
    return null;
  }

  const stamp = spring({
    frame: frame - TIMELINE.sealStampFrame,
    fps,
    config: { damping: 10, stiffness: 200 },
  });

  const scale = interpolate(stamp, [0, 1], [1.9, 1]);
  const opacity = interpolate(stamp, [0, 0.25], [0, 0.94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 74,
        top: 66,
        width: 82,
        height: 82,
        border: `4px solid ${COLORS.tabRed}`,
        borderRadius: 6,
        backgroundColor: "rgba(204, 60, 46, 0.14)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "1fr 1fr",
        placeItems: "center",
        padding: 4,
        boxSizing: "border-box",
        transform: `scale(${scale}) rotate(-6deg)`,
        opacity,
        boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
        zIndex: 55,
      }}
    >
      {["大", "美", "中", "国"].map((char) => (
        <span
          key={char}
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 28,
            fontWeight: 900,
            color: COLORS.tabRed,
            lineHeight: 1,
          }}
        >
          {char}
        </span>
      ))}
    </div>
  );
};
