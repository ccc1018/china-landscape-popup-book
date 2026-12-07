import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLOSEUP_SHOTS, COLORS, FONT_SERIF, sec } from "../theme";

export const CloseupCallout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = CLOSEUP_SHOTS.find(
    (shot) => frame >= shot.start + sec(0.2) && frame <= shot.end - sec(0.15)
  );
  if (!active) {
    return null;
  }

  const enter = spring({
    frame: frame - (active.start + sec(0.25)),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const exit = interpolate(
    frame,
    [active.end - sec(0.45), active.end - sec(0.15)],
    [1, 0],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(enter, exit);
  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: active.badgeLeft,
        top: active.badgeTop,
        zIndex: 58,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      {/* Tactile paper card with colored accent bar */}
      <div
        style={{
          backgroundColor: COLORS.paperCream,
          borderLeft: `7px solid ${active.color}`,
          borderRadius: 4,
          padding: "14px 24px 16px 20px",
          boxShadow:
            "0 14px 32px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.6)",
          minWidth: 370,
          maxWidth: 475,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 6,
          }}
        >
          <span
            style={{
              backgroundColor: active.color,
              color: "#fbf7ec",
              fontFamily: FONT_SERIF,
              fontSize: 15,
              fontWeight: 700,
              padding: "2px 10px",
              borderRadius: 2,
              letterSpacing: "0.1em",
            }}
          >
            {active.tag}
          </span>
          <span
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 28,
              fontWeight: 800,
              color: COLORS.paperInk,
              letterSpacing: "0.08em",
            }}
          >
            {active.title}
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 21,
            fontWeight: 600,
            color: "#4a3d2d",
            letterSpacing: "0.05em",
            borderTop: "1px dashed #c8ba9d",
            paddingTop: 7,
          }}
        >
          {active.advantage}
        </div>
      </div>
    </div>
  );
};
