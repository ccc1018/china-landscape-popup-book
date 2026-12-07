import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BookCover } from "./components/BookCover";
import { FoldingScreen } from "./components/FoldingScreen";
import { LabelCards } from "./components/LabelCards";
import { LandscapeBackdrop } from "./components/LandscapeBackdrop";
import { PopupStandees } from "./components/PopupStandees";
import { SealStamp } from "./components/SealStamp";
import { SubtitleStrip } from "./components/SubtitleStrip";
import { WoodTableBackdrop } from "./components/WoodTableBackdrop";
import { COLORS, FONT_SERIF, TIMELINE, TOTAL_FRAMES } from "./theme";

export const ChinaLandscapePopup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Smooth spring for opening the pop-up book
  const openProgress = spring({
    frame: frame - TIMELINE.bookOpenStart,
    fps,
    config: { damping: 18, stiffness: 65, mass: 1.1 },
  });

  // Subtle camera choreography: gentle zoom-in during diorama assembly, majestic pull-back in finale
  const cameraScale = interpolate(
    frame,
    [0, 95, 220, 420, 585, 680, TOTAL_FRAMES],
    [0.98, 1.02, 1.0, 1.04, 1.05, 0.99, 0.98],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const cameraY = interpolate(
    frame,
    [0, 95, 160, 585, 680],
    [26, 18, -6, -12, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Subtle top editorial title badge visible once book opens
  const headerOpacity = interpolate(
    frame,
    [TIMELINE.bookOpenStart + 25, TIMELINE.bookOpenStart + 55],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Finale warm golden light sweep across the book
  const sweepX = interpolate(
    frame,
    [TIMELINE.finaleStart, TIMELINE.finaleStart + 85],
    [-400, 1480],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const sweepOpacity = interpolate(
    frame,
    [TIMELINE.finaleStart, TIMELINE.finaleStart + 25, TIMELINE.finaleStart + 85],
    [0, 0.28, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Clean fade in / gentle end vignette
  const introFade = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.woodDark,
        opacity: introFade,
        overflow: "hidden",
      }}
    >
      {/* Warm spotlighted wooden tabletop */}
      <WoodTableBackdrop />

      {/* Top subtle editorial title header */}
      <div
        style={{
          position: "absolute",
          top: 52,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          opacity: headerOpacity,
          zIndex: 50,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 36,
            fontWeight: 700,
            color: COLORS.coverGold,
            letterSpacing: "0.26em",
            textShadow: "0 4px 16px rgba(0,0,0,0.65)",
          }}
        >
          山河立体志 · 大美中国
        </div>
        <div
          style={{
            width: 160,
            height: 1.5,
            background: `linear-gradient(90deg, transparent, ${COLORS.coverGold}, transparent)`,
          }}
        />
      </div>

      {/* Main 3D pop-up book stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${cameraY}px) scale(${cameraScale})`,
          transformOrigin: "50% 54%",
        }}
      >
        {/* Open book base (flat cream paper spread lying on the desk in perspective) */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 508,
            width: 760,
            height: 295,
            marginLeft: -380,
            transformOrigin: "50% 0%",
            transform: "perspective(1150px) rotateX(40deg)",
            backgroundColor: COLORS.coverTealDark,
            padding: "8px 12px 14px",
            boxSizing: "border-box",
            borderRadius: "2px 2px 8px 8px",
            boxShadow:
              "0 30px 55px rgba(0,0,0,0.72), 0 10px 0 #051b22",
            zIndex: 8,
          }}
        >
          {/* Cream cotton paper page */}
          <div
            style={{
              width: "100%",
              height: "100%",
              background: `linear-gradient(180deg, #dfd4ba 0%, ${COLORS.paperCream} 18%, #efe6d1 100%)`,
              borderRadius: 2,
              boxShadow: "inset 0 10px 22px rgba(45,30,12,0.16)",
              position: "relative",
            }}
          >
            {/* Subtle page crease / rolled spine along the hinge */}
            <div
              style={{
                position: "absolute",
                top: -4,
                left: 0,
                right: 0,
                height: 12,
                background:
                  "linear-gradient(180deg, #cfc2a4 0%, #f5efe0 45%, #bfb090 100%)",
                boxShadow: "0 3px 8px rgba(0,0,0,0.25)",
              }}
            />
          </div>
        </div>

        {/* Upright back wall illustrated Chinese landscape diorama */}
        <LandscapeBackdrop openProgress={openProgress} />

        {/* Closed hardcover book & flanking cards (lifts up and transitions cleanly into open book) */}
        <BookCover openProgress={openProgress} />

        {/* 4-panel zigzag accordion folding screen (Four Seasons of China) */}
        <FoldingScreen />

        {/* 5 foreground die-cut paper standees popping up sequentially */}
        <PopupStandees />

        {/* 5 angled paper label cards along the front edge */}
        <LabelCards />
      </div>

      {/* Finale warm golden light sweep */}
      {sweepOpacity > 0.005 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 52,
            opacity: sweepOpacity,
            background: `linear-gradient(112deg, transparent ${sweepX - 180}px, rgba(255, 224, 150, 0.85) ${sweepX}px, transparent ${sweepX + 180}px)`,
          }}
        />
      )}

      {/* Traditional vermilion seal stamp in finale */}
      <SealStamp />

      {/* Hand-cut cream paper subtitle strip at bottom */}
      <SubtitleStrip />
    </AbsoluteFill>
  );
};
