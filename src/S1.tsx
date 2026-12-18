import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, H, W} from './theme';
import {KF, kf, ramp} from './utils';

/* ------------------------------------------------------------------ */
/*  S1 (frames 0..70): dark scene — glass phone cards + big counter    */
/*  geometry / sizes / values re-measured from reference frames        */
/* ------------------------------------------------------------------ */

const orbPos = (f: number): [number, number] => {
  const x = kf(f, [
    [0, 42],
    [8, 48],
    [16, 54],
    [30, 66],
    [46, 78],
    [52, 96],
    [56, 168],
    [60, 195],
    [62, 170],
    [66, 190],
  ]);
  const y = kf(f, [
    [0, 122],
    [8, 120],
    [16, 210],
    [30, 420],
    [46, 615],
    [52, 700],
    [56, 750],
    [60, 760],
    [62, 855],
    [66, 885],
  ]);
  return [x, y];
};

/* headline left x (digits left edge), measured per frame on the reference */
const LEFT_KF: KF = [
  [4, 560],
  [6, 525],
  [8, 505],
  [10, 430],
  [12, 362],
  [14, 322],
  [16, 287],
  [18, 279],
  [20, 271],
  [22, 256],
  [26, 223],
  [30, 195],
  [34, 174],
  [38, 161],
  [42, 154],
  [46, 154],
  [48, 120],
  [50, 117],
  [52, 111],
  [54, 105],
  [56, 100],
  [58, 96],
  [60, 94],
  [62, 92],
  [63, 66],
  [64, 63],
  [70, 63],
];

/* counter: exact linear ramp measured at f10 / f22 / f34 / f46 */
const numValue = (f: number): number => {
  if (f < 8) {
    return 0;
  }
  if (f < 10) {
    return Math.round((15038 * (f - 8)) / 2);
  }
  return Math.round(15038 + 12531.4 * (f - 10));
};

const s1Headline = (f: number): string => {
  if (f < 4.6) {
    return '';
  }
  if (f < 47) {
    return String(numValue(f));
  }
  if (f < 66) {
    const n = Math.min(10, Math.floor(1 + ((f - 48) * 9) / 16));
    return `${n}million+`;
  }
  return '10million+';
};

/* camera rise of the huge dark planet sphere behind the cards */
const PLANET_CY: KF = [
  [10, 1800],
  [16, 1620],
  [24, 1420],
  [30, 1300],
  [38, 1160],
  [46, 1010],
  [52, 900],
  [58, 770],
  [64, 670],
  [70, 630],
];

/* ----- glass phone cards (bboxes traced from reference) ----- */
type CardDef = {
  id: string;
  ry: number;
  ar: number; // height / width
  keys: number[][]; // [frame, cx, cy, w, rot]
};

const CARD_DEFS: CardDef[] = [
  {
    /* hero card: lower right, descends then lifts off at the end */
    id: 'HERO',
    ry: -8,
    ar: 2.15,
    keys: [
      [-10, 506, 330, 178, 1],
      [0, 511, 686, 194, 0],
      [8, 514, 937, 208, -1],
      [16, 520, 1036, 230, -1],
      [24, 528, 1060, 249, -1],
      [32, 537, 1063, 260, -1],
      [40, 546, 1063, 261, -1],
      [48, 552, 1013, 261, -1],
      [52, 555, 870, 260, -1],
      [56, 559, 653, 259, -2],
      [62, 562, 300, 255, -3],
      [66, 565, -90, 250, -4],
    ],
  },
  {
    /* mid-left card: enters top-left, drifts down / grows */
    id: 'MID',
    ry: 10,
    ar: 1.95,
    keys: [
      [-6, 212, -80, 112, -3],
      [0, 209, 137, 118, -3],
      [8, 190, 300, 138, -3],
      [16, 203, 567, 156, -3],
      [24, 204, 704, 162, -3],
      [32, 185, 728, 210, -4],
      [40, 181, 747, 228, -4],
      [48, 172, 730, 230, -4],
      [56, 155, 685, 227, -5],
      [62, 132, 560, 222, -6],
      [66, 115, 380, 218, -7],
    ],
  },
  {
    /* small card drifting slowly downward at x ~208 */
    id: 'SMALL',
    ry: 8,
    ar: 1.68,
    keys: [
      [2, 213, 560, 104, -1],
      [8, 209, 681, 113, -1],
      [16, 209, 921, 112, -1],
      [24, 208, 1032, 113, -1],
      [32, 208, 1072, 112, -1],
      [40, 206, 1077, 113, -1],
      [48, 206, 1002, 113, -1],
      [56, 202, 800, 115, -2],
      [62, 198, 560, 118, -2],
      [66, 195, 380, 120, -2],
    ],
  },
  {
    /* upper-middle card that grows into the centre */
    id: 'UM',
    ry: -6,
    ar: 1.8,
    keys: [
      [8, 492, 250, 108, 2],
      [24, 470, 537, 117, 2],
      [32, 445, 620, 150, 1],
      [40, 430, 655, 185, 0],
      [48, 435, 620, 200, -1],
      [56, 470, 520, 200, -2],
      [62, 500, 380, 195, -3],
      [66, 515, 220, 190, -4],
    ],
  },
  {
    /* card exiting through the top edge right at the start */
    id: 'EXIT',
    ry: -6,
    ar: 1.75,
    keys: [
      [-6, 486, 240, 116, 3],
      [0, 475, 45, 118, 3],
      [8, 455, -140, 122, 4],
      [14, 440, -330, 125, 5],
    ],
  },
  {
    /* small card entering from the bottom right */
    id: 'BR',
    ry: -12,
    ar: 1.85,
    keys: [
      [14, 660, 1420, 120, 6],
      [22, 648, 1180, 132, 5],
      [32, 640, 1085, 138, 4],
      [42, 632, 1045, 142, 3],
      [52, 618, 950, 146, 2],
      [60, 600, 780, 148, 1],
      [66, 588, 560, 150, 0],
    ],
  },
  {
    /* background card drifting up on the left */
    id: 'BG',
    ry: 12,
    ar: 1.8,
    keys: [
      [18, 92, 1360, 118, -6],
      [28, 104, 1140, 122, -5],
      [38, 118, 960, 126, -5],
      [48, 128, 830, 128, -4],
      [58, 136, 660, 130, -4],
      [66, 142, 480, 132, -3],
    ],
  },
];

const CARD_VALUES = [
  '580090',
  '548617',
  '388977',
  '511489',
  '345309',
  '1197805',
  '535268',
  '572365',
  '421053',
  '195489',
];

const cardKeys = (c: CardDef, col: number): KF =>
  c.keys.map((k) => [k[0], k[col]] as [number, number]);

const PhoneCard: React.FC<{def: CardDef; f: number; idx: number}> = ({def, f, idx}) => {
  const fFirst = def.keys[0][0];
  const fLast = def.keys[def.keys.length - 1][0];
  if (f < fFirst || f > fLast) {
    return null;
  }
  const cx = kf(f, cardKeys(def, 1));
  const cy = kf(f, cardKeys(def, 2));
  const w = kf(f, cardKeys(def, 3));
  const rot = kf(f, cardKeys(def, 4));
  const h = w * def.ar;
  let value = CARD_VALUES[(Math.floor((f + idx * 2) / 6) + idx) % CARD_VALUES.length];
  if (def.id === 'HERO' && f < 7) {
    value = '0';
  }
  const rail = w * 0.115;
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: w,
        height: h,
        transform: `translate(${cx - w / 2}px, ${cy - h / 2}px) perspective(${w * 8}px) rotateY(${def.ry}deg) rotateZ(${rot}deg)`,
        transformOrigin: '50% 50%',
        borderRadius: w * 0.115,
        boxSizing: 'border-box',
        overflow: 'hidden',
        background:
          'linear-gradient(102deg, #f6f6f9 0%, #e0e0e5 4.5%, #bcbcc2 9.5%, #8a8a92 13%, #2c2c34 13.8%, #1a1a20 42%, #22222a 72%, #2a2a32 100%)',
        boxShadow: `0 0 ${w * 0.14}px rgba(222,222,238,0.32), 0 0 ${w * 0.42}px rgba(196,196,222,0.22), ${w * 0.05}px ${w * 0.08}px ${w * 0.2}px rgba(0,0,0,0.55)`,
      }}
    >
      {/* bright chrome rim (top / bottom / right), the wide left rail comes from the bg gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: w * 0.115,
          boxShadow: `inset 0 ${h * 0.011}px 0 rgba(255,255,255,0.85), inset 0 ${-h * 0.011}px 0 rgba(255,255,255,0.6), inset ${w * 0.012}px 0 0 rgba(255,255,255,0.42), inset ${-w * 0.012}px 0 0 rgba(255,255,255,0.3)`,
        }}
      />
      {/* glass gloss */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(118deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.01) 30%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.03) 74%, rgba(255,255,255,0.06) 100%)',
        }}
      />
      {/* bright "photo" screen */}
      <div
        style={{
          position: 'absolute',
          left: rail + w * 0.05,
          top: h * 0.055,
          width: w * 0.66,
          height: h * 0.28,
          borderRadius: w * 0.05,
          background:
            'linear-gradient(168deg, #e4e4e8 0%, #c6c6cc 26%, #96969c 52%, #d0d0d6 68%, #9c9ca2 86%, #c0c0c6 100%)',
          filter: `blur(${Math.max(0.6, w * 0.006)}px)`,
          boxShadow: `inset 0 ${-h * 0.012}px ${h * 0.035}px rgba(0,0,0,0.32), 0 0 ${w * 0.05}px rgba(255,255,255,0.18)`,
        }}
      />
      {/* glowing number */}
      <div
        style={{
          position: 'absolute',
          left: rail + w * 0.05,
          top: h * 0.45,
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: w * 0.135,
          lineHeight: 1,
          letterSpacing: -w * 0.005,
          color: '#f2f2f6',
          whiteSpace: 'nowrap',
          filter: `blur(${Math.max(0.3, w * 0.004)}px)`,
          textShadow: `0 0 ${w * 0.045}px rgba(255,255,255,0.85), 0 0 ${w * 0.11}px rgba(255,255,255,0.45)`,
        }}
      >
        {value}
      </div>
      <div
        style={{
          position: 'absolute',
          left: rail + w * 0.05,
          top: h * 0.56,
          fontFamily: FONT,
          fontWeight: 500,
          fontSize: w * 0.062,
          lineHeight: 1,
          letterSpacing: w * 0.004,
          color: '#d6d6dc',
          textShadow: `0 0 ${w * 0.03}px rgba(255,255,255,0.7)`,
        }}
      >
        Views
      </div>
      {/* bottom glass glow */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '16%',
          background: 'linear-gradient(0deg, rgba(226,226,236,0.3), rgba(226,226,236,0))',
        }}
      />
    </div>
  );
};

/* ----- white transition ball ----- */
const BALL_R: KF = [
  [59, 16],
  [60, 34],
  [61, 56],
  [62, 104],
  [63, 210],
  [64, 272],
  [65, 420],
  [66, 800],
  [67, 1200],
  [68, 2000],
];

export const S1: React.FC<{f: number}> = ({f}) => {
  const layerOpacity = kf(f, [
    [65.2, 1],
    [66.0, 0],
  ]);
  if (layerOpacity <= 0.001) {
    return null;
  }
  const [ox, oy] = orbPos(f);
  const planetCy = kf(f, PLANET_CY);
  const left = kf(f, LEFT_KF);
  const title = s1Headline(f);
  const isMillion = title.includes('million');
  const titleOp = ramp(f, 4.4, 6.2);
  const viewsOp = kf(f, [
    [4.8, 0],
    [7, 1],
  ]);
  const ballR = f < 59 ? 0 : kf(f, BALL_R);
  const whiteFull = kf(f, [
    [65.42, 0],
    [65.68, 0.4],
    [65.9, 0.85],
    [66, 1],
  ]);
  const haloOp = kf(f, [
    [59, 0],
    [60, 0.42],
    [61, 0.78],
    [62, 0.92],
    [63, 1],
    [64, 0.34],
    [65, 0.08],
  ]);
  const orbGlow = kf(f, [
    [0, 0.5],
    [12, 0.38],
    [30, 0.32],
    [46, 0.6],
    [56, 1],
    [62, 1],
  ]);
  const orbScale = kf(f, [
    [0, 0.8],
    [30, 0.8],
    [46, 1.1],
    [52, 1.6],
    [56, 2.2],
    [60, 2.8],
    [62, 3.2],
  ]);

  return (
    <AbsoluteFill
      style={{
        background: C.s1Bg,
        opacity: layerOpacity,
        overflow: 'hidden',
      }}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <radialGradient id="s1Sky" cx="30%" cy="42%" r="75%">
            <stop offset="0%" stopColor="#0f0f13" />
            <stop offset="55%" stopColor="#09090c" />
            <stop offset="100%" stopColor="#050507" />
          </radialGradient>
          <radialGradient id="s1OrbHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
            <stop offset="25%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="s1Planet" cx="46%" cy="2%" r="76%">
            <stop offset="0%" stopColor="#18181d" />
            <stop offset="14%" stopColor="#121216" />
            <stop offset="46%" stopColor="#0c0c0f" />
            <stop offset="100%" stopColor="#070709" />
          </radialGradient>
          <linearGradient id="s1Rim" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="30%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
          </linearGradient>
          <filter id="s1Blur2" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2" />
          </filter>
          <filter id="s1Blur8" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id="s1Blur40" x="-120%" y="-120%" width="340%" height="340%">
            <feGaussianBlur stdDeviation="58" />
          </filter>
        </defs>

        <rect width={W} height={H} fill="url(#s1Sky)" />

        {/* huge dark planet sphere rising behind the cards */}
        <g
          opacity={kf(f, [
            [12, 0],
            [20, 0.85],
            [30, 1],
          ])}
        >
          <circle cx={400} cy={planetCy} r={520} fill="url(#s1Planet)" />
          <circle cx={400} cy={planetCy} r={520} fill="none" stroke="url(#s1Rim)" strokeWidth={4} filter="url(#s1Blur2)" />
          <circle cx={400} cy={planetCy} r={523} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={18} filter="url(#s1Blur8)" />
        </g>

        {/* travelling glint orb halo */}
        <circle cx={ox} cy={oy} r={Math.max(28, orbGlow * 130)} fill="url(#s1OrbHalo)" />
      </svg>

      {/* headline */}
      <div
        style={{
          position: 'absolute',
          left,
          top: 312,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: isMillion ? 126 : 122,
          lineHeight: '120px',
          letterSpacing: -1,
          color: C.s1Title,
          whiteSpace: 'nowrap',
          opacity: titleOp,
          filter: 'blur(1.3px)',
          textShadow: '0 0 26px rgba(255,255,255,0.55), 0 0 9px rgba(255,255,255,0.45)',
        }}
      >
        {title}
      </div>
      <div
        style={{
          position: 'absolute',
          left: left + 7,
          top: 420,
          fontFamily: FONT,
          fontWeight: 400,
          fontSize: 52,
          lineHeight: '52px',
          letterSpacing: 0.5,
          color: C.s1Sub,
          whiteSpace: 'nowrap',
          opacity: viewsOp,
          filter: 'blur(0.8px)',
          textShadow: '0 0 14px rgba(255,255,255,0.55), 0 0 4px rgba(255,255,255,0.4)',
        }}
      >
        Views
      </div>

      {/* floating glass cards (smaller = further, drawn first) */}
      {CARD_DEFS.map((def, i) => ({def, i}))
        .sort((a, b) => a.def.keys[0][3] - b.def.keys[0][3])
        .map(({def, i}) => (
          <PhoneCard key={def.id} def={def} f={f} idx={i} />
        ))}

      {/* bright core of the glint orb (above the cards) + white transition ball */}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <radialGradient id="s1Core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="32%" stopColor="#ffffff" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={ox} cy={oy} r={54 * orbScale} fill="url(#s1Core)" opacity={orbGlow} />
        {ballR > 0 ? (
          <>
            <circle cx={190} cy={885} r={ballR * 2.4} fill="#ffffff" opacity={haloOp} filter="url(#s1Blur40)" />
            <circle cx={190} cy={885} r={ballR} fill="#ffffff" filter="url(#s1Blur8)" />
            <circle cx={190} cy={885} r={Math.max(0, ballR * 0.88)} fill="#ffffff" />
          </>
        ) : null}
      </svg>

      {/* full white takeover */}
      {whiteFull > 0.001 ? <AbsoluteFill style={{background: C.white, opacity: whiteFull}} /> : null}
    </AbsoluteFill>
  );
};
