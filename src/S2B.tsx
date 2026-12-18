import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, H, W} from './theme';
import {KF, kf, lerp, rand, ramp} from './utils';
import {CornerStains} from './Backdrop';

/* ------------------------------------------------------------------ */
/*  S2b (frames 112..210): white field — Money card, zigzag, coin piles */
/* ------------------------------------------------------------------ */

const SCALE_KF: KF = [
  [114, 0.5],
  [116, 0.6],
  [118, 0.68],
  [121, 0.78],
  [124, 0.86],
  [127, 0.91],
  [130, 0.945],
  [133, 0.97],
  [136, 0.985],
  [139, 0.995],
  [142, 1.0],
  [145, 1.0],
  [148, 1.0],
  [151, 1.0],
  [154, 1.0],
  [157, 1.0],
  [160, 1.0],
  [163, 0.998],
  [166, 0.993],
  [169, 0.986],
  [172, 0.968],
  [175, 0.936],
  [178, 0.9],
  [181, 0.82],
  [184, 0.7],
  [187, 0.652],
  [190, 0.613],
  [193, 0.589],
  [196, 0.576],
  [204, 0.576],
];

/* pile top edge (screen space, px) */
const TOP_L: KF = [
  [170, 1310],
  [172, 1250],
  [173, 1150],
  [174, 980],
  [175, 830],
  [176, 698],
  [178, 708],
  [180, 718],
  [182, 728],
  [184, 733],
  [188, 735],
  [192, 730],
  [196, 727],
  [198, 712],
  [206, 706],
];
const TOP_R: KF = [
  [172, 1310],
  [174, 1266],
  [175, 1252],
  [176, 1248],
  [177, 960],
  [178, 714],
  [180, 628],
  [182, 619],
  [184, 606],
  [188, 603],
  [196, 603],
  [198, 597],
  [206, 592],
];
const TOP_L_FINAL = 706;
const TOP_R_FINAL = 592;

/* left pile is smaller (further from camera), right pile is bigger and closer */
type StackCoin = {dx: number; cy: number; rot: number; tone: number};

const buildPile = (centerX: number, spread: number, topCy: number, count: number, step: number, seed0: number): StackCoin[] => {
  const out: StackCoin[] = [];
  for (let i = 0; i < count; i++) {
    const sgn = i % 2 === 0 ? 1 : -1;
    out.push({
      cy: topCy + i * step,
      dx: centerX + (sgn * (0.35 + 0.65 * rand(seed0 + i * 7 + 1)) + (rand(seed0 + i * 11 + 5) - 0.5) * 0.35) * spread,
      rot: (rand(seed0 + i * 13 + 3) - 0.5) * 6,
      tone: rand(seed0 + i * 5 + 2),
    });
  }
  return out;
};

const PILE_L = buildPile(36, 34, 726, 10, 57, 100);
const PILE_R = buildPile(678, 46, 620, 11, 60, 500);

/* [top light, top mid, highlight, mid, shadow, edge] — polished silver */
const COIN_COLORS = [
  ['#fdfdfd', '#e2e2e2', '#ffffff', '#d2d2d2', '#9a9a9a', '#585858'],
  ['#f0f0f0', '#d0d0d0', '#f8f8f8', '#c2c2c2', '#8c8c8c', '#505050'],
  ['#e4e4e4', '#c4c4c4', '#f0f0f0', '#b8b8b8', '#848484', '#4c4c4c'],
  ['#f6f6f6', '#d8d8d8', '#fcfcfc', '#c8c8c8', '#909090', '#545454'],
];

const Coin: React.FC<{c: StackCoin; rx?: number; ry?: number; wall?: number}> = ({
  c,
  rx = 62,
  ry = 22,
  wall = 40,
}) => {
  const palIdx = Math.min(3, Math.floor(c.tone * 4.01));
  const [, , , , base] = COIN_COLORS[palIdx];
  const rw = rx * 0.94;
  return (
    <g transform={`translate(${c.dx.toFixed(1)} ${c.cy.toFixed(1)}) rotate(${c.rot.toFixed(2)})`}>
      {/* soft contact shadow right under this disc */}
      <ellipse cy={wall + ry * 0.8} rx={rx * 0.9} ry={ry * 0.62} fill="#000000" opacity={0.2} />
      {/* side wall */}
      <path
        d={`M ${-rw} 0 L ${-rw} ${wall} A ${rw} ${ry} 0 0 0 ${rw} ${wall} L ${rw} 0 Z`}
        fill={`url(#cnSide${palIdx})`}
      />
      {[0.24, 0.4, 0.56, 0.72].map((t, k) => {
        const xx = -rw + t * 2 * rw;
        const bulge = Math.sqrt(Math.max(0, 1 - (xx / rw) * (xx / rw)));
        return (
          <line
            key={k}
            x1={xx}
            y1={4}
            x2={xx}
            y2={wall + ry * 0.72 * bulge}
            stroke={k < 2 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.12)'}
            strokeWidth={2.2}
          />
        );
      })}
      {/* vertical shading of the side wall */}
      <path
        d={`M ${-rw} 0 L ${-rw} ${wall} A ${rw} ${ry} 0 0 0 ${rw} ${wall} L ${rw} 0 Z`}
        fill="url(#cnVert)"
      />
      {/* bottom rim highlight */}
      <path
        d={`M ${-rw} ${wall} A ${rw} ${ry} 0 0 0 ${rw} ${wall}`}
        fill="none"
        stroke="#e8e8e8"
        strokeWidth={2.4}
        opacity={0.5}
      />
      {/* top face */}
      <ellipse rx={rx} ry={ry} fill={`url(#cnTop${palIdx})`} stroke="rgba(255,255,255,0.6)" strokeWidth={2} />
      <ellipse rx={rx * 0.72} ry={ry * 0.66} fill="none" stroke="rgba(80,80,80,0.32)" strokeWidth={1.6} />
      <ellipse rx={rx} ry={ry} fill="url(#cnShade)" />
      {/* shadow where side meets top */}
      <path
        d={`M ${-rw} 0 A ${rw} ${ry} 0 0 0 ${rw} 0`}
        fill="none"
        stroke={base}
        strokeWidth={3}
        opacity={0.8}
      />
    </g>
  );
};

const FG_TOWERS: {cx: number; rx: number; ry: number; wall: number; ys: number[]; rot: number; tones: number[]}[] = [
  {cx: 26, rx: 96, ry: 26, wall: 28, ys: [1136, 1170, 1206], rot: 2, tones: [0.6, 0.05, 0.3]},
  {cx: 122, rx: 104, ry: 26, wall: 28, ys: [1176, 1208, 1240], rot: -3, tones: [0.05, 0.6, 0.3]},
  {cx: 300, rx: 136, ry: 34, wall: 30, ys: [1126, 1160, 1196], rot: 2, tones: [0.85, 0.2, 0.05]},
  {cx: 512, rx: 110, ry: 28, wall: 28, ys: [1206, 1240], rot: -2, tones: [0.4, 0.1]},
  {cx: 648, rx: 102, ry: 26, wall: 28, ys: [1124, 1156, 1188, 1222], rot: 3, tones: [0.1, 0.75, 0.3, 0.05]},
];

const FG_SHIFT: KF = [
  [181, 150],
  [182, 138],
  [183, 126],
  [184, 106],
  [185, 90],
  [186, 73],
  [188, 53],
  [190, 36],
  [192, 21],
  [194, 13],
  [196, 0],
  [200, -4],
  [206, -4],
];

export const S2B: React.FC<{f: number}> = ({f}) => {
  const s = kf(f, SCALE_KF);
  const cardOp = kf(f, [
    [113, 0],
    [116, 0.25],
    [119, 0.5],
    [122, 0.78],
    [126, 0.96],
    [128, 1],
  ]);
  const cardBlur = kf(f, [
    [113, 12],
    [116, 9.5],
    [119, 6.5],
    [122, 3.4],
    [125, 1.3],
    [127, 0.2],
    [128.5, 0],
  ]);
  const groundOp = kf(f, [
    [113, 0],
    [122, 1],
  ]);
  const stainsOp = kf(f, [
    [113, 1],
    [196, 1],
    [200, 0.85],
    [205, 0],
  ]);
  const blackOut = kf(f, [
    [195, 0.04],
    [196, 0.09],
    [197, 0.18],
    [198, 0.27],
    [199, 0.33],
    [200, 0.41],
    [201, 0.49],
    [202, 0.55],
    [203, 0.64],
    [204, 0.73],
    [205, 0.78],
    [206, 0.87],
    [207, 0.95],
    [208, 1],
    [212, 1],
  ]);
  const coinLayerOp = ramp(f, 170, 173.5);

  // light beam sweeps (soft diagonal bands)
  const p1 = ramp(f, 130.6, 148);
  const beam1Op = kf(f, [
    [130.4, 0],
    [131.6, 1],
    [147, 1],
    [148.4, 0],
  ]);
  const bx1 = 707 - 642 * p1;
  const p2 = ramp(f, 171.5, 191.5);
  const beam2Op = kf(f, [
    [171, 0],
    [172.4, 1],
    [190.5, 1],
    [192, 0],
  ]);
  const bx2 = lerp(70, 700, p2);

  const topL = kf(f, TOP_L);
  const topR = kf(f, TOP_R);
  const dyL = topL - TOP_L_FINAL;
  const dyR = topR - TOP_R_FINAL;
  const fgOp = kf(f, [
    [180, 0],
    [182, 0.45],
    [184, 0.7],
    [186, 0.88],
    [188, 1],
  ]);
  const fgShift = kf(f, FG_SHIFT);
  const driftL = kf(f, [
    [170, -42],
    [174, -44],
    [178, -34],
    [182, -18],
    [186, -8],
    [190, -2],
    [196, 0],
    [206, 0],
  ]);
  const driftR = kf(f, [
    [170, 44],
    [174, 46],
    [178, 36],
    [182, 20],
    [186, 9],
    [190, 3],
    [196, 0],
    [206, 0],
  ]);
  const shadowOp = 0.68 * Math.min(1, Math.max(0, (s - 0.25) / 0.65));
  /* the card slides in from the left on its way to the resting centre (measured) */
  const cdx = kf(f, [
    [114, -52],
    [122, -46],
    [134, -38],
    [146, -24],
    [158, -8],
    [170, 0],
    [206, 0],
  ]);
  const cardT = `translate(${360 + cdx} 672) scale(${s}) translate(-360 -672)`;
  const filterAttr = cardBlur > 0.06 ? 'url(#s2bBlur)' : undefined;
  /* zigzag draws on from the card's top edge outward (measured f133..f148) */
  const drawP = kf(f, [
    [132.5, 0],
    [134, 0.06],
    [136, 0.16],
    [138, 0.28],
    [140, 0.37],
    [142, 0.46],
    [144, 0.62],
    [146, 0.82],
    [148, 1],
  ]);
  const drawP2 = kf(f, [
    [133, 0],
    [138, 0.12],
    [142, 0.3],
    [146, 0.62],
    [150, 1],
  ]);
  const zigOp = kf(f, [
    [132, 0],
    [133, 1],
    [170, 1],
    [178, 0.86],
    [185, 0.58],
    [191, 0.3],
    [196, 0],
  ]);

  return (
    <AbsoluteFill style={{background: C.white, overflow: 'hidden'}}>
      <CornerStains opacity={stainsOp} />
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="s2bCard" x1="60" y1="0" x2="659" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#242424" />
            <stop offset="34%" stopColor="#2b2b2b" />
            <stop offset="62%" stopColor="#333333" />
            <stop offset="100%" stopColor="#2a2a2a" />
          </linearGradient>
          <linearGradient id="s2bCardV" x1="0" y1="509" x2="0" y2="841" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.03" />
            <stop offset="45%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id="s2bWedge" x1="513" y1="558" x2="280" y2="700" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c0c0c0" />
            <stop offset="38%" stopColor="#8c8c8c" />
            <stop offset="100%" stopColor="#484848" />
          </linearGradient>
          <linearGradient id="s2bZig" x1="0" y1="0" x2="760" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0c0c0c" />
            <stop offset="55%" stopColor="#1a1a1a" />
            <stop offset="78%" stopColor="#404040" />
            <stop offset="92%" stopColor="#808080" />
            <stop offset="100%" stopColor="#a8a8a8" />
          </linearGradient>
          <linearGradient id="s2bBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="22%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="34%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.86" />
            <stop offset="66%" stopColor="#ffffff" stopOpacity="0.5" />
            <stop offset="78%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="cnShade" cx="42%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.2" />
          </radialGradient>
          <linearGradient id="cnVert" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="42%" stopColor="#000000" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.3" />
          </linearGradient>
          {COIN_COLORS.map(([topC, topD, hi, mid, sh, ed], i) => (
            <React.Fragment key={i}>
              <linearGradient id={`cnTop${i}`} x1="0" y1="0" x2="0.35" y2="1">
                <stop offset="0%" stopColor={topC} />
                <stop offset="52%" stopColor={topD} />
                <stop offset="100%" stopColor="#bcbcbc" />
              </linearGradient>
              <linearGradient id={`cnSide${i}`} x1="-1" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={ed} />
                <stop offset="14%" stopColor={sh} />
                <stop offset="32%" stopColor={hi} />
                <stop offset="48%" stopColor={mid} />
                <stop offset="68%" stopColor={sh} />
                <stop offset="88%" stopColor={ed} />
                <stop offset="100%" stopColor="#3e3e3e" />
              </linearGradient>
            </React.Fragment>
          ))}
          <clipPath id="s2bCardClip">
            <rect x={60} y={509} width={599} height={332} rx={32} />
          </clipPath>
          <filter id="s2bBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation={cardBlur} />
          </filter>
          <filter id="s2bBlur26" x="-60%" y="-120%" width="220%" height="340%">
            <feGaussianBlur stdDeviation="26" />
          </filter>
          <filter id="s2bBlur14" x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="s2bBlur6" x="-30%" y="-40%" width="160%" height="180%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="s2bBlur9" x="-12%" y="-20%" width="124%" height="140%">
            <feGaussianBlur stdDeviation="9" result="b" />
            <feComponentTransfer in="b">
              <feFuncR type="linear" slope="1.12" intercept="0.1" />
              <feFuncG type="linear" slope="1.12" intercept="0.1" />
              <feFuncB type="linear" slope="1.12" intercept="0.1" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* card + zigzag + ground share the same camera scale about (360,672) */}
        <g opacity={cardOp} transform={cardT} filter={filterAttr}>
          {/* ground line + soft ellipse shadow under the card */}
          <g opacity={groundOp}>
            <ellipse cx={330} cy={1014} rx={312} ry={52} fill="#000000" opacity={shadowOp * 0.9} filter="url(#s2bBlur26)" />
            <line x1={35} y1={941} x2={690} y2={941} stroke="#a6a6a6" strokeWidth={1.6} />
          </g>
          {/* zigzag arrow behind the card — draws on from the card's top edge outward */}
          <g opacity={zigOp}>
            <path
              d="M420 496 L565 355 L605 405 L960 88"
              fill="none"
              stroke="url(#s2bZig)"
              strokeWidth={36}
              strokeLinejoin="miter"
              strokeLinecap="butt"
              pathLength={100}
              strokeDasharray="100 100"
              strokeDashoffset={100 - 100 * drawP}
            />
            <path
              d="M420 496 L-120 1010"
              fill="none"
              stroke="url(#s2bZig)"
              strokeWidth={36}
              strokeLinejoin="miter"
              strokeLinecap="butt"
              pathLength={100}
              strokeDasharray="100 100"
              strokeDashoffset={100 - 100 * drawP2}
            />
          </g>
          {/* soft drop shadow under the card */}
          <rect x={64} y={526} width={592} height={336} rx={36} fill="#000000" opacity={0.3} filter="url(#s2bBlur14)" />
          {/* card body */}
          <rect x={60} y={509} width={599} height={332} rx={32} fill="url(#s2bCard)" />
          <rect x={60} y={509} width={599} height={332} rx={32} fill="url(#s2bCardV)" />
          <rect x={60} y={509} width={599} height={332} rx={32} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={1.6} />
          {/* gradient wedge (soft edges + broad diagonal sheen, per reference) */}
          <g clipPath="url(#s2bCardClip)">
            <g transform="rotate(35 380 640)" opacity={0.3}>
              <rect x={220} y={140} width={260} height={1000} fill="url(#s2bBeam)" />
            </g>
            <polygon points="285,715 520,565 520,715" fill="url(#s2bWedge)" filter="url(#s2bBlur6)" />
            <polygon points="285,715 520,565 520,715" fill="url(#s2bWedge)" opacity={0.55} />
          </g>
          {/* labels */}
          <text x={112} y={662} fontFamily={FONT} fontSize={18} fontWeight={500} fill="#e4e4e4">
            Money
          </text>
          <text x={346} y={802} fontFamily={FONT} fontSize={18} fontWeight={500} fill="#d2d2d2">
            Reach
          </text>
          <path
            d="M630 758 L630 746 M624 752 L630 744 L636 752"
            fill="none"
            stroke="#8c8c8c"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* soft diagonal light sweeps clipped to the card */}
          {beam1Op > 0.01 ? (
            <g clipPath="url(#s2bCardClip)" opacity={beam1Op}>
              <g transform={`translate(${bx1} 0) rotate(35 0 672)`}>
                <rect x={-75} y={-200} width={150} height={1700} fill="url(#s2bBeam)" />
              </g>
            </g>
          ) : null}
          {beam2Op > 0.01 ? (
            <g clipPath="url(#s2bCardClip)" opacity={beam2Op}>
              <g transform={`translate(${bx2} 0) rotate(35 0 672)`}>
                <rect x={-75} y={-200} width={150} height={1700} fill="url(#s2bBeam)" />
              </g>
            </g>
          ) : null}
        </g>

        {/* huge coin piles (screen space, in front of the card) */}
        {coinLayerOp > 0.001 ? (
          <g opacity={coinLayerOp}>
            <g transform={`translate(${driftL.toFixed(1)} ${dyL.toFixed(1)})`}>
              {[...PILE_L].reverse().map((c, i) => (
                <Coin key={`l${i}`} c={c} rx={62} ry={22} wall={40} />
              ))}
            </g>
            <g transform={`translate(${driftR.toFixed(1)} ${dyR.toFixed(1)})`}>
              {[...PILE_R].reverse().map((c, i) => (
                <Coin key={`r${i}`} c={c} rx={88} ry={27} wall={44} />
              ))}
            </g>
          </g>
        ) : null}

        {/* foreground out-of-focus coin heap sliding up from the bottom */}
        {fgOp > 0.001 ? (
          <g opacity={fgOp} filter="url(#s2bBlur9)" transform={`translate(0 ${fgShift.toFixed(1)})`}>
            {FG_TOWERS.map((tw, ti) =>
              tw.ys.map((yy, ci) => (
                <Coin
                  key={`fg${ti}-${ci}`}
                  c={{dx: tw.cx, cy: yy, rot: tw.rot, tone: tw.tones[ci % tw.tones.length]}}
                  rx={tw.rx}
                  ry={tw.ry}
                  wall={tw.wall}
                />
              )),
            )}
          </g>
        ) : null}

        {/* fade to black 195..208 */}
        {blackOut > 0.001 ? <rect width={W} height={H} fill="#000000" opacity={blackOut} /> : null}
      </svg>
    </AbsoluteFill>
  );
};