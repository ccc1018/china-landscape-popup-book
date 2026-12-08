import React from "react";
import { Audio, interpolate, Sequence, staticFile } from "remotion";
import { CLOSEUP_SHOTS, sec, TIMELINE, TOTAL_FRAMES } from "../theme";

/**
 * Curated CC0 soundtrack & tactile paper-craft Foley sourced via Freesound (sound skill):
 * - bgm-guzheng.mp3       <- fs:521367 "blossom valley in paradise" (CC0, ★5.0/25)
 * - sfx-book-open.mp3     <- fs:393844 "Book_open.mp3" (CC0, ★4.6/24)
 * - sfx-page-turn.mp3     <- fs:397548 "Page Turn 01" (CC0, ★4.8/81)
 * - sfx-paper-fold.mp3    <- fs:68224  "paper_double.wav" (CC0, ★4.6/35)
 * - sfx-card-pop.mp3      <- fs:84322  "flipCard.wav" (CC0, ★4.8/125)
 * - sfx-whoosh-light.mp3  <- fs:701104 "Whoosh stereo light (transition)" (CC0, ★4.6/58)
 * - sfx-wind-chime.mp3    <- fs:398496 "wind chimes - single 04.wav" (CC0, ★4.8/52)
 * - sfx-seal-stamp.mp3    <- fs:362624 "Stamp" (CC0, ★4.6/71)
 */

const WHOOSH_RATES = [0.96, 1.02, 0.98, 1.04, 0.95];
const POP_RATES = [0.98, 1.05, 0.94, 1.08, 1.0];

export const Soundtrack: React.FC = () => {
  return (
    <>
      {/* 1. Background music: serene Chinese guzheng / landscape bed with gentle dynamic curve */}
      <Audio
        src={staticFile("audio/bgm-guzheng.mp3")}
        volume={(f) =>
          interpolate(
            f,
            [
              0,
              sec(1.4),
              TIMELINE.bookOpenStart,
              sec(4.2),
              CLOSEUP_SHOTS[0].start,
              TIMELINE.finaleStart,
              sec(25.0),
              TOTAL_FRAMES,
            ],
            [0, 0.72, 0.72, 0.78, 0.68, 0.8, 0.78, 0],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          )
        }
      />

      {/* 2. Hardcover pop-up book opens */}
      <Sequence from={TIMELINE.bookOpenStart} durationInFrames={sec(1.8)}>
        <Audio src={staticFile("audio/sfx-book-open.mp3")} volume={0.92} />
      </Sequence>

      {/* 3. Upright diorama backdrop unfolds */}
      <Sequence from={TIMELINE.backdropRevealStart} durationInFrames={sec(0.6)}>
        <Audio
          src={staticFile("audio/sfx-page-turn.mp3")}
          volume={0.75}
          playbackRate={0.95}
        />
      </Sequence>

      {/* 4. Bookmark tabs pop in */}
      <Sequence from={TIMELINE.tabsPopStart} durationInFrames={sec(0.6)}>
        <Audio
          src={staticFile("audio/sfx-card-pop.mp3")}
          volume={0.6}
          playbackRate={1.12}
        />
      </Sequence>

      {/* 5. Four-season zigzag accordion folding screen unfolds */}
      <Sequence from={TIMELINE.screenPopStart} durationInFrames={sec(1.0)}>
        <Audio src={staticFile("audio/sfx-paper-fold.mp3")} volume={0.9} />
      </Sequence>

      {/* 6. Five sequential close-up camera glides + die-cut standee pop-ups */}
      {CLOSEUP_SHOTS.map((shot, idx) => (
        <React.Fragment key={shot.id}>
          <Sequence from={shot.start} durationInFrames={sec(0.9)}>
            <Audio
              src={staticFile("audio/sfx-whoosh-light.mp3")}
              volume={0.5}
              playbackRate={WHOOSH_RATES[idx % WHOOSH_RATES.length]}
            />
          </Sequence>
          <Sequence from={shot.standeePopFrame} durationInFrames={sec(0.6)}>
            <Audio
              src={staticFile("audio/sfx-card-pop.mp3")}
              volume={0.9}
              playbackRate={POP_RATES[idx % POP_RATES.length]}
            />
          </Sequence>
        </React.Fragment>
      ))}

      {/* 7. Finale panoramic pull-back whoosh */}
      <Sequence from={TIMELINE.finaleStart} durationInFrames={sec(1.05)}>
        <Audio
          src={staticFile("audio/sfx-whoosh-light.mp3")}
          volume={0.55}
          playbackRate={0.85}
        />
      </Sequence>

      {/* 8. Finale golden light sweep shimmer */}
      <Sequence
        from={TIMELINE.finaleStart + sec(0.35)}
        durationInFrames={sec(3.2)}
      >
        <Audio src={staticFile("audio/sfx-wind-chime.mp3")} volume={0.75} />
      </Sequence>

      {/* 9. Traditional vermilion seal stamp impact */}
      <Sequence
        from={TIMELINE.sealStampFrame + sec(0.06)}
        durationInFrames={sec(0.6)}
      >
        <Audio src={staticFile("audio/sfx-seal-stamp.mp3")} volume={0.92} />
      </Sequence>
    </>
  );
};
