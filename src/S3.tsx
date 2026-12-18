import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W} from './theme';
import {KF, kf, rad, ramp} from './utils';

/* ------------------------------------------------------------------ */
/*  S3 (frames 208..306): dark scene — glowing pinwheel + crowd        */
/* ------------------------------------------------------------------ */

const CYC: KF = [
  [208, 1380],
  [210, 1123],
  [212, 1026],
  [214, 935],
  [216, 843],
  [218, 793],
  [220, 753],
  [222, 711],
  [224, 688],
  [226, 671],
  [228, 655],
  [230, 644],
  [236, 637],
  [244, 639],
  [250, 636],
  [254, 642],
  [258, 649],
  [262, 653],
  [266, 656],
  [270, 658],
  [276, 657],
  [284, 656],
  [292, 656],
  [305, 656],
];

const RAD: KF = [
  [208, 203],
  [212, 206],
  [220, 208],
  [228, 206],
  [236, 212],
  [244, 215],
  [250, 221],
  [254, 225],
  [258, 232],
  [262, 241],
  [266, 251],
  [270, 266],
  [274, 273],
  [278, 278],
  [284, 280],
  [292, 278],
  [298, 278],
  [305, 278],
];

/* hub centre measured per frame on the reference (x stays 365 until pan) */
const CX: KF = [
  [208, 365],
  [286, 363],
  [288, 359],
  [290, 349],
  [292, 333],
  [294, 285],
  [296, 256],
  [298, 199],
  [300, 151],
  [302, 126],
  [304, 83],
  [306, 44],
  [308, -60],
  [310, -220],
];

const RB = 294; // wheel base radius for drawing

const wedgePath = (a0: number, a1: number, r: number): string => {
  const p0 = [r * Math.cos(rad(a0)), r * Math.sin(rad(a0))];
  const p1 = [r * Math.cos(rad(a1)), r * Math.sin(rad(a1))];
  return `M 0 0 L ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${r} ${r} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Z`;
};

const WEDGES = Array.from({length: 8}).map((_, k) => ({
  d: wedgePath(k * 45, (k + 1) * 45, RB),
  light: k % 2 === 0,
}));

const DOTS = Array.from({length: 12}).map((_, k) => ({ang: 9 + k * 30}));
const MARKS = Array.from({length: 12}).map((_, k) => ({ang: 24 + k * 30}));

type PersonKey = {start: number; op: number; body: boolean; world?: boolean; keys: number[][]}; // [f, x, y, r]
const PERSONS: PersonKey[] = [
  {
    start: 214,
    op: 0.9,
    body: true,
    keys: [
      [214, 552, 1075, 38],
      [232, 556, 1060, 40],
      [256, 590, 1062, 46],
      [276, 646, 1067, 52],
      [292, 680, 1070, 54],
      [362, 680, 1070, 54],
    ],
  },
  {
    start: 222,
    op: 0.42,
    body: true,
    keys: [
      [222, 586, 945, 26],
      [256, 620, 960, 30],
      [276, 688, 1010, 36],
      [292, 716, 1012, 38],
      [362, 716, 1012, 38],
    ],
  },
  {
    start: 250,
    op: 0.42,
    body: true,
    world: true,
    keys: [
      [250, 330, 1178, 28],
      [276, 352, 1180, 30],
      [310, 358, 1180, 30],
      [362, 358, 1180, 30],
    ],
  },
];

const pk = (keys: number[][], col: number): KF => keys.map((k) => [k[0], k[col]] as [number, number]);

export const S3: React.FC<{f: number}> = ({f}) => {
  const cx = kf(f, CX);
  const cy = kf(f, CYC);
  const r = kf(f, RAD);
  /* ease-out spin: fast while sweeping, comes to rest by f278 */
  const spinF = (x: number) => {
    const p = (x - 212) / 76;
    const q = 1 - p;
    return -115.6 * q * q - 220 * q * q * q;
  };
  const rot = spinF(f);
  const dphi = rot - spinF(f - 1); // deg per frame (>= 0)
  const spinFast = Math.min(1, dphi / 2.2);
  const dotFade = 1 - 1.0 * Math.min(1, dphi / 1.6);
  const scale = r / RB;
  const camX = cx - 365;

  const beamOp = kf(f, [
    [208, 0],
    [216, 0.14],
    [250, 0.14],
    [262, 0.4],
    [272, 0.92],
    [296, 1],
    [304, 0.55],
  ]);
  const checkOp = kf(f, [
    [258, 0],
    [266, 0.45],
    [273, 0.85],
    [279, 1],
    [294, 1],
    [300, 0.8],
    [304, 0.45],
  ]);
  const pointerOp = ramp(f, 212, 226);
  const ptrAngle = kf(f, [
    [212, 0],
    [240, 0.5],
    [256, 3.5],
    [266, 6.5],
    [280, 10],
    [305, 10],
  ]);
  const ptrR = kf(f, [
    [212, 150],
    [226, 168],
    [240, 184],
    [256, 200],
    [268, 224],
    [280, 250],
    [305, 250],
  ]);
  const layerOp = kf(f, [
    [304, 1],
    [307.4, 1],
    [308.4, 0.5],
    [309.2, 0],
  ]);
  /* horizontal motion smear while the wheel exits (reference is heavily smeared) */
  const exitSpeed = Math.abs(kf(f, CX) - kf(f - 1, CX));
  const mb = Math.min(7, exitSpeed * 0.18);
  const mbOn = mb > 0.35;
  const discOp = kf(f, [
    [294, 1],
    [298, 0.92],
    [300, 0.82],
    [302, 0.68],
    [304, 0.45],
    [306, 0.2],
    [308, 0],
  ]);

  return (
    <AbsoluteFill style={{background: f >= 296 ? 'transparent' : '#050506', overflow: 'hidden', opacity: layerOp}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="s3WL" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#c6c6c6" />
            <stop offset="45%" stopColor="#a4a4a4" />
            <stop offset="100%" stopColor="#888888" />
          </linearGradient>
          <linearGradient id="s3WD" x1="1" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#a8a8a8" />
            <stop offset="48%" stopColor="#8a8a8a" />
            <stop offset="100%" stopColor="#6e6e6e" />
          </linearGradient>
          <radialGradient id="s3Shade" cx="46%" cy="40%" r="62%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.09" />
            <stop offset="38%" stopColor="#ffffff" stopOpacity="0.015" />
            <stop offset="72%" stopColor="#000000" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.56" />
          </radialGradient>
          <radialGradient id="s3Shell" cx="44%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="30%" stopColor="#000000" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </radialGradient>
          <radialGradient id="s3Hub" cx="42%" cy="36%" r="68%">
            <stop offset="0%" stopColor="#343434" />
            <stop offset="58%" stopColor="#161618" />
            <stop offset="100%" stopColor="#08080a" />
          </radialGradient>
          <radialGradient id="s3Head" cx="44%" cy="38%" r="62%">
            <stop offset="0%" stopColor="#adadad" />
            <stop offset="60%" stopColor="#9c9c9c" />
            <stop offset="100%" stopColor="#808080" />
          </radialGradient>
          <linearGradient id="s3Body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#606060" />
            <stop offset="45%" stopColor="#464646" />
            <stop offset="100%" stopColor="#242424" />
          </linearGradient>
          <linearGradient id="s3BeamL" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="s3BeamR" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.7" />
          </linearGradient>
          <radialGradient id="s3Vig" cx="50%" cy="50%" r="72%">
            <stop offset="52%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.72" />
          </radialGradient>
          <filter id="s3Blur26" x="-40%" y="-80%" width="180%" height="260%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <filter id="s3Blur12" x="-70%" y="-70%" width="240%" height="240%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
          <filter id="s3Blur10" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
          <filter id="s3Soft" x="-8%" y="-8%" width="116%" height="116%">
            <feGaussianBlur stdDeviation="3.6" />
          </filter>
          <filter id="s3Blur4" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>
          <filter id="s3Blur6" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="s3CheckGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="s3MB" x="-40%" y="-15%" width="180%" height="130%">
            <feGaussianBlur stdDeviation={`${mb.toFixed(2)} ${(mb * 0.12).toFixed(2)}`} />
          </filter>
        </defs>

        {/* broad V-shaped light fans converging above the wheel (ride with the camera) */}
        <g transform={`translate(${camX} 0)`}>
          <g opacity={beamOp * 0.8} filter="url(#s3Blur26)">
            <polygon points="-70,168 332,380 332,472 -70,406" fill="url(#s3BeamL)" />
            <polygon points="790,168 388,380 388,472 790,406" fill="url(#s3BeamR)" />
          </g>
        </g>

        {/* wheel */}
        <g transform={`translate(${cx} 0)`} opacity={discOp} filter={mbOn ? 'url(#s3MB)' : undefined}>
          <g transform={`translate(0 ${cy}) scale(${scale})`}>
            {/* outer glow bleed */}
            <circle r={RB + 1} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={10} filter="url(#s3Blur10)" />
            {/* motion-blur ghosts of the spinning wedges */}
            {dphi > 0.12 ? (
              <g filter="url(#s3Blur4)">
                <g transform={`rotate(${(rot - dphi * 1.7).toFixed(2)})`} opacity={0.34}>
                  {WEDGES.map((w, k) => (
                    <path key={k} d={w.d} fill={w.light ? 'url(#s3WL)' : 'url(#s3WD)'} />
                  ))}
                </g>
                <g transform={`rotate(${(rot - dphi * 1.1).toFixed(2)})`} opacity={0.46}>
                  {WEDGES.map((w, k) => (
                    <path key={k} d={w.d} fill={w.light ? 'url(#s3WL)' : 'url(#s3WD)'} />
                  ))}
                </g>
                <g transform={`rotate(${(rot - dphi * 0.55).toFixed(2)})`} opacity={0.58}>
                  {WEDGES.map((w, k) => (
                    <path key={k} d={w.d} fill={w.light ? 'url(#s3WL)' : 'url(#s3WD)'} />
                  ))}
                </g>
              </g>
            ) : null}
            <g transform={`rotate(${rot.toFixed(2)})`} opacity={1 - 0.22 * spinFast}>
              <g filter="url(#s3Soft)">
                {WEDGES.map((w, k) => (
                  <path key={k} d={w.d} fill={w.light ? 'url(#s3WL)' : 'url(#s3WD)'} />
                ))}
              </g>
              <circle r={RB} fill="url(#s3Shade)" />
              <circle r={RB - 2} fill="url(#s3Shell)" />
              <circle r={RB} fill="#000000" opacity={0.13 * (1 - spinFast)} />
              {/* outer dots & x marks */}
              <g opacity={dotFade}>
              {DOTS.map((d, k) => {
                const x = 252 * Math.cos(rad(d.ang));
                const y = 252 * Math.sin(rad(d.ang));
                return <circle key={`d${k}`} cx={x} cy={y} r={14.2} fill="#070708" />;
              })}
              {MARKS.map((m, k) => (
                <g key={`m${k}`} transform={`rotate(${m.ang}) translate(${210} 0)`}>
                  <line x1={-7} y1={0} x2={7} y2={0} stroke="#0c0c0e" strokeWidth={3} strokeLinecap="round" />
                  <line x1={0} y1={-7} x2={0} y2={7} stroke="#0c0c0e" strokeWidth={3} strokeLinecap="round" />
                </g>
              ))}
              </g>
              {/* pale check mark printed on the disc (local coordinates, unrotated) */}
              <g opacity={checkOp}>
                <path
                  d="M 8 -179 L 23 -152 L 96 -157"
                  fill="none"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth={11}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#s3Blur4)"
                />
                <path
                  d="M 8 -179 L 23 -152 L 96 -157"
                  fill="none"
                  stroke="#c6c6c6"
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            </g>
            {/* rim + dark hub (symmetric parts) */}
            <circle r={RB} fill="none" stroke="rgba(255,255,255,0.055)" strokeWidth={5} filter="url(#s3Blur10)" />
            <g filter="url(#s3Blur4)">
              <circle r={22} fill="url(#s3Hub)" />
            </g>
          </g>
        </g>

        {/* crowd silhouettes (blurred, closer to camera than the wheel -> more parallax) */}
        <g filter="url(#s3Blur4)">
          {PERSONS.map((p, i) => {
            if (f < p.start) {
              return null;
            }
            const op = ramp(f, p.start, p.start + 6);
            const x = kf(f, pk(p.keys, 1));
            const y = kf(f, pk(p.keys, 2));
            const rr = kf(f, pk(p.keys, 3));
            const bodyW = rr * 2.5;
            const bodyTop = rr * 1.95;
            return (
              <g key={i} transform={`translate(${x + (p.world ? camX : 0)} ${y})`} opacity={op * p.op}>
                {p.body ? (
                  <g>
                    <path
                      d={`M ${-bodyW} 600 L ${-bodyW} ${bodyTop + bodyW * 0.42} Q ${-bodyW} ${bodyTop} ${-bodyW + bodyW * 0.42} ${bodyTop} L ${bodyW - bodyW * 0.42} ${bodyTop} Q ${bodyW} ${bodyTop} ${bodyW} ${bodyTop + bodyW * 0.42} L ${bodyW} 600 Z`}
                      fill="url(#s3Body)"
                    />
                    <rect x={-bodyW * 0.66} y={bodyTop + rr * 1.5} width={rr * 0.34} height={400} fill="#070708" opacity={0.85} />
                    <rect x={bodyW * 0.66 - rr * 0.34} y={bodyTop + rr * 1.5} width={rr * 0.34} height={400} fill="#070708" opacity={0.85} />
                    <ellipse cy={rr * 3.55} rx={bodyW * 0.86} ry={rr * 0.95} fill="#5e5e5e" opacity={0.16} />
                  </g>
                ) : null}
                <circle r={rr} cy={0} fill="url(#s3Head)" />
              </g>
            );
          })}
        </g>

        {/* top black pointer (a small pendulum that lengthens and leans right) */}
        <g opacity={pointerOp} transform={`translate(${cx} ${cy})`}>
          <g transform={`rotate(${ptrAngle.toFixed(2)})`}>
            <line x1={-8} y1={-ptrR - 115} x2={0} y2={-ptrR + 12} stroke="#020203" strokeWidth={16} strokeLinecap="round" />
            <circle cx={0} cy={-ptrR} r={15} fill="#020203" />
          </g>
        </g>

        <rect width={W} height={H} fill="url(#s3Vig)" opacity={kf(f, [[296, 1], [300, 1], [306, 0.1], [309, 0]])} />
      </svg>
    </AbsoluteFill>
  );
};