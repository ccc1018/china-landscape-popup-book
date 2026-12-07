import React from "react";
import { Composition } from "remotion";
import { ChinaLandscapePopup } from "./ChinaLandscapePopup";
import { FPS, HEIGHT, TOTAL_FRAMES, WIDTH } from "./theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ChinaLandscapePopup"
      component={ChinaLandscapePopup}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
};
