import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Grain} from './Backdrop';
import {S1} from './S1';
import {S2A} from './S2A';
import {S2B} from './S2B';
import {S3} from './S3';
import {S4} from './S4';
import {C} from './theme';
import {kf} from './utils';

/**
 * ATTENTION: Read Caption (views-to-earn)
 * 720x1280 / 30fps / 363 frames
 *   S1   0..~66   dark: glass phone cards + view counter 0 -> 10million+
 *   T1   60..66   white orb swallows the dark scene
 *   S2a  63..113  white: hand + falling/stacking coins + counter 10..64million+
 *   S2b  112..209 white: Money/Result card + zigzag + coin piles + light sweeps
 *   S3   208..308 dark: glowing pinwheel wheel + crowd silhouettes
 *   S4   297..362 black: circular wipe with glowing rim, twin crescents + CREATE / TO / EARN
 */
export const ViewsToEarn: React.FC = () => {
  const f = useCurrentFrame();

  const grainOp = kf(f, [
    [0, 0.32],
    [66, 0.32],
    [70, 0.3],
    [112, 0.3],
    [116, 0.3],
    [195, 0.3],
    [200, 0.3],
    [208, 0.32],
    [306, 0.32],
    [312, 0.16],
    [362, 0.16],
  ]);

  return (
    <AbsoluteFill style={{background: C.white, overflow: 'hidden'}}>
      {f >= 62 && f <= 115 ? <S2A f={f} /> : null}
      {f >= 112 && f <= 211 ? <S2B f={f} /> : null}
      {f >= 296 ? <S4 f={f} /> : null}
      {f >= 208 && f < 309.6 ? <S3 f={f} /> : null}
      {f <= 70 ? <S1 f={f} /> : null}
      <Grain opacity={grainOp} />
    </AbsoluteFill>
  );
};