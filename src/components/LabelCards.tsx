import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BOOK_TABS, CLOSEUP_SHOTS, COLORS, FONT_SERIF, sec, TabItem, TIMELINE } from "../theme";

const TabIcon: React.FC<{ icon: TabItem["icon"]; color: string }> = ({
  icon,
  color,
}) => {
  switch (icon) {
    case "mountain":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M2 19L9.5 7L14.5 14L17.5 10L22 19H2Z"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "wall":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 18V8H7V11H11V8H15V11H19V8H21V18H3Z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "bridge":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 17C5 10 19 10 21 17M3 17H21M7 13V17M17 13V17"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "water":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 10C6 7 9 13 12 10C15 7 18 13 21 10M3 16C6 13 9 19 12 16C15 13 18 19 21 16"
            stroke={color}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case "snow":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3V21M4.5 7.5L19.5 16.5M19.5 7.5L4.5 16.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

export const LabelCards: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const angles = [-8, -3.5, 0, 3.5, 8];
  const yOffsets = [10, 3, 0, 3, 10];
  const ramp = sec(0.38);

  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        top: 792,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        zIndex: 40,
        pointerEvents: "none",
      }}
    >
      {BOOK_TABS.map((tab, idx) => {
        const pop = spring({
          frame: frame - (TIMELINE.tabsPopStart + idx * sec(0.16)),
          fps,
          config: { damping: 16, stiffness: 120 },
        });
        const shot = CLOSEUP_SHOTS[idx];

        // Smooth continuous 0 -> 1 -> 0 focus weight (eliminates any stepped jump!)
        const focusWeight = interpolate(
          frame,
          [shot.start, shot.start + ramp, shot.end - ramp, shot.end],
          [0, 1, 1, 0],
          {
            easing: Easing.inOut(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }
        );

        const liftY = -10 * focusWeight;
        const cardScale = 1 + 0.07 * focusWeight;
        const rotateX = interpolate(pop, [0, 1], [85, 0]);
        const opacity = interpolate(pop, [0, 0.25], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={tab.id}
            style={{
              width: 170,
              height: 66,
              backgroundColor: COLORS.paperCream,
              borderTop: `5px solid ${tab.color}`,
              borderRadius: 3,
              boxShadow: `0 ${12 + 3 * focusWeight}px ${22 + 8 * focusWeight}px rgba(0,0,0,${0.52 + 0.1 * focusWeight}), 0 0 ${18 * focusWeight}px rgba(255,222,140,${0.48 * focusWeight})`,
              outline:
                focusWeight > 0.05
                  ? `2px solid ${tab.color}`
                  : "2px solid transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "0 10px",
              boxSizing: "border-box",
              transformOrigin: "50% 100%",
              transform: `translate3d(0, ${yOffsets[idx] + liftY}px, 0) scale(${cardScale}) perspective(700px) rotateX(${rotateX}deg) rotate(${angles[idx]}deg)`,
              opacity,
              willChange: "transform",
            }}
          >
            <TabIcon icon={tab.icon} color={tab.color} />
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 22,
                fontWeight: 700,
                color: tab.color,
                letterSpacing: "0.06em",
                whiteSpace: "nowrap",
              }}
            >
              {tab.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};
