import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, H, W} from './theme';
import {KF, kf, kf3, ramp} from './utils';
import {CornerStains} from './Backdrop';

/* ------------------------------------------------------------------ */
/*  S2a / T1 (frames 63..114): white field — hand + falling coins      */
/* ------------------------------------------------------------------ */

const PAN: KF = [
  [96, 0],
  [98, -10],
  [100, -25],
  [102, -55],
  [103, -75],
  [104, -100],
  [105, -122],
  [106, -162],
  [107, -205],
  [108, -300],
  [110, -430],
  [112, -520],
];

const COUNTS = [10, 10, 10, 20, 24, 27, 30, 32, 34, 38, 40, 42, 46, 48, 50, 53, 56, 58, 61, 64];

const s2aHeadline = (f: number): string => {
  const idx = Math.max(0, Math.min(COUNTS.length - 1, Math.floor((f - 66) / 2)));
  return `${COUNTS[idx]}million+`;
};

type Coin = {x: number; path: [number, number, number][]};

const COINS: Coin[] = [
  {x: 342, path: [[73, 600, 160], [74, 707, 100], [75, 771, 76], [76, 806, 59], [77, 838, 34], [78, 866, 21]]},
  {x: 336, path: [[79, 600, 160], [80, 718, 87], [81, 792, 62], [82, 830, 49], [83, 866, 22]]},
  {x: 347, path: [[83, 600, 160], [84, 697, 92], [85, 732, 77], [86, 810, 49], [87, 869, 20]]},
  {x: 344, path: [[86, 600, 160], [87, 641, 105], [88, 673, 92], [89, 747, 61], [90, 824, 42], [91, 853, 35], [92, 868, 20]]},
  {x: 339, path: [[90, 600, 160], [91, 618, 110], [92, 685, 80], [93, 762, 50], [94, 799, 39], [95, 848, 28], [96, 867, 22]]},
  {x: 346, path: [[94, 600, 160], [95, 596, 110], [96, 662, 76], [97, 701, 62], [98, 777, 42], [99, 826, 29], [100, 839, 25], [101, 868, 20]]},
  {x: 341, path: [[98, 600, 160], [99, 573, 110], [100, 604, 94], [101, 678, 63], [102, 750, 33], [103, 781, 33], [104, 814, 20], [105, 868, 18]]},
  {x: 345, path: [[102, 600, 160], [103, 555, 108], [104, 616, 80], [105, 696, 54], [106, 731, 40], [107, 778, 25], [108, 860, 18]]},
];

const LANDED = COINS.map((c) => c.path[c.path.length - 1][0]);

const HAND_PATH =
  'M -5,112 C 40,110 70,88 110,70 C 150,54 200,44 236,42 C 272,40 302,42 332,36 C 362,29 390,26 404,40 C 414,52 392,66 364,72 C 338,78 320,84 314,96 C 310,106 316,116 334,114 C 368,108 402,102 432,98 C 466,93 496,90 506,97 C 514,104 500,115 480,121 C 445,131 410,139 375,147 C 330,157 290,158 248,150 C 198,139 150,132 105,134 C 65,136 30,140 -5,142 Z';

export const S2A: React.FC<{f: number}> = ({f}) => {
  const layerOpacity = kf(f, [
    [103, 1],
    [106, 0.86],
    [108, 0.42],
    [109, 0.22],
    [110, 0.08],
    [112, 0],
  ]);
  const stainsOpacity = kf(f, [
    [62, 0],
    [68, 0.25],
    [72, 1],
    [106, 1],
    [110, 0.5],
    [113, 0],
  ]);
  // dark vignette that lifts off the top once the white bloom settles
  const vigOp = kf(f, [
    [62, 1],
    [66, 1],
    [67, 0.93],
    [68, 0.84],
    [69, 0.78],
    [70, 0.7],
    [71, 0.5],
    [72, 0.28],
    [73, 0.12],
    [74, 0.04],
    [75, 0],
  ]);
  // top-right corner smudge that lingers a little longer
  const cornerOp = kf(f, [
    [68, 0],
    [70, 0.4],
    [72, 0.72],
    [74, 0.58],
    [76, 0.3],
    [78, 0.12],
    [80, 0.03],
    [81, 0],
  ]);
  // bright white flash glow in the top-left corner (replaces the swallowed orb)
  const glowOp = kf(f, [
    [63, 0],
    [66, 0.35],
    [70, 0.6],
    [72, 0.85],
    [74, 0.95],
    [76, 0.6],
    [78, 0.3],
    [80, 0.1],
    [82, 0],
  ]);
  // big white flash bloom centred on the pocket of the hand (drawn behind the content)
  const bloomOp = kf(f, [
    [64.9, 0],
    [65.4, 0.42],
    [66, 0.68],
    [68, 0.9],
    [70, 1],
    [71, 0.92],
    [72, 0.64],
    [73, 0.3],
    [74, 0.06],
    [74.6, 0],
  ]);
  const panX = kf(f, PAN);
  const textOp =
    kf(f, [
      [98, 1],
      [102, 0.85],
      [106, 0.5],
      [109, 0.12],
      [110, 0],
    ]) * ramp(f, 62.5, 65);
  const handOp = ramp(f, 62.5, 66);
  const ballOp = ramp(f, 67, 72);
  const lowerOp = ramp(f, 68, 73);
  const upperOp = ramp(f, 76, 82);
  const bob = 32 * Math.sin(((f - 66) / 14) * Math.PI * 2);
  const stackOp = ramp(f, 74, 77);

  return (
    <AbsoluteFill style={{background: C.white, overflow: 'hidden'}}>
      <CornerStains opacity={stainsOpacity} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="s2aVigG" x1="0" y1="0" x2="0" y2="1280" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000000" stopOpacity="1" />
            <stop offset="18%" stopColor="#000000" stopOpacity="0.98" />
            <stop offset="34%" stopColor="#000000" stopOpacity="0.82" />
            <stop offset="50%" stopColor="#000000" stopOpacity="0.4" />
            <stop offset="62%" stopColor="#000000" stopOpacity="0.1" />
            <stop offset="68%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="s2aTLG" cx="0%" cy="0%" r="95%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="35%" stopColor="#ffffff" stopOpacity="0.86" />
            <stop offset="65%" stopColor="#ffffff" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s2aCornerG" cx="100%" cy="0%" r="95%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#000000" stopOpacity="0.66" />
            <stop offset="65%" stopColor="#000000" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s2aBloomG" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="32%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="54%" stopColor="#ffffff" stopOpacity="0.74" />
            <stop offset="76%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s2aBall" cx="36%" cy="28%" r="82%">
            <stop offset="0%" stopColor="#868686" />
            <stop offset="32%" stopColor="#666666" />
            <stop offset="70%" stopColor="#404040" />
            <stop offset="100%" stopColor="#1e1e1e" />
          </radialGradient>
          <linearGradient id="s2aCoin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a2a2a2" />
            <stop offset="30%" stopColor="#707070" />
            <stop offset="68%" stopColor="#343434" />
            <stop offset="100%" stopColor="#151515" />
          </linearGradient>
          <linearGradient id="s2aSlab" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cfcfcf" />
            <stop offset="55%" stopColor="#8a8a8a" />
            <stop offset="100%" stopColor="#3c3c3c" />
          </linearGradient>
          <linearGradient id="s2aHand" x1="0" y1="0" x2="560" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#363636" stopOpacity="0" />
            <stop offset="9%" stopColor="#363636" stopOpacity="0.6" />
            <stop offset="20%" stopColor="#2e2e2e" />
            <stop offset="46%" stopColor="#1f1f1f" />
            <stop offset="74%" stopColor="#252525" />
            <stop offset="100%" stopColor="#4c4c4c" />
          </linearGradient>
          <filter id="s2aBlur2" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <filter id="s2aBlur15" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="1.3" />
          </filter>
        </defs>

        {bloomOp > 0.001 ? <circle cx={205} cy={880} r={430} fill="url(#s2aBloomG)" opacity={bloomOp} /> : null}
        <g opacity={layerOpacity}>
          <g transform={`translate(${panX} 0)`}>
            {/* headline */}
            <g opacity={textOp} filter="url(#s2aBlur15)">
              <text
                x={60}
                y={417}
                fontFamily={FONT}
                fontWeight={700}
                fontSize={126}
                letterSpacing={-1}
                fill={C.s2Title}
              >
                {s2aHeadline(f)}
              </text>
            </g>
            <g opacity={textOp}>
              <text x={70} y={467} fontFamily={FONT} fontWeight={400} fontSize={50} letterSpacing={0.5} fill={C.s2Sub}>
                Views
              </text>
            </g>

            {/* two stacked balls bobbing at the top (big one first, small one pops behind) */}
            <g opacity={ballOp}>
              <g filter="url(#s2aBlur2)">
                <circle cx={342} cy={452 + bob} r={78} fill="url(#s2aBall)" stroke="rgba(0,0,0,0.45)" strokeWidth={4} opacity={upperOp} />
                <circle cx={368} cy={560 + bob} r={88} fill="url(#s2aBall)" stroke="rgba(0,0,0,0.45)" strokeWidth={4} opacity={lowerOp} />
              </g>
            </g>

            {/* falling coins */}
            {COINS.map((coin, i) => {
              const f0 = coin.path[0][0];
              const f1 = coin.path[coin.path.length - 1][0];
              if (f < f0 || f > f1) {
                return null;
              }
              const [cy, h] = kf3(f, coin.path);
              return (
                <g key={i} filter="url(#s2aBlur2)">
                  <ellipse cx={coin.x} cy={cy} rx={90} ry={h / 2} fill="url(#s2aCoin)" />
                  <ellipse cx={coin.x} cy={cy - h * 0.18} rx={78} ry={(h / 2) * 0.55} fill="rgba(255,255,255,0.1)" />
                </g>
              );
            })}

            {/* hand silhouette */}
            <g opacity={handOp} transform="translate(0 862)">
              <path d={HAND_PATH} fill="url(#s2aHand)" filter="url(#s2aBlur15)" />
            </g>

            {/* stack of flattened coins resting on the palm */}
            <g opacity={stackOp}>
              {COINS.map((coin, i) => {
                if (f < LANDED[i]) {
                  return null;
                }
                const landedCount = LANDED.filter((lf) => lf <= f).length;
                const rank = LANDED.filter((lf) => lf <= f && lf < LANDED[i]).length;
                if (rank < landedCount - 4) {
                  return null;
                }
                const y = 870 - rank * 15;
                const x = 342 + (i % 2 === 0 ? 2 : -2);
                return (
                  <g key={`slab${i}`} filter="url(#s2aBlur15)">
                    <ellipse cx={x} cy={y} rx={88} ry={11} fill="url(#s2aSlab)" />
                    <ellipse cx={x} cy={y - 3} rx={70} ry={6} fill="rgba(255,255,255,0.22)" />
                  </g>
                );
              })}
            </g>
          </g>
        </g>
        {vigOp > 0.001 ? <rect width={W} height={H} fill="url(#s2aVigG)" opacity={vigOp} /> : null}
        {cornerOp > 0.001 ? <rect width={W} height={H} fill="url(#s2aCornerG)" opacity={cornerOp} /> : null}
        {glowOp > 0.001 ? <rect width={W} height={H} fill="url(#s2aTLG)" opacity={glowOp} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

