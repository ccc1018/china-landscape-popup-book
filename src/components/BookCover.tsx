import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BOOK_TABS, COLORS, FONT_SERIF, sec } from "../theme";

interface BookCoverProps {
  /** 0 = closed flat on table, 1 = fully opened (90deg upright) */
  openProgress: number;
}

export const BookCover: React.FC<BookCoverProps> = ({ openProgress }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Flanking cards appear smoothly at start, then fold away as book opens
  const sideEnter = spring({
    frame: frame - sec(0.25),
    fps,
    config: { damping: 18, stiffness: 110 },
  });
  const sideExit = interpolate(openProgress, [0, 0.25], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sideOpacity = sideEnter * sideExit;
  const sideShift = interpolate(sideEnter, [0, 1], [32, 0]);

  // Cover front face fades out once it passes vertical/hinge threshold so inside page is clean
  const coverFaceOpacity = interpolate(openProgress, [0, 0.45, 0.58], [1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Closed cover tilts backward from 0deg (flat on table) -> 180deg (opened back)
  // Actually, in our 2.5D perspective tabletop stage:
  // The closed book lies flat on the table (rotateX(56deg) relative to screen).
  // Opening lifts the front cover around its top spine (transformOrigin: "50% 0%")
  // from 0deg to 112deg upward until it becomes the upright back wall!
  const coverLiftDeg = interpolate(openProgress, [0, 1], [0, 110]);

  return (
    <>
      {/* Left flanking paper card ("山川") */}
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 594,
          width: 106,
          height: 76,
          backgroundColor: COLORS.paperCream,
          borderRadius: 3,
          borderBottom: `5px solid ${COLORS.tabAmber}`,
          boxShadow: "0 14px 24px rgba(0,0,0,0.52)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${-sideShift}px) rotate(-9deg) skewX(6deg)`,
          opacity: sideOpacity,
          zIndex: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.paperInk,
            letterSpacing: "0.14em",
          }}
        >
          山川
        </span>
      </div>

      {/* Right flanking paper card ("风雅") */}
      <div
        style={{
          position: "absolute",
          right: 20,
          top: 594,
          width: 106,
          height: 76,
          backgroundColor: COLORS.paperCream,
          borderRadius: 3,
          borderBottom: `5px solid ${COLORS.tabBlue}`,
          boxShadow: "0 14px 24px rgba(0,0,0,0.52)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${sideShift}px) rotate(9deg) skewX(-6deg)`,
          opacity: sideOpacity,
          zIndex: 12,
        }}
      >
        <span
          style={{
            fontFamily: FONT_SERIF,
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.paperInk,
            letterSpacing: "0.14em",
          }}
        >
          风雅
        </span>
      </div>

      {/* Front closed cover leaf — hinges upward along top edge */}
      {coverFaceOpacity > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 505,
            width: 764,
            height: 312,
            marginLeft: -382,
            transformOrigin: "50% 0%",
            transform: `perspective(1200px) rotateX(${48 + coverLiftDeg}deg)`,
            opacity: coverFaceOpacity,
            zIndex: 30,
            pointerEvents: "none",
          }}
        >
          {/* Main deep teal cloth cover */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              background: `linear-gradient(155deg, ${COLORS.coverTeal} 0%, ${COLORS.coverTealDark} 100%)`,
              borderRadius: 6,
              boxShadow:
                "0 26px 46px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.14), 0 10px 0 #051b22",
              padding: 20,
              boxSizing: "border-box",
            }}
          >
            {/* Outer gold-foil double frame */}
            <div
              style={{
                width: "100%",
                height: "100%",
                border: `2px solid ${COLORS.coverGold}`,
                borderRadius: 3,
                padding: 8,
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  border: `1px solid ${COLORS.coverGoldSoft}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                }}
              >
                {/* Small top subtitle */}
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontSize: 18,
                    color: COLORS.coverGoldSoft,
                    letterSpacing: "0.42em",
                  }}
                >
                  CHINA POP-UP CHRONICLE
                </div>

                {/* Main gold embossed title */}
                <div
                  style={{
                    fontFamily: FONT_SERIF,
                    fontSize: 52,
                    fontWeight: 700,
                    color: COLORS.coverGold,
                    letterSpacing: "0.18em",
                    textShadow: "0 2px 6px rgba(0,0,0,0.5)",
                  }}
                >
                  大美中国 · 山河志
                </div>

                {/* 5 colored dots mirroring reference cover */}
                <div style={{ display: "flex", gap: 18, marginTop: 4 }}>
                  {BOOK_TABS.map((t) => (
                    <div
                      key={t.id}
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        backgroundColor: t.color,
                        boxShadow: "0 1px 4px rgba(0,0,0,0.45)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* 5 colored bookmark tabs sticking out along the front edge */}
            <div
              style={{
                position: "absolute",
                left: 52,
                right: 52,
                bottom: -24,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              {BOOK_TABS.map((tab, idx) => {
                const tabEnter = spring({
                  frame: frame - (sec(0.5) + idx * sec(0.14)),
                  fps,
                  config: { damping: 16, stiffness: 130 },
                });
                return (
                  <div
                    key={tab.id}
                    style={{
                      width: 54,
                      height: 26,
                      backgroundColor: tab.color,
                      borderRadius: "0 0 4px 4px",
                      boxShadow: "0 6px 12px rgba(0,0,0,0.55)",
                      transform: `translateY(${interpolate(tabEnter, [0, 1], [-18, 0])}px)`,
                    }}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
