// The three lessons use the same numerical examples as their static counterparts.
// SI internally for RLC. The optical readouts convert mm, nm and m explicitly.
export function seriesRLC(resistance: number) {
  const inductance = 0.1;
  const capacitance = 10e-6;
  const omega0 = 1 / Math.sqrt(inductance * capacitance);
  const decay = resistance / (2 * inductance);
  if (!(decay > 0 && decay < omega0)) throw new RangeError("Only underdamped RLC responses are defined here");
  const omegaD = Math.sqrt(omega0 ** 2 - decay ** 2);
  const center = Math.hypot(omega0, decay);
  const peakMs = (1000 * Math.PI) / omegaD;
  function voltage(ms: number) {
    const t = ms / 1000;
    const phase = omegaD * t;
    return 5 * (1 - Math.exp(-decay * t) * (Math.cos(phase) + (decay / omegaD) * Math.sin(phase)));
  }
  function normalizedPower(omega: number) {
    if (omega === 0) return 0;
    const reactance = omega * inductance - 1 / (omega * capacitance);
    return resistance ** 2 / (resistance ** 2 + reactance ** 2);
  }
  return {
    voltage,
    normalizedPower,
    omega0,
    decay,
    peakMs,
    peak: voltage(peakMs),
    low: center - decay,
    high: center + decay,
    bandwidth: 2 * decay,
    maxWatts: 2 ** 2 / resistance // Steady-state source is 2.00 V RMS, unlike the 5 V step.
  };
}

export function doubleSlit(dMm: number, lambdaNm: number, distanceM: number, yMm: number) {
  if (!(dMm > 0 && lambdaNm > 0 && distanceM > 0))
    throw new RangeError("Positive spacing, wavelength and distance required");
  const spacingMm = (lambdaNm * distanceM) / (1000 * dMm);
  const differenceNm = (1000 * dMm * yMm) / distanceM;
  const intensityAt = (posMm: number) => Math.cos((Math.PI * posMm) / spacingMm) ** 2;
  return { spacingMm, differenceNm, phasePi: (2 * differenceNm) / lambdaNm, intensityAt, intensity: intensityAt(yMm) };
}

export const LIQUID_END = 1;
export const GAS_END = 9;

export function coexistence(volume: number) {
  if (!(volume >= LIQUID_END && volume <= GAS_END)) throw new RangeError("Volume outside the coexistence segment");
  const gas = (volume - LIQUID_END) / (GAS_END - LIQUID_END);
  const gasLitres = gas * GAS_END;
  const liquidLitres = (1 - gas) * LIQUID_END;
  return { gas, liquid: 1 - gas, gasLitres, liquidLitres, gasVolumeFraction: gasLitres / volume };
}
