import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT_SERIF, sec, TIMELINE } from "../theme";

interface PanelArtworkProps {
  season: "spring" | "summer" | "autumn" | "winter";
  artProgress: number;
  frame: number;
}

const PanelArtwork: React.FC<PanelArtworkProps> = ({
  season,
  artProgress,
  frame,
}) => {
  const opacity = interpolate(artProgress, [0, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(artProgress, [0, 1], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (season === "spring") {
    // 春 · 桂林山水 (Karst peaks, Li River, bamboo raft, peach blossoms)
    return (
      <svg
        width="136"
        height="112"
        viewBox="0 0 136 112"
        style={{ opacity, transform: `translateY(${slideY}px)` }}
      >
        <defs>
          <linearGradient id="spSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c5e6d8" />
            <stop offset="100%" stopColor="#f5e6c8" />
          </linearGradient>
        </defs>
        <rect width="136" height="112" fill="url(#spSky)" />
        <circle cx="104" cy="26" r="13" fill="#f7c873" />
        {/* Karst peaks */}
        <path
          d="M 0 74 L 18 32 Q 26 22 34 34 L 54 66 L 74 28 Q 84 18 92 32 L 116 62 L 136 42 L 136 74 Z"
          fill="#2d7a64"
        />
        <path
          d="M 0 78 L 28 48 Q 38 38 48 50 L 76 72 L 106 46 Q 116 38 126 52 L 136 78 Z"
          fill="#1b5449"
        />
        {/* Li River */}
        <rect x="0" y="72" width="136" height="40" fill="#2c8480" />
        {/* Bamboo raft gliding */}
        <g transform={`translate(${Math.sin(frame * 0.02) * 5}, 0)`}>
          <rect x="38" y="88" width="46" height="6" rx="3" fill="#d9a652" />
          <path d="M 48 88 Q 58 72 68 88 Z" fill="#f3ebd8" />
        </g>
        {/* Pink peach blossom dots */}
        <circle cx="16" cy="20" r="3" fill="#e87a90" />
        <circle cx="24" cy="14" r="2.5" fill="#f2a2b2" />
        <circle cx="12" cy="29" r="2.2" fill="#e87a90" />
      </svg>
    );
  }

  if (season === "summer") {
    // 夏 · 西湖荷韵 (West Lake arched bridge, lotus, willow, pagoda)
    return (
      <svg
        width="136"
        height="112"
        viewBox="0 0 136 112"
        style={{ opacity, transform: `translateY(${slideY}px)` }}
      >
        <defs>
          <linearGradient id="suSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3c8dad" />
            <stop offset="100%" stopColor="#b9e2df" />
          </linearGradient>
        </defs>
        <rect width="136" height="112" fill="url(#suSky)" />
        {/* Distant hills & Leifeng pagoda */}
        <path d="M 0 68 Q 40 42 82 58 Q 112 46 136 62 L 136 74 L 0 74 Z" fill="#4f8c7a" />
        <polygon points="104,30 98,54 110,54" fill="#8b4232" />
        {/* Lake water */}
        <rect x="0" y="68" width="136" height="44" fill="#266e85" />
        {/* Stone arch bridge */}
        <path
          d="M 10 82 Q 68 48 126 82 L 126 90 Q 68 62 10 90 Z"
          fill="#e9dfc7"
        />
        {/* Lotus leaves & pink lotus */}
        <ellipse cx="34" cy="96" rx="14" ry="5" fill="#2d8a5e" />
        <ellipse cx="96" cy="99" rx="16" ry="5" fill="#23734d" />
        <path d="M 28 94 Q 34 80 40 94 Z" fill="#f27d9b" />
        <path d="M 90 97 Q 96 84 102 97 Z" fill="#f79bb3" />
      </svg>
    );
  }

  if (season === "autumn") {
    // 秋 · 万里长城 (Golden-crimson autumn ridges, winding Great Wall & watchtower)
    return (
      <svg
        width="136"
        height="112"
        viewBox="0 0 136 112"
        style={{ opacity, transform: `translateY(${slideY}px)` }}
      >
        <defs>
          <linearGradient id="auSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d96b38" />
            <stop offset="100%" stopColor="#f7cc7f" />
          </linearGradient>
        </defs>
        <rect width="136" height="112" fill="url(#auSky)" />
        <circle cx="32" cy="28" r="14" fill="#fff0c2" />
        {/* Autumn mountains */}
        <path
          d="M 0 112 L 0 66 Q 42 36 86 58 Q 112 40 136 52 L 136 112 Z"
          fill="#9e3c24"
        />
        <path
          d="M 0 112 L 0 82 Q 52 54 98 78 L 136 66 L 136 112 Z"
          fill="#6b2517"
        />
        {/* Winding Great Wall */}
        <path
          d="M 4 86 Q 42 54 78 68 Q 106 52 132 58"
          stroke="#ebd8b4"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />
        {/* Watchtower */}
        <rect x="66" y="42" width="22" height="24" fill="#dfd0b0" />
        <rect x="63" y="38" width="28" height="6" fill="#c9b48d" />
        <rect x="74" y="50" width="6" height="10" fill="#4f2014" />
      </svg>
    );
  }

  // 冬 · 雪域金山 (Meili Snow Mountain golden sunrise, starry sky, prayer flags)
  return (
    <svg
      width="136"
      height="112"
      viewBox="0 0 136 112"
      style={{ opacity, transform: `translateY(${slideY}px)` }}
    >
      <defs>
        <linearGradient id="wiSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#121e3d" />
          <stop offset="100%" stopColor="#3b5485" />
        </linearGradient>
      </defs>
      <rect width="136" height="112" fill="url(#wiSky)" />
      {/* Stars */}
      <circle cx="22" cy="18" r="1.5" fill="#fff4d2" />
      <circle cx="52" cy="12" r="1.2" fill="#fff4d2" />
      <circle cx="110" cy="22" r="1.6" fill="#fff4d2" />
      {/* Snow mountain with golden sunlit peak (日照金山) */}
      <polygon points="0,112 46,36 92,112" fill="#d9e6f2" />
      <polygon points="46,36 72,78 92,112 46,112" fill="#8ea9c9" />
      {/* Golden sunrise cap */}
      <polygon points="46,36 33,58 52,55 60,60" fill="#f5b856" />
      {/* Second peak */}
      <polygon points="62,112 102,48 136,112" fill="#e8f1f8" />
      <polygon points="102,48 92,66 108,64 114,68" fill="#f5b856" />
      {/* Colorful prayer flags string */}
      <path d="M 6 88 Q 68 104 130 86" stroke="#f0e4c8" strokeWidth="1.2" fill="none" />
      {["#2d5f9c", "#f3ebd8", "#cc3c2e", "#23825c", "#df9b30"].map((c, idx) => (
        <rect
          key={idx}
          x={22 + idx * 21}
          y={91 + (idx === 2 ? 3 : 0)}
          width="10"
          height="9"
          fill={c}
        />
      ))}
    </svg>
  );
};

interface ScreenPanel {
  tag: string;
  title: string;
  subtitle: string;
  season: "spring" | "summer" | "autumn" | "winter";
  tiltY: number;
}

const PANELS: ScreenPanel[] = [
  { tag: "青绿", title: "第一卷", subtitle: "春 · 桂林", season: "spring", tiltY: 14 },
  { tag: "烟雨", title: "第二卷", subtitle: "夏 · 西湖", season: "summer", tiltY: -14 },
  { tag: "金秋", title: "第三卷", subtitle: "秋 · 长城", season: "autumn", tiltY: 14 },
  { tag: "日照", title: "第四卷", subtitle: "冬 · 雪域", season: "winter", tiltY: -14 },
];

export const FoldingScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const screenPop = spring({
    frame: frame - TIMELINE.screenPopStart,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  if (frame < TIMELINE.screenPopStart - 2) {
    return null;
  }

  const foldRotateX = interpolate(screenPop, [0, 1], [90, 0]);
  const opacity = interpolate(screenPop, [0, 0.2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 432,
        width: 644,
        height: 174,
        marginLeft: -322,
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        transformOrigin: "50% 100%",
        transform: `perspective(1100px) rotateX(${foldRotateX}deg)`,
        opacity,
        zIndex: 22,
      }}
    >
      {PANELS.map((panel, idx) => {
        const artProgress = spring({
          frame: frame - (TIMELINE.screenArtStart + idx * sec(0.2)),
          fps,
          config: { damping: 18, stiffness: 120 },
        });
        const tagPop = spring({
          frame: frame - (TIMELINE.screenArtStart + idx * sec(0.2) + sec(0.12)),
          fps,
          config: { damping: 16, stiffness: 135 },
        });

        return (
          <div
            key={panel.title}
            style={{
              position: "relative",
              width: 158,
              height: 162,
              backgroundColor: COLORS.paperCream,
              border: `1.5px solid ${COLORS.paperEdge}`,
              boxShadow:
                idx % 2 === 0
                  ? "inset -10px 0 18px rgba(0,0,0,0.08), 0 10px 18px rgba(0,0,0,0.36)"
                  : "inset 10px 0 18px rgba(0,0,0,0.08), 0 10px 18px rgba(0,0,0,0.36)",
              transform: `perspective(900px) rotateY(${panel.tiltY}deg)`,
              marginLeft: idx === 0 ? 0 : -4,
              padding: "8px 9px 10px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top dark blue/teal style tag (directly echoing 剪影/网点/像素/霓虹 in reference!) */}
            <div
              style={{
                position: "absolute",
                top: -26,
                left: "50%",
                transform: `translateX(-50%) scale(${interpolate(
                  tagPop,
                  [0, 1],
                  [0.4, 1]
                )})`,
                opacity: tagPop,
                backgroundColor: "#173c63",
                color: "#f5ebd6",
                fontFamily: FONT_SERIF,
                fontSize: 15,
                fontWeight: 700,
                padding: "3px 16px",
                borderRadius: "3px 3px 0 0",
                letterSpacing: "0.14em",
                boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
                whiteSpace: "nowrap",
              }}
            >
              {panel.tag}
            </div>

            {/* Perforated-style header row */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                borderBottom: "1px dashed #bfb296",
                paddingBottom: 3,
              }}
            >
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#3b3226",
                }}
              >
                {panel.title}
              </span>
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 15,
                  fontWeight: 700,
                  color: COLORS.tabRed,
                }}
              >
                {panel.subtitle}
              </span>
            </div>

            {/* Framed artwork window */}
            <div
              style={{
                width: 136,
                height: 112,
                backgroundColor: "#e8dfc9",
                border: "1px solid #b5a78c",
                overflow: "hidden",
              }}
            >
              <PanelArtwork
                season={panel.season}
                artProgress={artProgress}
                frame={frame}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
