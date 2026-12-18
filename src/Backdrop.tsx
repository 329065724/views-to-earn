import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {W, H} from './theme';

/** Coarse film grain tile (deterministic generated noise.png, 360x640 -> stretched 2x). */
export const Grain: React.FC<{opacity: number}> = ({opacity}) => {
  if (opacity <= 0.001) {
    return null;
  }
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <Img
        src={staticFile('textures/views-to-earn-noise.png')}
        style={{width: W, height: H, objectFit: 'cover', display: 'block'}}
      />
    </AbsoluteFill>
  );
};

/** Blurred dark smudges in the four corners (present on the white scenes). */
export const CornerStains: React.FC<{opacity: number}> = ({opacity}) => {
  if (opacity <= 0.001) {
    return null;
  }
  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{position: 'absolute', left: 0, top: 0, opacity}}
    >
      <defs>
        <radialGradient id="csTL" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.42" />
          <stop offset="42%" stopColor="#000" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="csTR" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.52" />
          <stop offset="42%" stopColor="#000" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="csBL" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.28" />
          <stop offset="42%" stopColor="#000" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="csBR" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.42" />
          <stop offset="42%" stopColor="#000" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={-6} cy={-6} rx={98} ry={84} fill="url(#csTL)" />
      <ellipse cx={728} cy={-10} rx={102} ry={88} fill="url(#csTR)" />
      <ellipse cx={-10} cy={1292} rx={96} ry={80} fill="url(#csBL)" />
      <ellipse cx={732} cy={1294} rx={94} ry={84} fill="url(#csBR)" />
    </svg>
  );
};

/** Soft corner vignette for dark scenes. */
export const DarkVignette: React.FC<{strength?: number}> = ({strength = 0.6}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="dvig" cx="50%" cy="48%" r="72%">
          <stop offset="55%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity={strength} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#dvig)" />
    </svg>
  </AbsoluteFill>
);