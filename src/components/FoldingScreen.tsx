import React from "react";
import {
  interpolate,
  Loop,
  OffthreadVideo,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_SERIF, sec, TIMELINE } from "../theme";

interface ScreenPanel {
  tag: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  tiltY: number;
  accentColor: string;
}

const PANELS: ScreenPanel[] = [
  {
    tag: "青绿",
    title: "第一卷",
    subtitle: "桂林山水",
    videoSrc: "video/guilin.mp4",
    tiltY: 13,
    accentColor: COLORS.tabGreen,
  },
  {
    tag: "雄关",
    title: "第二卷",
    subtitle: "万里长城",
    videoSrc: "video/greatwall.mp4",
    tiltY: -13,
    accentColor: COLORS.tabAmber,
  },
  {
    tag: "烟雨",
    title: "第三卷",
    subtitle: "西湖断桥",
    videoSrc: "video/westlake.mp4",
    tiltY: 13,
    accentColor: COLORS.tabRed,
  },
  {
    tag: "水韵",
    title: "第四卷",
    subtitle: "江南水乡",
    videoSrc: "video/jiangnan.mp4",
    tiltY: -13,
    accentColor: COLORS.tabBlue,
  },
  {
    tag: "日照",
    title: "第五卷",
    subtitle: "雪域圣山",
    videoSrc: "video/snowpeak.mp4",
    tiltY: 13,
    accentColor: COLORS.tabPlum,
  },
];

// Source clips are 3.91s (~234 frames @ 60fps); loop cleanly at 220 frames (3.66s)
const VIDEO_LOOP_FRAMES = 220;

export const FoldingScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const screenPop = spring({
    frame: frame - TIMELINE.screenPopStart,
    fps,
    config: { damping: 16, stiffness: 110 },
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
        width: 676,
        height: 174,
        marginLeft: -338,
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
          frame: frame - (TIMELINE.screenArtStart + idx * sec(0.16)),
          fps,
          config: { damping: 18, stiffness: 120 },
        });
        const tagPop = spring({
          frame: frame - (TIMELINE.screenArtStart + idx * sec(0.16) + sec(0.1)),
          fps,
          config: { damping: 16, stiffness: 135 },
        });

        return (
          <div
            key={panel.title}
            style={{
              position: "relative",
              width: 138,
              height: 162,
              backgroundColor: COLORS.paperCream,
              border: `1.5px solid ${COLORS.paperEdge}`,
              boxShadow:
                idx % 2 === 0
                  ? "inset -9px 0 16px rgba(0,0,0,0.08), 0 10px 18px rgba(0,0,0,0.36)"
                  : "inset 9px 0 16px rgba(0,0,0,0.08), 0 10px 18px rgba(0,0,0,0.36)",
              transform: `perspective(900px) rotateY(${panel.tiltY}deg)`,
              marginLeft: idx === 0 ? 0 : -4,
              padding: "7px 7px 9px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top dark blue/teal style tag */}
            <div
              style={{
                position: "absolute",
                top: -25,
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
                fontSize: 14,
                fontWeight: 700,
                padding: "3px 14px",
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
                  fontSize: 11,
                  fontWeight: 700,
                  color: "#3b3226",
                }}
              >
                {panel.title}
              </span>
              <span
                style={{
                  fontFamily: FONT_SERIF,
                  fontSize: 13,
                  fontWeight: 700,
                  color: panel.accentColor,
                }}
              >
                {panel.subtitle}
              </span>
            </div>

            {/* Live framed real scenic video window */}
            <div
              style={{
                position: "relative",
                width: 121,
                height: 114,
                backgroundColor: "#141d21",
                border: "1px solid #b5a78c",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: interpolate(artProgress, [0, 1], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  transform: `scale(${interpolate(artProgress, [0, 1], [1.14, 1])})`,
                }}
              >
                <Loop durationInFrames={VIDEO_LOOP_FRAMES}>
                  <OffthreadVideo
                    src={staticFile(panel.videoSrc)}
                    muted
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Loop>
              </div>
              {/* Subtle warm paper vignette over video so it blends into paper-craft palette */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxShadow: "inset 0 0 12px rgba(26, 16, 7, 0.35)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
