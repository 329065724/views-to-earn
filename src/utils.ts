export type KF = [number, number][];

export const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Piecewise-linear keyframe lookup (frames, values). Clamps outside range. */
export const kf = (f: number, keys: KF): number => {
  if (f <= keys[0][0]) {
    return keys[0][1];
  }
  for (let i = 1; i < keys.length; i++) {
    if (f <= keys[i][0]) {
      const [f0, v0] = keys[i - 1];
      const [f1, v1] = keys[i];
      const t = (f - f0) / (f1 - f0 || 1);
      return v0 + (v1 - v0) * t;
    }
  }
  return keys[keys.length - 1][1];
};

/** 0..1 ramp between frames a and b. */
export const ramp = (f: number, a: number, b: number): number =>
  clamp01((f - a) / (b - a || 1));

/** 3-arg lerp keyframes */
export type KF3 = [number, number, number][];
export const kf3 = (f: number, keys: KF3): [number, number] => {
  if (f <= keys[0][0]) {
    return [keys[0][1], keys[0][2]];
  }
  for (let i = 1; i < keys.length; i++) {
    if (f <= keys[i][0]) {
      const [f0, a0, b0] = keys[i - 1];
      const [f1, a1, b1] = keys[i];
      const t = (f - f0) / (f1 - f0 || 1);
      return [a0 + (a1 - a0) * t, b0 + (b1 - b0) * t];
    }
  }
  const last = keys[keys.length - 1];
  return [last[1], last[2]];
};

/** Deterministic pseudo-random 0..1 from an integer seed. */
export const rand = (seed: number): number => {
  let t = (seed * 2654435761) >>> 0;
  t = (t + 0x6d2b79f5) >>> 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export const rad = (deg: number): number => (deg * Math.PI) / 180;