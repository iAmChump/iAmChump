export const devices = [
  { name: 'Flashlight', bit: 1, on: 'On', off: 'Off' },
  { name: 'Cargo lift', bit: 2, on: 'Raised', off: 'Lowered' },
  { name: 'Vault door', bit: 4, on: 'Open', off: 'Closed' },
];

const cases = [
  { title: 'The missing beam', bit: 1, description: 'Find the flashlight signal. It changes with the flashlight and holds steady when the lift or vault moves.' },
  { title: 'Lift off', bit: 2, description: 'Find the cargo lift signal. It changes with the lift and holds steady when the flashlight or vault moves.' },
  { title: 'Behind the vault', bit: 4, description: 'Find the vault door signal. It changes with the vault door and holds steady when the flashlight or lift moves.' },
];

const integer = (random, limit) => Math.floor(random() * limit);

export function createCase(previousTitle, random = Math.random) {
  const choices = cases.filter(mission => mission.title !== previousTitle);
  const mission = choices[integer(random, choices.length)];
  const start = 0x1000 + 16 * integer(random, 1200);
  const decoys = Array.from({ length: 8 }, (_, bit) => bit).filter(bit => bit !== mission.bit);
  const signals = [mission.bit, ...decoys, ...Array.from({ length: 8 }, () => decoys[integer(random, decoys.length)])];
  for (let i = signals.length - 1; i > 0; i--) {
    const j = integer(random, i + 1);
    [signals[i], signals[j]] = [signals[j], signals[i]];
  }
  const rows = signals.map((mask, index) => ({
    address: '0x' + (start + index * 16).toString(16).toUpperCase(),
    mask,
    base: 8 + integer(random, 72),
    step: 1 + integer(random, 8),
  }));
  return { ...mission, rows, answer: rows.find(row => row.mask === mission.bit).address };
}

export function readValue(row, switches) {
  return row.base + (row.mask & switches) * row.step;
}

export function scan(rows, baseline, current, changed) {
  return rows.filter(row => (readValue(row, baseline) !== readValue(row, current)) === changed);
}
