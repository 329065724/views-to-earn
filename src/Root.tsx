import React from 'react';
import {Composition} from 'remotion';
import {ViewsToEarn} from './ViewsToEarn';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="ViewsToEarn"
      component={ViewsToEarn}
      durationInFrames={363}
      fps={30}
      width={720}
      height={1280}
    />
  );
};