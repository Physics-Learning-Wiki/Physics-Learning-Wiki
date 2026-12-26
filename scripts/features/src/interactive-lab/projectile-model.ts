/**
 * Pure projectile-motion model used by the interactive lab.
 *
 * Keeping the physics outside the DOM makes the widget easy to test and lets
 * future labs reuse the same derivation helpers without copying UI code.
 */

export interface ProjectileParameters {
  /** Initial speed, m/s. */
  speed: number;
  /** Launch angle above horizontal, degrees. */
  angle: number;
  /** Launch height above the ground, m. */
  height: number;
  /** Gravitational acceleration, m/s². */
  gravity: number;
}

export interface ProjectileSolution {
  vx: number;
  vy0: number;
  flightTime: number;
  range: number;
  maxHeight: number;
  apexTime: number;
  impactSpeed: number;
}

export interface Point {
  x: number;
  y: number;
}

export interface ProjectileRecord extends ProjectileParameters {
  id: string;
  createdAt: number;
  range: number;
  maxHeight: number;
  flightTime: number;
  points: Point[];
}

export interface GravityFit {
  gravity: number;
  r2: number;
  pointCount: number;
  recordCount: number;
}

export interface RangeGravityEstimate {
  mean: number;
  standardDeviation: number;
  count: number;
}

export interface AngleSample {
  angle: number;
  range: number;
}

export interface SymmetricAnglePair {
  low: AngleSample;
  high: AngleSample;
  difference: number;
}

export interface AngleComparison {
  speed: number;
  height: number;
  gravity: number;
  count: number;
  bestAngle: number;
  bestRange: number;
  optimumAngle: number;
  samples: AngleSample[];
  flatGround: boolean;
  symmetricPair: SymmetricAnglePair | null;
}

export interface RecordSummary {
  count: number;
  pointCount: number;
  fit: GravityFit | null;
  rangeGravity: RangeGravityEstimate | null;
  angleComparison: AngleComparison | null;
}

const DEG = Math.PI / 180;

export function solveProjectile(parameters: ProjectileParameters): ProjectileSolution {
  const { speed, angle, height, gravity } = parameters;
  const radians = angle * DEG;
  const vx = speed * Math.cos(radians);
  const vy0 = speed * Math.sin(radians);
  const discriminant = Math.max(0, vy0 * vy0 + 2 * gravity * height);
  const flightTime = (vy0 + Math.sqrt(discriminant)) / gravity;
  const range = vx * flightTime;
  const maxHeight = height + (vy0 * vy0) / (2 * gravity);
  const apexTime = vy0 / gravity;
  const impactSpeed = Math.hypot(vx, vy0 - gravity * flightTime);
  return { vx, vy0, flightTime, range, maxHeight, apexTime, impactSpeed };
}

export function positionAt(
  parameters: ProjectileParameters,
  solution: ProjectileSolution,
  time: number
): Point & {
  vx: number;
  vy: number;
} {
  const t = Math.max(0, Math.min(time, solution.flightTime));
  return {
    x: solution.vx * t,
    y: parameters.height + solution.vy0 * t - 0.5 * parameters.gravity * t * t,
    vx: solution.vx,
    vy: solution.vy0 - parameters.gravity * t
  };
}

export function sampleProjectile(parameters: ProjectileParameters, solution: ProjectileSolution, count = 121): Point[] {
  const points: Point[] = [];
  for (let index = 0; index < count; index += 1) {
    const time = (solution.flightTime * index) / (count - 1);
    const point = positionAt(parameters, solution, time);
    points.push({ x: point.x, y: Math.max(0, point.y) });
  }
  return points;
}

/** Rounded trajectory samples: `round` simulates a finite-precision measurement. */
export function measuredPoints(parameters: ProjectileParameters, solution: ProjectileSolution, round = 3): Point[] {
  return sampleProjectile(parameters, solution).map(point => ({
    x: Number(point.x.toFixed(round)),
    y: Number(point.y.toFixed(round))
  }));
}

/**
 * Invert the range equation numerically to recover g from a recorded shot.
 * This mirrors what a learner does when they use measured R, v0, θ and h.
 */
export function estimateGravityFromRange(
  record: Pick<ProjectileRecord, "speed" | "angle" | "height" | "range">
): number | null {
  const radians = record.angle * DEG;
  const vx = record.speed * Math.cos(radians);
  const vy0 = record.speed * Math.sin(radians);
  if (!(record.range > 0) || !(vx > 0)) return null;

  const rangeAt = (gravity: number): number => {
    const discriminant = Math.max(0, vy0 * vy0 + 2 * gravity * record.height);
    return (vx * (vy0 + Math.sqrt(discriminant))) / gravity;
  };

  let low = 0.05;
  let high = 200;
  if (rangeAt(low) < record.range || rangeAt(high) > record.range) return null;

  for (let index = 0; index < 80; index += 1) {
    const middle = (low + high) / 2;
    if (rangeAt(middle) > record.range) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

/**
 * Least-squares fit of g from sampled trajectory points.
 *
 * For each point, y = h + x tanθ − g x² / (2 v0² cos²θ), so the model is
 * v = g·u with u = x²/(2 v0² cos²θ). A fit through the origin needs no
 * intercept and gives a direct, explainable estimate.
 */
export function fitGravityFromRecords(records: ProjectileRecord[]): GravityFit | null {
  // A single slope only has meaning when all records share the same field.
  if (records.some(record => record.gravity !== records[0].gravity)) return null;
  let sumUU = 0;
  let sumUV = 0;
  let pointCount = 0;
  const values: number[] = [];

  for (const record of records) {
    const radians = record.angle * DEG;
    const cos = Math.cos(radians);
    const tan = Math.tan(radians);
    const denominator = 2 * record.speed * record.speed * cos * cos;
    if (!(denominator > 1e-9)) continue;
    for (const point of record.points) {
      if (!(point.x > 0.05)) continue;
      const u = (point.x * point.x) / denominator;
      const v = record.height + point.x * tan - point.y;
      if (!(u > 1e-12)) continue;
      sumUU += u * u;
      sumUV += u * v;
      values.push(v);
      pointCount += 1;
    }
  }

  if (pointCount < 3 || !(sumUU > 1e-12)) return null;
  const gravity = sumUV / sumUU;
  if (!(gravity > 0)) return null;

  let sumSquaredError = 0;
  let sumSquaredTotal = 0;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  let cursor = 0;
  for (const record of records) {
    const radians = record.angle * DEG;
    const cos = Math.cos(radians);
    const tan = Math.tan(radians);
    const denominator = 2 * record.speed * record.speed * cos * cos;
    if (!(denominator > 1e-9)) continue;
    for (const point of record.points) {
      if (!(point.x > 0.05)) continue;
      const u = (point.x * point.x) / denominator;
      if (!(u > 1e-12)) continue;
      const predicted = gravity * u;
      const actual = values[cursor];
      cursor += 1;
      sumSquaredError += (actual - predicted) ** 2;
      sumSquaredTotal += (actual - mean) ** 2;
    }
  }

  const r2 = sumSquaredTotal > 1e-12 ? 1 - sumSquaredError / sumSquaredTotal : 1;
  return {
    gravity,
    r2: Math.max(0, Math.min(1, r2)),
    pointCount,
    recordCount: records.length
  };
}

function meanAndDeviation(values: number[]): RangeGravityEstimate {
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
  return { mean, standardDeviation: Math.sqrt(variance), count: values.length };
}

function optimalAngle(speed: number, height: number, gravity: number): number {
  return Math.atan(speed / Math.sqrt(speed * speed + 2 * gravity * height)) / DEG;
}

function compareAngles(records: ProjectileRecord[]): AngleComparison | null {
  const groups = new Map<string, ProjectileRecord[]>();
  for (const record of records) {
    const key = [record.speed.toFixed(2), record.height.toFixed(2), record.gravity.toFixed(2)].join("|");
    const group = groups.get(key);
    if (group) group.push(record);
    else groups.set(key, [record]);
  }

  let best: AngleComparison | null = null;
  for (const group of groups.values()) {
    const angles = new Set(group.map(record => record.angle.toFixed(1)));
    if (angles.size < 3) continue;
    const sorted = [...group].sort((left, right) => right.range - left.range || left.angle - right.angle);
    const winner = sorted[0];
    const samples: AngleSample[] = [...group]
      .sort((left, right) => left.angle - right.angle)
      .map(record => ({ angle: record.angle, range: record.range }));
    const flatGround = Math.abs(winner.height) < 0.05;
    let symmetricPair: SymmetricAnglePair | null = null;
    if (flatGround) {
      for (const low of samples) {
        for (const high of samples) {
          if (low.angle >= high.angle || Math.abs(low.angle + high.angle - 90) > 0.5) continue;
          const difference = Math.abs(low.range - high.range);
          if (!symmetricPair || difference < symmetricPair.difference) {
            symmetricPair = { low, high, difference };
          }
        }
      }
    }
    const candidate: AngleComparison = {
      speed: winner.speed,
      height: winner.height,
      gravity: winner.gravity,
      count: group.length,
      bestAngle: winner.angle,
      bestRange: winner.range,
      optimumAngle: optimalAngle(winner.speed, winner.height, winner.gravity),
      samples,
      flatGround,
      symmetricPair
    };
    if (
      !best ||
      candidate.count > best.count ||
      (candidate.count === best.count && candidate.bestRange < best.bestRange)
    ) {
      best = candidate;
    }
  }
  return best;
}

export function summarizeRecords(records: ProjectileRecord[]): RecordSummary {
  if (!records.length) {
    return { count: 0, pointCount: 0, fit: null, rangeGravity: null, angleComparison: null };
  }

  const sameField = records.every(record => record.gravity === records[0].gravity);
  const gravityEstimates = (sameField ? records : [])
    .map(record => estimateGravityFromRange(record))
    .filter((value): value is number => value !== null);
  const fit = fitGravityFromRecords(records);
  return {
    count: records.length,
    pointCount: records.reduce((sum, record) => sum + record.points.length, 0),
    fit,
    rangeGravity: gravityEstimates.length ? meanAndDeviation(gravityEstimates) : null,
    angleComparison: compareAngles(records)
  };
}

export function isProjectileRecord(value: unknown): value is ProjectileRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<ProjectileRecord>;
  const numbers = [
    record.speed,
    record.angle,
    record.height,
    record.gravity,
    record.range,
    record.maxHeight,
    record.flightTime
  ];
  if (numbers.some(item => typeof item !== "number" || !Number.isFinite(item))) return false;
  if (typeof record.id !== "string" || !record.id) return false;
  if (typeof record.createdAt !== "number" || !Number.isFinite(record.createdAt)) return false;
  if (!Array.isArray(record.points)) return false;
  return record.points.every(point => {
    if (!point || typeof point !== "object") return false;
    const candidate = point as Partial<Point>;
    return (
      typeof candidate.x === "number" &&
      typeof candidate.y === "number" &&
      Number.isFinite(candidate.x) &&
      Number.isFinite(candidate.y)
    );
  });
}
