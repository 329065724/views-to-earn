import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT, H, W} from './theme';
import {KF, kf, ramp} from './utils';

/* ------------------------------------------------------------------ */
/*  S1 (frames 0..70): dark scene — glass phone cards + big counter    */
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

/* headline left x (digits left edge) */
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

const NUM_ANCHORS: KF = [
  [9, 0],
  [10, 15038],
  [12, 45113],
  [14, 67569],
  [16, 90126],
  [18, 115000],
  [20, 140000],
  [22, 165414],
  [24, 195489],
  [26, 218045],
  [28, 240602],
  [30, 270677],
  [32, 293233],
  [34, 315789],
  [36, 345865],
  [38, 368421],
  [40, 390977],
  [42, 421053],
  [44, 443609],
  [46, 466165],
];

const s1Headline = (f: number): string => {
  if (f < 4.6) {
    return '';
  }
  if (f < 7) {
    return '0';
  }
  if (f < 47) {
    if (f < 9.5) {
      return '0';
    }
    return String(Math.round(kf(f, NUM_ANCHORS)));
  }
  if (f < 62) {
    const n = Math.min(8, Math.floor((f - 48) / 2) + 1);
    return `${n}million+`;
  }
  if (f < 63) {
    return '9million+';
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

/* ----- glass phone cards ----- */
type CardDef = {
  id: string;
  ry: number;
  w0: number;
  keys: number[][]; // [frame, cx, cy, w, rot]
};

const CARD_DEFS: CardDef[] = [
  {
    id: 'A',
    ry: 24,
    w0: 100,
    keys: [
      [-4, 276, 860, 100, -2],
      [0, 258, 505, 100, -6],
      [4, 240, 328, 100, -8],
      [8, 222, 150, 102, -10],
      [14, 206, 60, 102, -10],
      [16, 196, -170, 102, -10],
    ],
  },
  {
    id: 'A2',
    ry: 22,
    w0: 94,
    keys: [
      [10, 140, 1330, 92, -6],
      [16, 188, 920, 94, -6],
      [22, 182, 700, 96, -5],
      [28, 174, 560, 98, -4],
      [34, 150, 360, 100, -3],
      [38, 130, 180, 104, -2],
    ],
  },
  {
    id: 'B',
    ry: 22,
    w0: 56,
    keys: [
      [3, 88, 30, 56, -8],
      [8, 230, 335, 46, -4],
      [12, 332, 560, 72, 0],
      [16, 476, 790, 108, 2],
      [20, 530, 965, 88, 3],
      [26, 562, 1185, 64, 4],
      [30, 585, 1360, 54, 4],
    ],
  },
  {
    id: 'C',
    ry: -20,
    w0: 70,
    keys: [
      [2, 750, 640, 68, 4],
      [8, 602, 485, 96, 6],
      [12, 574, 740, 112, 5],
      [16, 520, 1080, 196, 2],
      [20, 505, 1430, 266, 0],
    ],
  },
  {
    id: 'D',
    ry: -22,
    w0: 72,
    keys: [
      [4, 700, 20, 72, 2],
      [8, 630, 25, 72, 2],
      [12, 540, 185, 64, 0],
      [16, 470, 360, 58, -2],
      [22, 420, 235, 72, -2],
      [28, 360, 90, 86, -2],
      [34, 320, -50, 96, -2],
    ],
  },
  {
    id: 'L',
    ry: 22,
    w0: 86,
    keys: [
      [9, 110, 1320, 84, -4],
      [16, 214, 1105, 86, -4],
      [24, 206, 930, 90, -4],
      [32, 198, 720, 94, -3],
      [38, 186, 540, 96, -3],
      [42, 182, 400, 96, -3],
      [45, 178, 90, 98, -2],
      [47, 170, -150, 100, -2],
      [49, 166, -340, 100, -2],
    ],
  },
  {
    id: 'E',
    ry: 20,
    w0: 216,
    keys: [
      [22, 720, 1330, 190, 10],
      [28, 672, 1210, 214, 9],
      [34, 628, 1110, 236, 8],
      [40, 592, 1060, 252, 7],
      [46, 556, 1035, 264, 5],
      [50, 534, 952, 266, 4],
      [52, 524, 930, 266, 3],
      [54, 532, 800, 266, 2],
      [58, 516, 560, 266, -2],
      [61, 548, 260, 262, -6],
      [63, 582, 30, 260, -10],
      [65, 600, -170, 258, -12],
    ],
  },
  {
    id: 'F',
    ry: 20,
    w0: 118,
    keys: [
      [20, 110, 1340, 112, -5],
      [28, 150, 1040, 122, -5],
      [38, 190, 840, 140, -4],
      [46, 216, 670, 160, -3],
      [52, 212, 300, 152, -2],
      [58, 202, 140, 132, -1],
      [62, 190, -50, 124, 0],
    ],
  },
  {
    id: 'G',
    ry: 18,
    w0: 104,
    keys: [
      [28, 470, 1310, 106, 2],
      [36, 464, 960, 118, 2],
      [42, 468, 760, 126, 1],
      [46, 470, 610, 128, 1],
      [52, 452, 300, 126, 1],
      [56, 452, 150, 124, 1],
      [60, 455, 10, 122, 0],
    ],
  },
  {
    id: 'H',
    ry: 18,
    w0: 90,
    keys: [
      [34, 150, 1300, 88, -4],
      [40, 178, 1170, 90, -4],
      [46, 205, 1040, 92, -4],
      [52, 196, 780, 96, -3],
      [56, 186, 570, 102, -3],
      [58, 188, 330, 98, -2],
      [61, 196, 90, 98, -2],
      [63, 204, -120, 98, -2],
    ],
  },
  {
    id: 'Q',
    ry: 16,
    w0: 150,
    keys: [
      [54, 760, -80, 150, -6],
      [58, 706, 20, 168, -10],
      [62, 630, 70, 255, -18],
      [65, 590, 4, 270, -22],
    ],
  },
  {
    id: 'S',
    ry: 16,
    w0: 64,
    keys: [
      [54, 554, -90, 64, 2],
      [57, 556, 90, 66, 2],
      [60, 558, 260, 70, 2],
      [62, 560, 380, 74, 1],
      [64, 561, 480, 76, 1],
      [67, 562, 620, 78, 1],
    ],
  },
];

const CARD_VALUES = [
  '30120',
  '613017',
  '453263',
  '591303',
  '511985',
  '556766',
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
  const h = w * 1.78;
  let value = CARD_VALUES[(Math.floor((f + idx * 2) / 6) + idx) % CARD_VALUES.length];
  if (def.id === 'B' && f < 13) {
    value = '0';
  }
  const edge = Math.max(1.2, w * 0.01);
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: w,
        height: h,
        transform: `translate(${cx - w / 2}px, ${cy - h / 2}px) perspective(${w * 9}px) rotateY(${def.ry * 0.85}deg) rotateZ(${rot}deg)`,
        transformOrigin: '50% 50%',
        borderRadius: w * 0.11,
        background:
          'linear-gradient(160deg, #3c3c46 0%, #22222a 36%, #131318 100%)',
        border: `${edge}px solid rgba(232,232,242,0.42)`,
        boxSizing: 'border-box',
        overflow: 'hidden',
        boxShadow: `0 0 ${w * 0.1}px rgba(214,214,228,0.16), 0 0 ${w * 0.22}px rgba(190,190,215,0.18), inset 0 0 ${w * 0.05}px rgba(220,220,232,0.12), ${-w * 0.02}px 0 0 rgba(238,238,248,0.5), ${-w * 0.045}px 0 0 rgba(38,38,46,0.9), ${w * 0.05}px ${w * 0.08}px ${w * 0.18}px rgba(0,0,0,0.55)`,
      }}
    >
      {/* glass gloss */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(118deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.01) 28%, rgba(255,255,255,0) 46%, rgba(255,255,255,0.02) 70%, rgba(255,255,255,0.05) 100%)',
        }}
      />
      {/* thumbnail placeholder */}
      <div
        style={{
          position: 'absolute',
          left: '9%',
          top: '8.5%',
          width: '82%',
          height: '39%',
          borderRadius: w * 0.055,
          background:
            'radial-gradient(64% 80% at 28% 24%, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.1) 42%, rgba(255,255,255,0) 72%), linear-gradient(135deg, #cfcfd3 0%, #8e8e92 30%, #5e5e62 58%, #9a9a9e 80%, #6a6a6e 100%)',
          filter: 'blur(0.8px)',
          boxShadow: `inset 0 ${-w * 0.02}px ${w * 0.05}px rgba(0,0,0,0.45)`,
        }}
      />
      {/* number */}
      <div
        style={{
          position: 'absolute',
          left: '8.5%',
          top: '54%',
          width: '86%',
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: w * 0.142,
          lineHeight: 1,
          letterSpacing: -w * 0.006,
          color: '#ececf0',
          whiteSpace: 'nowrap',
          filter: 'blur(0.4px)',
          textShadow: '0 0 7px rgba(255,255,255,0.35)',
        }}
      >
        {value}
      </div>
      <div
        style={{
          position: 'absolute',
          left: '8.5%',
          top: '54%',
          marginTop: w * 0.168,
          fontFamily: FONT,
          fontWeight: 400,
          fontSize: w * 0.06,
          lineHeight: 1,
          letterSpacing: w * 0.004,
          color: '#b8b8be',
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
          height: '15%',
          background: 'linear-gradient(0deg, rgba(220,220,228,0.22), rgba(220,220,228,0))',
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
          top: 308,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: isMillion ? 126 : 121,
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
          top: 414,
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
        .sort((a, b) => a.def.w0 - b.def.w0)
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