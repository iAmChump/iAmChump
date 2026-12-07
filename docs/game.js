import { createCase, devices, readValue, scan } from './scanner.js';

const el = id => document.getElementById(id);
let mission;
let rows;
let scene;
let baseline;
let history;
let picked;
let started;
let finished;

const sceneButtons = devices.map(device => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'switch';
  const name = document.createElement('span');
  name.textContent = device.name;
  const state = document.createElement('span');
  button.append(name, state);
  button.addEventListener('click', () => {
    startTimer();
    scene ^= device.bit;
    updateScene();
    updateRows();
    announce(scene === baseline ? 'Scene matches the snapshot.' : 'Scene changed. Scan against the snapshot.');
  });
  el('switches').append(button);
  return { button, state };
});

function timeLabel(ms) {
  const seconds = Math.floor(ms / 1000);
  const pad = value => String(value).padStart(2, '0');
  return pad(Math.floor(seconds / 60)) + ':' + pad(seconds % 60);
}

function startTimer() {
  started ??= performance.now();
}

setInterval(() => {
  if (started !== null && !finished) el('timer').textContent = timeLabel(performance.now() - started);
}, 250);

function announce(message, tone = '') {
  el('status').textContent = message;
  el('status').dataset.tone = tone;
}

function updateScene() {
  sceneButtons.forEach(({ button, state }, index) => {
    const device = devices[index];
    const active = Boolean(scene & device.bit);
    button.setAttribute('aria-pressed', String(active));
    state.textContent = active ? device.on : device.off;
    button.disabled = finished;
  });
}

function selectAddress(address) {
  picked = address;
  for (const button of el('rows').querySelectorAll('button')) {
    const active = button.dataset.address === picked;
    button.setAttribute('aria-pressed', String(active));
    button.closest('tr').classList.toggle('selected', active);
  }
  el('verify').disabled = finished;
  announce('Address selected. Verify it when you’re ready.');
}

function updateRows() {
  el('hits').textContent = rows.length + (rows.length === 1 ? ' candidate' : ' candidates');
  el('snapshot').textContent = finished ? 'Signal confirmed.' : scene === baseline
    ? 'Snapshot up to date. Toggle a switch to scan.'
    : 'Scene differs from snapshot.';
  el('changed').disabled = el('unchanged').disabled = finished || scene === baseline || rows.length === 0;
  el('undo').disabled = finished || history.length === 0;
  el('verify').disabled = finished || !picked;
  const list = el('rows');
  list.replaceChildren();
  if (!rows.length) {
    const line = list.insertRow();
    const cell = line.insertCell();
    cell.colSpan = 4;
    cell.className = 'empty';
    cell.textContent = 'No candidates. Undo the last scan or reset the case.';
    return;
  }

  for (const row of rows) {
    const line = list.insertRow();
    const before = readValue(row, baseline);
    const current = readValue(row, scene);
    const different = before !== current;
    const address = document.createElement('button');
    address.type = 'button';
    address.className = 'address';
    address.dataset.address = row.address;
    address.textContent = row.address;
    address.setAttribute('aria-pressed', String(picked === row.address));
    address.disabled = finished;
    address.addEventListener('click', () => selectAddress(row.address));
    line.classList.toggle('selected', picked === row.address);
    line.insertCell().append(address);
    line.insertCell().textContent = before;
    line.insertCell().textContent = current;
    const signal = line.insertCell();
    signal.className = different ? 'change changed' : 'change';
    signal.textContent = different ? 'Changed' : 'Steady';
  }
}

function applyScan(changed) {
  startTimer();
  history.push({ rows, baseline });
  rows = scan(rows, baseline, scene, changed);
  baseline = scene;
  picked = null;
  updateRows();
  announce(rows.length === 0 ? 'No candidates survived this scan. Undo to try the other filter.' :
    (changed ? 'Changed' : 'Unchanged') + ' scan complete. ' + rows.length + ' left.');
}

function resetCase() {
  rows = mission.rows;
  scene = baseline = 0;
  history = [];
  picked = started = null;
  finished = false;
  el('timer').textContent = '00:00';
  el('case-title').textContent = mission.title;
  el('case-description').textContent = mission.description;
  updateScene();
  updateRows();
  announce('Ready. Toggle the target switch to start.');
}

el('changed').addEventListener('click', () => applyScan(true));
el('unchanged').addEventListener('click', () => applyScan(false));
el('undo').addEventListener('click', () => {
  ({ rows, baseline } = history.pop());
  picked = null;
  updateRows();
  announce('Last scan undone. Scene switches kept their current positions.');
});
el('verify').addEventListener('click', () => {
  startTimer();
  if (picked !== mission.answer) {
    announce(picked + ' belongs to another signal. Scan again or select a different address.', 'wrong');
    return;
  }
  finished = true;
  const time = timeLabel(performance.now() - started);
  el('timer').textContent = time;
  updateRows();
  updateScene();
  announce('Case closed. ' + picked + ' confirmed in ' + time + ' using ' + history.length +
    (history.length === 1 ? ' scan.' : ' scans.'), 'solved');
});
el('new-case').addEventListener('click', () => {
  mission = createCase(mission.title);
  resetCase();
});
el('reset').addEventListener('click', resetCase);

mission = createCase();
resetCase();
