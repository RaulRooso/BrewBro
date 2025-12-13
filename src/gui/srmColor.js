// -------- SRM ARVUTUS --------

function calculateMCU(weightLb, lovibond, volumeGal) {
  return (weightLb * lovibond) / volumeGal;
}

function calculateSRM(grainBill, volumeGal) {
  let totalMCU = 0;

  for (let grain of grainBill) {
    totalMCU += calculateMCU(
      grain.weightLb,
      grain.lovibond,
      volumeGal
    );
  }

  return 1.4922 * Math.pow(totalMCU, 0.6859);
}

// -------- SRM → VÄRV --------

function srmToHex(srm) {
  srm = Math.min(Math.max(srm, 0), 50);

  const r = Math.round(255 * Math.exp(-0.1 * srm));
  const g = Math.round(255 * Math.exp(-0.15 * srm));
  const b = Math.round(255 * Math.exp(-0.3 * srm));

  return (
    "#" +
    [r, g, b].map(v => v.toString(16).padStart(2, "0")).join("")
  );
}
