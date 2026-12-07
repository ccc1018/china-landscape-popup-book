import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CLOSEUP_SHOTS, COLORS, sec } from "../theme";

interface StandeeWrapperProps {
  shotIndex: number;
  left: number;
  top: number;
  shadowWidth: number;
  children: React.ReactNode;
  floatAmp?: number;
  swayDeg?: number;
}

const StandeeWrapper: React.FC<StandeeWrapperProps> = ({
  shotIndex,
  left,
  top,
  shadowWidth,
  children,
  floatAmp = 1.5,
  swayDeg = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tSec = frame / fps;

  const shot = CLOSEUP_SHOTS[shotIndex];
  const popFrame = shot.standeePopFrame;

  const pop = spring({
    frame: frame - popFrame,
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  if (frame < popFrame - 2) {
    return null;
  }

  // Smooth continuous 0 -> 1 -> 0 focus weight (zero snap!)
  const ramp = sec(0.4);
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

  const gentleBreath = 1 + focusWeight * (0.045 + Math.sin(tSec * 2.6) * 0.018);
  const glowOpacity = 0.72 * focusWeight;

  const rotateX = interpolate(pop, [0, 1], [88, 0]);
  const opacity = interpolate(pop, [0, 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin(tSec * 2.1 + shotIndex * 1.4) * floatAmp * pop;
  const sway = swayDeg ? Math.sin(tSec * 1.7 + shotIndex) * swayDeg * pop : 0;

  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        zIndex: focusWeight > 0.3 ? 38 : 32,
        opacity,
        pointerEvents: "none",
      }}
    >
      {/* Smooth warm spotlight halo on the page beneath the featured standee */}
      {glowOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: -14,
            width: shadowWidth + 56,
            height: 36,
            marginLeft: -(shadowWidth + 56) / 2,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse at center, rgba(255, 224, 140, 0.78) 0%, rgba(255, 210, 110, 0) 72%)",
            opacity: glowOpacity,
          }}
        />
      )}

      {/* Grounded contact shadow on the cream paper page */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -5,
          width: shadowWidth,
          height: 14,
          marginLeft: -shadowWidth / 2,
          borderRadius: "50%",
          background: "rgba(35, 22, 8, 0.36)",
          filter: "blur(4px)",
          transform: `scaleX(${pop})`,
        }}
      />

      {/* Die-cut paper standee with continuous silky 60fps life */}
      <div
        style={{
          transformOrigin: "50% 100%",
          transform: `translate3d(0, ${floatY}px, 0) scale(${gentleBreath}) rotate(${sway}deg) perspective(800px) rotateX(${rotateX}deg)`,
          filter:
            focusWeight > 0.1
              ? `drop-shadow(0 0 2.5px #fffaf0) drop-shadow(0 0 ${12 * focusWeight}px rgba(255,222,140,${0.55 * focusWeight})) drop-shadow(0 8px 10px rgba(0,0,0,0.34))`
              : "drop-shadow(0 0 2px #f5efe0) drop-shadow(0 0 2px #f5efe0) drop-shadow(0 6px 8px rgba(0,0,0,0.32))",
          willChange: "transform",
        }}
      >
        {children}
      </div>
    </div>
  );
};

export const PopupStandees: React.FC = () => {
  return (
    <>
      {/* 1. Bamboo Raft & Lantern Fisherman — 桂林山水 */}
      <StandeeWrapper shotIndex={0} left={168} top={596} shadowWidth={94} floatAmp={1.8} swayDeg={1.4}>
        <svg width="108" height="86" viewBox="0 0 108 86">
          <rect x="8" y="66" width="92" height="12" rx="6" fill="#d9a652" stroke="#f5efe0" strokeWidth="3" />
          <line x1="16" y1="72" x2="92" y2="72" stroke="#9e6d2b" strokeWidth="2.5" />
          <polygon points="56,36 44,66 68,66" fill="#233747" />
          <polygon points="56,22 36,36 76,36" fill="#d4aa5a" stroke="#8a6326" strokeWidth="1.5" />
          <line x1="64" y1="48" x2="88" y2="74" stroke="#6b4822" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="66" x2="22" y2="40" stroke="#5c3d1e" strokeWidth="2.5" />
          <circle cx="22" cy="44" r="8" fill="#cc3c2e" />
          <circle cx="22" cy="44" r="4" fill="#ffe28a" />
        </svg>
      </StandeeWrapper>

      {/* 2. Multi-Tiered Chinese Pagoda / Watchtower — 万里长城 */}
      <StandeeWrapper shotIndex={1} left={316} top={554} shadowWidth={74} floatAmp={0.8}>
        <svg width="88" height="128" viewBox="0 0 88 128">
          <rect x="20" y="110" width="48" height="12" fill="#e5d7b8" stroke="#9e8b6a" strokeWidth="1.5" />
          <rect x="26" y="88" width="36" height="22" fill="#f3ebd8" />
          <rect x="39" y="96" width="10" height="14" fill="#c83e31" />
          <path d="M 10 90 Q 44 74 78 90 L 68 92 Q 44 82 20 92 Z" fill="#c83e31" />
          <rect x="30" y="64" width="28" height="18" fill="#f3ebd8" />
          <rect x="40" y="70" width="8" height="10" fill="#2d5f9c" />
          <path d="M 16 66 Q 44 52 72 66 L 62 68 Q 44 59 26 68 Z" fill="#c83e31" />
          <rect x="34" y="42" width="20" height="16" fill="#f3ebd8" />
          <path d="M 22 44 Q 44 30 66 44 L 58 46 Q 44 37 30 46 Z" fill="#c83e31" />
          <polygon points="44,12 40,34 48,34" fill="#d9b45a" />
        </svg>
      </StandeeWrapper>

      {/* 3. Vermilion Jiangnan Arch Bridge — 西湖断桥 */}
      <StandeeWrapper shotIndex={2} left={462} top={604} shadowWidth={128} floatAmp={0.6}>
        <svg width="144" height="82" viewBox="0 0 144 82">
          <rect x="8" y="68" width="128" height="8" rx="4" fill="#2c8480" opacity="0.85" />
          <path
            d="M 10 70 Q 72 16 134 70 L 116 70 Q 72 34 28 70 Z"
            fill="#f2e8d2"
            stroke="#c7b899"
            strokeWidth="2"
          />
          <path
            d="M 16 62 Q 72 12 128 62"
            stroke="#cc3c2e"
            strokeWidth="4.5"
            fill="none"
            strokeLinecap="round"
          />
          {[32, 52, 72, 92, 112].map((x) => (
            <line
              key={x}
              x1={x}
              y1={x === 72 ? 32 : x === 52 || x === 92 ? 38 : 50}
              x2={x}
              y2={x === 72 ? 44 : x === 52 || x === 92 ? 50 : 62}
              stroke="#cc3c2e"
              strokeWidth="3"
            />
          ))}
        </svg>
      </StandeeWrapper>

      {/* 4. Gliding Red-Crowned Paper Crane — 江南水乡 */}
      <StandeeWrapper shotIndex={3} left={654} top={566} shadowWidth={64} floatAmp={5.5} swayDeg={2.2}>
        <svg width="102" height="92" viewBox="0 0 102 92">
          <line x1="50" y1="62" x2="50" y2="88" stroke="#c8bc9e" strokeWidth="2.5" />
          <path d="M 48 44 Q 68 12 94 22 Q 76 42 54 48 Z" fill="#e6dec8" />
          <path d="M 24 46 Q 48 34 68 48 Q 52 64 26 52 Z" fill="#fbf7ec" />
          <path d="M 64 46 L 84 54 L 68 58 Z" fill="#231f1b" />
          <path d="M 44 46 Q 28 10 8 24 Q 24 44 42 50 Z" fill="#fbf7ec" stroke="#dcd2b8" strokeWidth="1.5" />
          <path d="M 28 46 Q 18 32 16 24" stroke="#231f1b" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="16" cy="22" r="4" fill="#fbf7ec" />
          <circle cx="16" cy="19" r="2.2" fill="#cc3c2e" />
          <polygon points="12,22 4,24 12,25" fill="#d9a652" />
        </svg>
      </StandeeWrapper>

      {/* 5. Traveler with Oil-Paper Umbrella — 雪域圣山 */}
      <StandeeWrapper shotIndex={4} left={812} top={552} shadowWidth={58} floatAmp={1.2} swayDeg={1.5}>
        <svg width="82" height="128" viewBox="0 0 82 128">
          <path
            d="M 10 42 Q 42 10 74 42 Z"
            fill="#d99b38"
            stroke="#b5771d"
            strokeWidth="2"
          />
          <line x1="42" y1="18" x2="42" y2="74" stroke="#6b441e" strokeWidth="2.5" />
          <circle cx="42" cy="54" r="10" fill="#f3d6b6" />
          <path d="M 32 52 Q 42 40 52 52 Z" fill="#241c17" />
          <path d="M 28 66 L 56 66 L 62 104 L 22 104 Z" fill={COLORS.tabGreen} />
          <rect x="33" y="64" width="18" height="6" rx="2" fill={COLORS.tabRed} />
          <rect x="32" y="104" width="7" height="14" rx="2" fill="#2b211a" />
          <rect x="44" y="104" width="7" height="14" rx="2" fill="#2b211a" />
        </svg>
      </StandeeWrapper>
    </>
  );
};
