import React from "react";
import {
  Easing,
  interpolate,
  OffthreadVideo,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CLOSEUP_SHOTS, CloseupShot, COLORS, FONT_SERIF, sec } from "../theme";

const CinemaCard: React.FC<{ shot: CloseupShot }> = ({ shot }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = shot.end - shot.start;

  const enter = spring({
    frame: localFrame - sec(0.14),
    fps,
    config: { damping: 18, stiffness: 125 },
  });

  const exit = interpolate(
    localFrame,
    [duration - sec(0.42), duration - sec(0.08)],
    [1, 0],
    {
      easing: Easing.inOut(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const opacity = Math.min(enter, exit);
  const translateY = interpolate(enter, [0, 1], [20, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 24,
        width: 520,
        marginLeft: -260,
        zIndex: 58,
        opacity,
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        pointerEvents: "none",
        willChange: "transform, opacity",
      }}
    >
      {/* Tactile cream paper cinema frame matching the pop-up book aesthetic */}
      <div
        style={{
          backgroundColor: COLORS.paperCream,
          borderTop: `6px solid ${shot.color}`,
          borderRadius: 5,
          padding: "12px 14px 14px",
          boxShadow:
            "0 20px 44px rgba(0,0,0,0.62), inset 0 1px 0 rgba(255,255,255,0.7)",
        }}
      >
        {/* Header row: badge + landmark title + advantage */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 9,
            paddingBottom: 7,
            borderBottom: "1px dashed #c8ba9d",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span
              style={{
                backgroundColor: shot.color,
                color: "#fbf7ec",
                fontFamily: FONT_SERIF,
                fontSize: 14,
                fontWeight: 700,
                padding: "2px 9px",
                borderRadius: 2,
                letterSpacing: "0.08em",
              }}
            >
              {shot.tag}
            </span>
            <span
              style={{
                fontFamily: FONT_SERIF,
                fontSize: 24,
                fontWeight: 800,
                color: COLORS.paperInk,
                letterSpacing: "0.06em",
              }}
            >
              {shot.title}
            </span>
          </div>

          <span
            style={{
              fontFamily: FONT_SERIF,
              fontSize: 16,
              fontWeight: 600,
              color: "#524331",
              letterSpacing: "0.03em",
            }}
          >
            {shot.advantage}
          </span>
        </div>

        {/* Crisp 16:9 live-action Chinese landscape video viewport */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 210,
            backgroundColor: "#12181c",
            borderRadius: 3,
            overflow: "hidden",
            border: "1.5px solid #c5b699",
            boxShadow: "inset 0 0 18px rgba(0,0,0,0.45)",
          }}
        >
          <OffthreadVideo
            src={staticFile(shot.videoSrc)}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
          {/* Subtle inner frame sheen */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "inset 0 0 22px rgba(20, 12, 5, 0.35)",
              pointerEvents: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const CloseupCallout: React.FC = () => {
  return (
    <>
      {CLOSEUP_SHOTS.map((shot) => (
        <Sequence
          key={shot.id}
          from={shot.start}
          durationInFrames={shot.end - shot.start}
        >
          <CinemaCard shot={shot} />
        </Sequence>
      ))}
    </>
  );
};
