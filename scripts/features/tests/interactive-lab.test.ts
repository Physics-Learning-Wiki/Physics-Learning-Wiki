import assert from "node:assert/strict";
import test from "node:test";

import {
  estimateGravityFromRange,
  fitGravityFromRecords,
  isProjectileRecord,
  measuredPoints,
  positionAt,
  solveProjectile,
  summarizeRecords,
  type ProjectileParameters,
  type ProjectileRecord
} from "../src/interactive-lab/projectile-model.js";

const EARTH: ProjectileParameters = { speed: 20, angle: 45, height: 0, gravity: 9.8 };

function makeRecord(parameters: ProjectileParameters, id = "shot"): ProjectileRecord {
  const solution = solveProjectile(parameters);
  return {
    ...parameters,
    id,
    createdAt: 0,
    range: solution.range,
    maxHeight: solution.maxHeight,
    flightTime: solution.flightTime,
    points: measuredPoints(parameters, solution)
  };
}

test("flat-ground projectile matches closed-form range, apex and flight time", () => {
  const solution = solveProjectile(EARTH);
  assert.ok(Math.abs(solution.flightTime - (2 * 20 * Math.sin(Math.PI / 4)) / 9.8) < 1e-9);
  assert.ok(Math.abs(solution.range - (20 * 20) / 9.8) < 1e-9);
  assert.ok(Math.abs(solution.maxHeight - 10.204081632653061) < 1e-9);
  assert.ok(Math.abs(solution.impactSpeed - 20) < 1e-9);

  const halfway = positionAt(EARTH, solution, solution.flightTime / 2);
  assert.ok(Math.abs(halfway.y - solution.maxHeight) < 1e-9);
});

test("launch height extends flight time and range for horizontal throws", () => {
  const parameters: ProjectileParameters = { speed: 12, angle: 0, height: 20, gravity: 9.8 };
  const solution = solveProjectile(parameters);
  const expectedTime = Math.sqrt((2 * 20) / 9.8);
  assert.ok(Math.abs(solution.flightTime - expectedTime) < 1e-9);
  assert.ok(Math.abs(solution.range - 12 * expectedTime) < 1e-9);
  assert.ok(Math.abs(solution.maxHeight - 20) < 1e-9);
});

test("range inversion recovers gravity for flat and elevated launches", () => {
  for (const parameters of [
    EARTH,
    { speed: 30, angle: 25, height: 12, gravity: 9.8 },
    { speed: 8, angle: 70, height: 3, gravity: 1.62 }
  ]) {
    const record = makeRecord(parameters);
    const estimate = estimateGravityFromRange(record);
    assert.ok(estimate !== null);
    assert.ok(Math.abs(estimate - parameters.gravity) < 1e-4, `g=${estimate} for angle ${parameters.angle}`);
  }
  assert.equal(estimateGravityFromRange({ speed: 10, angle: 30, height: 0, range: -1 }), null);
});

test("trajectory fit recovers gravity from rounded sample points", () => {
  const records = [makeRecord(EARTH, "a"), makeRecord({ speed: 14, angle: 60, height: 5, gravity: 9.8 }, "b")];
  const fit = fitGravityFromRecords(records);
  assert.ok(fit !== null);
  assert.ok(Math.abs(fit.gravity - 9.8) < 0.02, `fitted g=${fit.gravity}`);
  assert.ok(fit.r2 > 0.999);
  assert.ok(fit.pointCount > 200);
  assert.equal(fit.recordCount, 2);
});

test("record summary compares angles and reports the flat-ground optimum", () => {
  const records = [30, 45, 60].map((angle, index) =>
    makeRecord({ speed: 20, angle, height: 0, gravity: 9.8 }, `angle-${index}`)
  );
  const summary = summarizeRecords(records);
  assert.equal(summary.count, 3);
  assert.ok(summary.rangeGravity !== null);
  assert.ok(Math.abs(summary.rangeGravity.mean - 9.8) < 1e-4);
  assert.ok(summary.angleComparison !== null);
  assert.equal(summary.angleComparison.bestAngle, 45);
  assert.ok(Math.abs(summary.angleComparison.optimumAngle - 45) < 1e-6);
  assert.equal(summary.angleComparison.flatGround, true);
  assert.equal(summary.angleComparison.samples.length, 3);
  assert.ok(summary.angleComparison.symmetricPair !== null);
  assert.equal(summary.angleComparison.symmetricPair.low.angle, 30);
  assert.equal(summary.angleComparison.symmetricPair.high.angle, 60);
  assert.ok(summary.angleComparison.symmetricPair.difference < 1e-9);
});

test("elevated launches shift the optimal angle below 45 degrees", () => {
  const records = [30, 40, 50].map((angle, index) =>
    makeRecord({ speed: 20, angle, height: 15, gravity: 9.8 }, `elevated-${index}`)
  );
  const summary = summarizeRecords(records);
  assert.ok(summary.angleComparison !== null);
  assert.ok(summary.angleComparison.optimumAngle < 41);
  assert.equal(summary.angleComparison.bestAngle, 40);
  assert.equal(summary.angleComparison.flatGround, false);
  assert.equal(summary.angleComparison.symmetricPair, null);
});

test("empty and malformed input is handled defensively", () => {
  assert.deepEqual(summarizeRecords([]), {
    count: 0,
    pointCount: 0,
    fit: null,
    rangeGravity: null,
    angleComparison: null
  });
  assert.equal(isProjectileRecord(null), false);
  assert.equal(isProjectileRecord({ id: "x", createdAt: 0 }), false);
  assert.equal(isProjectileRecord({ ...makeRecord(EARTH), points: [{ x: "1", y: 2 }] }), false);
  assert.equal(isProjectileRecord(makeRecord(EARTH)), true);
});
