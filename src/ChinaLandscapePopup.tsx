import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BookCover } from "./components/BookCover";
import { CloseupCallout } from "./components/CloseupCallout";
import { FoldingScreen } from "./components/FoldingScreen";
import { LabelCards } from "./components/LabelCards";
import { LandscapeBackdrop } from "./components/LandscapeBackdrop";
import { PopupStandees } from "./components/PopupStandees";
import { SealStamp } from "./components/SealStamp";
import { Soundtrack } from "./components/Soundtrack";
import { SubtitleStrip } from "./components/SubtitleStrip";
import { WoodTableBackdrop } from "./components/WoodTableBackdrop";
import {
  CLOSEUP_SHOTS,
  COLORS,
  FONT_SERIF,
  sec,
  TIMELINE,
  TOTAL_FRAMES,
} from "./theme";

interface CameraPose {
  scale: number;
  tx: number;
  ty: number;
}

const getCameraPose = (frame: number, fps: number): CameraPose => {
  const ease = Easing.inOut(Easing.sin);
  const transitionFrames = sec(0.95); // Silky 0.95s glide between viewpoints
  const timeSec = frame / fps;

  // Subtle organic gimbal breathing so camera never feels stiff or stepped
  const breatheX = Math.sin(timeSec * 0.85) * 2.2;
  const breatheY = Math.cos(timeSec * 0.65) * 1.6;

  // Wide establishing pose (closed book -> open book)
  if (frame < CLOSEUP_SHOTS[0].start) {
    const scale = interpolate(
      frame,
      [0, TIMELINE.bookOpenStart, sec(4.5), CLOSEUP_SHOTS[0].start],
      [0.98, 1.01, 1.0, 1.02],
      {
        easing: ease,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
    const ty = interpolate(
      frame,
      [0, TIMELINE.bookOpenStart, sec(4.5)],
      [26, 20, -4],
      {
        easing: ease,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      }
    );
    return { scale, tx: breatheX * 0.4, ty: ty + breatheY * 0.4 };
  }

  // 5 sequential close-up shots with ultra-smooth sinusoidal glide + gentle dolly push
  for (let i = 0; i < CLOSEUP_SHOTS.length; i++) {
    const shot = CLOSEUP_SHOTS[i];
    if (frame >= shot.start && frame < shot.end) {
      const prev: CameraPose =
        i === 0
          ? { scale: 1.02, tx: 0, ty: -4 }
          : {
              scale: CLOSEUP_SHOTS[i - 1].scale + 0.045,
              tx: CLOSEUP_SHOTS[i - 1].tx,
              ty: CLOSEUP_SHOTS[i - 1].ty,
            };

      const t = interpolate(
        frame,
        [shot.start, shot.start + transitionFrames],
        [0, 1],
        {
          easing: Easing.inOut(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );

      // Smooth continuous dolly-in across the entire shot (no velocity kink)
      const holdDrift = interpolate(
        frame,
        [shot.start, shot.end],
        [0, 0.045],
        {
          easing: Easing.inOut(Easing.sin),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );

      return {
        scale: prev.scale + (shot.scale - prev.scale) * t + holdDrift,
        tx: prev.tx + (shot.tx - prev.tx) * t + breatheX,
        ty: prev.ty + (shot.ty - prev.ty) * t + breatheY,
      };
    }
  }

  // Finale silky pull-back from shot 5 to full wide panoramic view
  const lastShot = CLOSEUP_SHOTS[CLOSEUP_SHOTS.length - 1];
  const pullBackT = interpolate(
    frame,
    [TIMELINE.finaleStart, TIMELINE.finaleStart + sec(1.35)],
    [0, 1],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const endSettle = interpolate(
    frame,
    [TIMELINE.finaleStart + sec(1.35), TOTAL_FRAMES],
    [0, -0.02],
    {
      easing: Easing.out(Easing.sin),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return {
    scale:
      lastShot.scale +
      0.045 +
      (1.0 - (lastShot.scale + 0.045)) * pullBackT +
      endSettle,
    tx: lastShot.tx * (1 - pullBackT) + breatheX * 0.4,
    ty: lastShot.ty * (1 - pullBackT) + breatheY * 0.4,
  };
};

export const ChinaLandscapePopup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Silky spring for opening the pop-up book
  const openProgress = spring({
    frame: frame - TIMELINE.bookOpenStart,
    fps,
    config: { damping: 22, stiffness: 58, mass: 1.05 },
  });

  const { scale: cameraScale, tx: cameraX, ty: cameraY } = getCameraPose(
    frame,
    fps
  );

  // Top editorial title smoothly fades out during close-ups
  const headerBaseOpacity = interpolate(
    frame,
    [TIMELINE.bookOpenStart + sec(0.6), TIMELINE.bookOpenStart + sec(1.3)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const closeupHeaderHide = interpolate(
    frame,
    [
      CLOSEUP_SHOTS[0].start,
      CLOSEUP_SHOTS[0].start + sec(0.45),
      CLOSEUP_SHOTS[CLOSEUP_SHOTS.length - 1].end - sec(0.2),
      CLOSEUP_SHOTS[CLOSEUP_SHOTS.length - 1].end + sec(0.55),
    ],
    [1, 0, 0, 1],
    {
      easing: Easing.inOut(Easing.sin),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const headerOpacity = headerBaseOpacity * closeupHeaderHide;

  // Finale warm golden light sweep across the book
  const sweepX = interpolate(
    frame,
    [TIMELINE.finaleStart + sec(0.6), TIMELINE.finaleStart + sec(3.4)],
    [-400, 1480],
    {
      easing: Easing.inOut(Easing.sin),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );
  const sweepOpacity = interpolate(
    frame,
    [
      TIMELINE.finaleStart + sec(0.6),
      TIMELINE.finaleStart + sec(1.5),
      TIMELINE.finaleStart + sec(3.4),
    ],
    [0, 0.28, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const introFade = interpolate(frame, [0, sec(0.5)], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle theatrical vignette deepens smoothly during close-ups
  const closeupVignette = interpolate(cameraScale, [1.05, 1.6], [0, 0.36], {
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

      {/* Synced CC0 guzheng BGM & tactile paper-craft Foley */}
      <Soundtrack />

      {/* Main 3D pop-up book stage with silky 60fps close-up camera choreography */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale3d(${cameraScale}, ${cameraScale}, 1) translate3d(${cameraX}px, ${cameraY}px, 0)`,
          transformOrigin: "50% 50%",
          willChange: "transform",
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
            boxShadow: "0 30px 55px rgba(0,0,0,0.72), 0 10px 0 #051b22",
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

        {/* Closed hardcover book & flanking cards */}
        <BookCover openProgress={openProgress} />

        {/* 4-panel zigzag accordion folding screen (Four Seasons of China) */}
        <FoldingScreen />

        {/* 5 foreground die-cut paper standees popping up during each close-up */}
        <PopupStandees />

        {/* 5 angled paper label cards along the front edge */}
        <LabelCards />
      </div>

      {/* Depth-of-field radial vignette during close-up shots */}
      {closeupVignette > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 54%, transparent 38%, rgba(8, 5, 2, 0.85) 100%)",
            opacity: closeupVignette,
            pointerEvents: "none",
            zIndex: 48,
          }}
        />
      )}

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

      {/* Close-up advantage paper callout card */}
      <CloseupCallout />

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
