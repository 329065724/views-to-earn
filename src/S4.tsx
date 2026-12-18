import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT, H, W} from './theme';
import {KF, kf} from './utils';

/* ------------------------------------------------------------------ */
/*  S4 (frames 296..362): black — two lit crescents fly in from the    */
/*  sides and frame CREATE / TO / EARN, then everything fades to black */
/* ------------------------------------------------------------------ */

/* circles fitted to the reference edge points, [frame, cx, cy, R] */
const CIRC_L: number[][] = [
  [294, -560, -80, 1320],
  [297, -530, -30, 1220],
  [300, -517, 0, 1148],
  [303, -130, 236, 671],
  [306, -190, 210, 720],
  [308, -100, 330, 575],
  [310, -78, 432, 483],
  [312, -100, 545, 409],
  [314, -145, 533, 442],
  [316, -124, 613, 367],
  [318, -220, 623, 425],
  [320, -176, 662, 360],
  [321.5, -330, 645, 500],
  [362, -330, 645, 500],
];

const CIRC_R: number[][] = [
  [304, 1400, 645, 480],
  [306, 1340, 645, 480],
  [308, 1290, 645, 480],
  [310, 1250, 645, 478],
  [312, 1195, 645, 474],
  [314, 1160, 645, 468],
  [316, 1122, 645, 462],
  [318, 1104, 645, 458],
  [320, 1073, 645, 449],
  [322, 1046, 645, 442],
  [324, 1028, 645, 436],
  [326, 1018, 645, 433],
  [330, 1013, 645, 433],
  [362, 1013, 645, 433],
];

const ENV: KF = [
  [296, 0],
  [298, 0.3],
  [301, 0.68],
  [303, 0.84],
  [305, 0.94],
  [307, 0.97],
  [310, 0.98],
  [316, 1.0],
  [349, 1.0],
  [350, 0.9],
  [351, 0.84],
  [352, 0.79],
  [353, 0.68],
  [354, 0.58],
  [355, 0.53],
  [356, 0.45],
  [357, 0.4],
  [358, 0.33],
  [359, 0.25],
  [360, 0.15],
  [361, 0.08],
  [362, 0.015],
  [362.5, 0],
];

const LINES: {t: string; y: number; f0: number; f1: number}[] = [
  {t: 'CREATE', y: 574, f0: 305, f1: 311},
  {t: 'TO', y: 655, f0: 317, f1: 324},
  {t: 'EARN', y: 736, f0: 329, f1: 336},
];

const col = (keys: number[][], idx: number): KF => keys.map((k) => [k[0], k[idx]] as [number, number]);

export const S4: React.FC<{f: number}> = ({f}) => {
  const cxL = kf(f, col(CIRC_L, 1));
  const cyL = kf(f, col(CIRC_L, 2));
  const rL = kf(f, col(CIRC_L, 3));
  const cxR = kf(f, col(CIRC_R, 1));
  const cyR = kf(f, col(CIRC_R, 2));
  const rR = kf(f, col(CIRC_R, 3));

  const env = kf(f, ENV);
  const bgOp = f >= 296 ? 1 : 0;

  /* vertical envelope of the lit band grows as the crescents settle */
  const mL0 = kf(f, [[296, 260], [300, 300], [303, 420], [306, 450], [308, 570], [310, 560], [312, 505], [314, 470], [316, 410], [318, 385]]);
  const mL1 = kf(f, [[296, 900], [300, 960], [303, 1080], [306, 1120], [308, 1140], [310, 1150], [313, 1100], [316, 1040], [318, 1015]]);
  const mR0 = kf(f, [[304, 330], [320, 318]]);
  const mR1 = kf(f, [[304, 900], [311, 990], [320, 1020]]);

  const textEnv = kf(f, [
    [348, 1],
    [350, 0.93],
    [352, 0.8],
    [354, 0.63],
    [356, 0.46],
    [358, 0.32],
    [360, 0.13],
    [362, 0],
  ]);

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          {/* brightness falls off toward the centre of each circle, peak right on the edge */}
          <radialGradient
            id="s4GL"
            gradientUnits="userSpaceOnUse"
            cx={cxL}
            cy={cyL}
            r={rL}
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="62%" stopColor="#ffffff" stopOpacity="0.01" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.026" />
            <stop offset="76%" stopColor="#ffffff" stopOpacity="0.052" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="0.10" />
            <stop offset="86%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="90%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="94%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="97%" stopColor="#ffffff" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.30" />
          </radialGradient>
          <radialGradient
            id="s4GR"
            gradientUnits="userSpaceOnUse"
            cx={cxR}
            cy={cyR}
            r={rR}
          >
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="62%" stopColor="#ffffff" stopOpacity="0.01" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.028" />
            <stop offset="76%" stopColor="#ffffff" stopOpacity="0.056" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="0.095" />
            <stop offset="88%" stopColor="#ffffff" stopOpacity="0.15" />
            <stop offset="92%" stopColor="#ffffff" stopOpacity="0.22" />
            <stop offset="96%" stopColor="#ffffff" stopOpacity="0.33" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.50" />
          </radialGradient>

          <linearGradient id="s4MaskLG" x1="0" y1={mL0} x2="0" y2={mL1} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="8%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="17%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="80%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="92%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="s4MaskRG" x1="0" y1={mR0} x2="0" y2={mR1} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="10%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="22%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="82%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="93%" stopColor="#ffffff" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id="s4MaskL" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={0} width={W} height={H} fill="url(#s4MaskLG)" />
          </mask>
          <mask id="s4MaskR" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={0} width={W} height={H} fill="url(#s4MaskRG)" />
          </mask>
          <filter id="s4Edge" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="1.7" />
          </filter>
          <filter id="s4Halo" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <linearGradient id="s4BandG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="20%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="38%" stopColor="#ffffff" stopOpacity="0.36" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="56%" stopColor="#ffffff" stopOpacity="0.36" />
            <stop offset="68%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="85%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id="s4MaskBand" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={0} width={W} height={H} fill="url(#s4MaskLG)" />
          </mask>
          <filter id="s4TxtGlow" x="-30%" y="-60%" width="160%" height="220%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
          <mask id="s4InvL" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={0} width={W} height={H} fill="#ffffff" />
            <circle cx={cxL} cy={cyL} r={rL - 1} fill="#000000" />
          </mask>
          <mask id="s4InvR" maskUnits="userSpaceOnUse" x={0} y={0} width={W} height={H}>
            <rect x={0} y={0} width={W} height={H} fill="#ffffff" />
            <circle cx={cxR} cy={cyR} r={rR - 1} fill="#000000" />
          </mask>
        </defs>

        {/* solid black field once the scene starts */}
        {bgOp > 0 ? <rect width={W} height={H} fill="#020203" opacity={bgOp} /> : null}

        {/* transient diagonal light sweep arriving from the top-right (f296..302) */}
        {f < 303.2 ? (
          <g opacity={kf(f, [[296, 0], [297, 0.22], [299, 0.55], [300, 0.88], [301.5, 1], [302.4, 0.55], [303.1, 0]])} mask="url(#s4MaskBand)">
            {(() => {
              const bx = kf(f, [[296, 648], [298, 600], [300, 528], [301, 512], [302, 500], [303, 488]]);
              const by = kf(f, [[296, 372], [298, 400], [300, 482], [301, 502], [302, 516], [303, 526]]);
              const ba = kf(f, [[296, -56], [298, -53], [300, -49], [301, -47], [302, -44], [303, -42]]);
              const bw = kf(f, [[296, 0.82], [300, 1.0], [303, 1.08]]);
              return (
                <g transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${ba.toFixed(1)})`}>
                  <rect x={-760 + (1 - kf(f, [[296, 0.45], [300, 0.9], [302, 1]])) * 520} y={-200 * bw} width={1520} height={400 * bw} fill="url(#s4BandG)" filter="url(#s4Edge)" />
                </g>
              );
            })()}
          </g>
        ) : null}

        <g opacity={env}>
          {/* left crescent (circle model takes over after the sweep settles in) */}
          <g opacity={Math.min(1, Math.max(0, (f - 302) / 0.9))}>
          <g>
            <g mask="url(#s4InvL)">
              <circle cx={cxL} cy={cyL} r={rL} fill="none" stroke="#ffffff" strokeOpacity={0.4} strokeWidth={38} filter="url(#s4Halo)" />
            </g>
            <g mask="url(#s4MaskL)">
              <g filter="url(#s4Edge)">
                <circle cx={cxL} cy={cyL} r={rL} fill="url(#s4GL)" />
              </g>
            </g>
          </g>
          </g>
          {/* right crescent */}
          <g>
            <g mask="url(#s4InvR)">
              <circle cx={cxR} cy={cyR} r={rR} fill="none" stroke="#ffffff" strokeOpacity={0.4} strokeWidth={38} filter="url(#s4Halo)" />
            </g>
            <g mask="url(#s4MaskR)">
              <g filter="url(#s4Edge)">
                <circle cx={cxR} cy={cyR} r={rR} fill="url(#s4GR)" />
              </g>
            </g>
          </g>
        </g>

        {/* CREATE / TO / EARN */}
        <g>
          {LINES.map((ln) => {
            const op = Math.min(1, Math.max(0, (f - ln.f0) / (ln.f1 - ln.f0))) * textEnv;
            if (op <= 0.002) {
              return null;
            }
            return (
              <g key={ln.t} opacity={op}>
                <text
                  x={360}
                  y={ln.y}
                  textAnchor="middle"
                  fontFamily={FONT}
                  fontWeight={700}
                  fontSize={46}
                  letterSpacing={-1.6}
                  fill="#fafafa"
                  opacity={0.5}
                  filter="url(#s4TxtGlow)"
                >
                  {ln.t}
                </text>
                <text
                  x={360}
                  y={ln.y}
                  textAnchor="middle"
                  fontFamily={FONT}
                  fontWeight={700}
                  fontSize={46}
                  letterSpacing={-1.6}
                  fill="#fafafa"
                >
                  {ln.t}
                </text>
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};