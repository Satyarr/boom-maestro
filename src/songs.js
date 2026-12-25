// Five tunes, written as notes and played live by the sound engine, and the sparks that go with them.
// Tunes: one character per sixteenth, each a step on the song's own scale. '.' is a rest.
const P = { major: [0, 2, 4, 7, 9], minor: [0, 3, 5, 7, 10], harm: [0, 2, 3, 7, 8] }, IDX = '0123456789abcdef';
export const SONGS = [
  { id: 'lanterns', name: 'Paper Lanterns', mood: 'Slow and warm', bpm: 92, root: 62, scale: 'major', voice: 'koto', colour: '#ff8a4a', kick: 'x.......x.......', snare: '....h.......h...', bass: 'x.....x.x.......', arp: 1,
    A: ['5...7...6...5...', '4...3.......3.4.', '5...4.3.4...5...', '3...........0.1.', '3...4...5...7...', '6...5.......5.6.', '7...6.5.4...3...', '5...............'], B: ['8...7.6.5...6...', '7...5.......5.6.', '7...8.7.6...4...', '5...........5.6.', '8...a...9...8...', '7...6.......6.7.', '8.7.6.5.4...6...', '5...............'], ca: [0, 9, 5, 7, 0, 9, 7, 0], cb: [5, 0, 7, 9, 5, 9, 7, 0] },
  { id: 'market', name: 'River Market', mood: 'Bouncy', bpm: 112, root: 67, scale: 'major', voice: 'bell', colour: '#ffc04a', kick: 'x...x...x...x...', snare: '....c.......c..c', bass: 'x..x..x.x..x..x.', arp: 2,
    A: ['5.5.7.5.4...3.4.', '5.5.7.8.7.......', '8.8.7.5.7...5.4.', '3.4.5.4.3.......', '5.5.7.5.4...3.4.', '5.7.8.a.8.......', 'a.8.7.5.7.5.4.3.', '5...5...5.......'], B: ['7...7.8.a...8...', '7.5.7...4.......', '5...5.7.8...7.5.', '4.3.4...5.......', '7...7.8.a...c...', 'a.8.a...7.......', '8.7.5.4.5.7.8.7.', '5...5...5.......'], ca: [0, 0, 5, 7, 0, 5, 7, 0], cb: [5, 0, 9, 7, 5, 0, 7, 0] },
  { id: 'koi', name: 'Koi Run', mood: 'Quick on your feet', bpm: 126, root: 57, up: 12, scale: 'minor', voice: 'koto', colour: '#35c8ff', kick: 'x...x...x...x.x.', snare: '....s.......s...', bass: 'x.x...x.x.x...x.', arp: 2,
    A: ['5..5..7.8...7.5.', '4..4..5.7.......', '5..5..7.8...a.8.', '7.5.4.5.........', '5..5..7.8...7.5.', '4..4..5.7...5.4.', '3..3..4.5...7.5.', '4.3.2.3.........'], B: ['a...8.7.8...7.5.', '7...5.4.5.......', 'a...8.7.8.a.b.a.', '8.7.5.7.8.......', 'a..a..8.7..7..5.', '8..8..7.5..5..4.', '3.4.5.7.8.7.5.4.', '5...5...........'], ca: [0, 8, 3, 10, 0, 8, 5, 7], cb: [8, 10, 3, 0, 8, 10, 7, 0] },
  { id: 'thunder', name: 'Thunder Drums', mood: 'All about the drums', bpm: 138, root: 64, scale: 'minor', voice: 'lead', colour: '#a56bff', kick: 'x..x..x.x..x..x.', snare: 't.t.s..tt.t.s.tt', bass: 'x..x..x.x..x..x.', arp: 0,
    A: ['5..5..5.7...5...', '4..4..4.5...3...', '5..5..5.8...7...', '5.4.3.4.5.......', '5..5..5.7...5...', '4..4..4.5...7...', '8..8..7.5..5..4.', '5...5...5.......'], B: ['8...a...8.7.5...', '7...8...7.5.4...', '8...a...b.a.8...', '7.8.7.5.7.......', '8.8.a.8.7.7.8.7.', '5.5.7.5.4.4.5.4.', '3.4.5.7.8.7.8.a.', '8...8...........'], ca: [0, 10, 8, 10, 0, 10, 8, 0], cb: [8, 10, 0, 3, 8, 10, 7, 0] },
  { id: 'dragon', name: 'Dragon Night', mood: 'The grand finale', bpm: 150, root: 62, scale: 'harm', voice: 'lead', colour: '#ff3f5a', kick: 'x...x...x...x...', snare: '....s..s....s.s.', bass: 'x.xxx.xxx.xxx.xx', arp: 2,
    A: ['5...4.5.7...5...', '4.3.4...2.......', '5...4.5.7.8.7.5.', '7.8.a...8.......', '5...4.5.7...5...', '4.3.4...7.......', '8.7.5.4.5.4.3.2.', '3...2...0.......'], B: ['a...8.7.8...a...', 'b...a.8.7.......', '8...7.5.7...8...', 'a...8.7.5.......', 'a.a.8.7.8.8.a.8.', 'b.b.a.8.7.7.8.7.', '5.7.8.a.8.7.5.4.', '5...5...5.......'], ca: [0, 7, 8, 7, 0, 5, 7, 0], cb: [8, 3, 5, 0, 8, 3, 7, 0] },
];
const FORM = ['i', 'A', 'B', 'A2', 'x', 'B2', 'e'], BARS = { i: 2, A: 8, B: 8, A2: 8, x: 2, B2: 8, e: 2 };
export const LEVELS = [{ name: 'Gentle', gap: 1.02, grid: 8, pair: 4, hold: 0.85 }, { name: 'Lively', gap: 0.52, grid: 4, pair: 4, hold: 0.8 }, { name: 'Wild', gap: 0.32, grid: 2, pair: 2, hold: 0.7 }];

export function arrange(S) { // the whole song as bars: which tune, which chord, how full
  const bars = []; for (const f of FORM) for (let b = 0; b < BARS[f]; b++) { const t = f[0]; bars.push({ part: f, tune: t === 'A' ? S.A[b % 8] : t === 'B' ? S.B[b % 8] : t === 'e' && b === 0 ? '5...............' : '................', chord: t === 'A' ? S.ca[b % 8] : t === 'B' ? S.cb[b % 8] : t === 'x' ? [8, 7][b] : 0, full: { i: 0, A: 1, B: 2, A2: 2, x: 0, B2: 3, e: 0 }[f], last: f === 'e' }); } return bars;
}
const at = (S, ch) => { const i = IDX.indexOf(ch), sc = P[S.scale], n = sc.length; return i < 0 ? null : S.root - 12 + (S.up || 0) + 12 * Math.floor(i / n) + sc[i % n]; };
export function music(S, on) {
  const bars = arrange(S), len = 60 / S.bpm / 4, minor = S.scale !== 'major', low = ((S.root - 36) % 12) + 36;
  return { bpm: S.bpm, lead: 1.4, length: bars.length * 16, bars, step(i, t, s) {
    const b = bars[Math.floor(i / 16)], k = i % 16; if (!b) return; const r = low + (b.chord > 7 ? b.chord - 12 : b.chord), third = [0, 5, 7].includes(b.chord) ? (minor ? 3 : 4) : [9, 2, 4].includes(b.chord) ? 3 : 4, ch = [r + 12, r + 12 + third, r + 19]; if (k === 0) s.pad(t, ch.map(n => n + 12), len * (b.last ? 24 : 15), b.full > 1 ? 0.026 : 0.034);
    if (b.last) { if (i % 32 === 0) { s.taiko(t, 0.7, 70); s.bass(t, r, 1.2, 0.2); } } else if (b.full) { if (S.kick[k] === 'x') s.kick(t, 0.42); const d = S.snare[k]; if (d === 's') s.snare(t, 0.2); if (d === 'c') s.clap(t, 0.17); if (d === 'h') s.hat(t, 0.09, 0.09); if (d === 't') s.taiko(t, 0.2, 105 + (k % 3) * 18); if (b.full > 1 && k % 2 === 0) s.hat(t, k % 4 === 2 ? 0.06 : 0.03); if (S.bass[k] === 'x') s.bass(t, r, len * 1.4, 0.17); if (S.arp && k % (b.full > 2 ? 2 : 4 / S.arp) === 0) s.pluck(t, ch[(i >> 1) % 3] + 12 + (k % 8 === 6 ? 12 : 0), 0.04, ((i >> 1) % 3 - 1) * 0.5, 0.25); } else { if ([0, 6, 8, 12, 14].includes(k)) s.taiko(t, 0.18 + k * 0.016, 84); if (k % 4 === 0) s.pluck(t, ch[(k / 4) % 3] + 12, 0.06); }
    const n = at(S, b.tune[k]); if (n !== null) { const v = on?.quiet ? 0.6 : 1; if (S.voice === 'koto') { s.pluck(t, n, 0.17 * v, 0.1, 0.7); s.pluck(t + 0.012, n + 12, 0.05 * v, -0.2, 0.4); } else if (S.voice === 'bell') { s.bell(t, n, 0.13 * v, 0.1); s.pluck(t, n, 0.08 * v); } else { s.lead(t, n, len * 2.2, 0.075 * v); s.pluck(t, n, 0.09 * v); } if (b.part === 'B2') s.bell(t, n + 12, 0.04 * v, -0.3); }
  } };
}

// Where hands go: three heights on each side
export const SPOT = [[[-0.5, -0.42], [-0.86, 0.12], [-0.56, 0.72]], [[0.5, -0.42], [0.86, 0.12], [0.56, 0.72]]];
export function chart(S, lv) {
  const L = LEVELS[lv], bars = arrange(S), len = 60 / S.bpm / 4, ev = []; let seed = S.id.length * 977 + S.bpm * 31 + lv * 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  bars.forEach((b, i) => { for (let k = 0; k < 16; k++) { const c = b.tune[k]; if (c !== '.') ev.push({ i: i * 16 + k, p: IDX.indexOf(c), b }); else if (b.full && k % 8 === 0 && lv > 0) ev.push({ i: i * 16 + k, p: 5, b, soft: true }); else if (b.part === 'x' && [0, 8].includes(k)) ev.push({ i: i * 16 + k, p: 3 + k / 4, b }); } });
  const out = []; let last = -9, hand = 0, run = 0, row = -1, free = [-9, -9], hue = 0; ev.forEach((e, x) => {
    const t = e.i * len, k = e.i % 16; if (b4(e, L, lv) && t - last < L.gap * 1.9) return; if (t - last < L.gap || (e.soft && t - last < L.gap * 1.6)) return; if (k === 0) hue++;
    const nxt = ev.slice(x + 1).find(q => !q.soft), rest = nxt ? (nxt.i - e.i) : 16, bar = Math.floor(e.i / 16); let r = e.p >= 8 ? 2 : e.p <= 4 ? 0 : 1; if (r === row && rnd() < 0.55) r = (r + 1 + Math.floor(rnd() * 2)) % 3;
    if (e.b.last) { out.push({ t, kind: 'clap', hands: [0, 1], to: [[-0.14, 0.62], [0.14, 0.62]], hue, big: 1 }); last = t; free = [t, t]; return; }
    if (k === 0 && bar % L.pair === L.pair - 2 + (L.pair < 3 ? 1 : 0) || (e.b.part === 'x' && k === 0)) { const c = rnd() < 0.3; out.push({ t, kind: c ? 'clap' : 'pair', hands: [0, 1], to: c ? [[-0.14, 0.3], [0.14, 0.3]] : [SPOT[0][r], SPOT[1][r]], hue }); last = t; free = [t, t]; row = r; return; }
    hand = run > 1 || rnd() < 0.72 ? 1 - hand : hand; run = out.length && out[out.length - 1].hands[0] === hand ? run + 1 : 0; if (free[hand] > t - L.gap * 0.8) hand = 1 - hand; if (free[hand] > t - 0.1) return; const a = SPOT[hand][r];
    if (rest >= 6 && rnd() < L.hold && len * 6 > 0.5) { const dur = Math.min(rest - 2, 8) * len, r2 = r === 1 ? (rnd() < 0.5 ? 0 : 2) : 2 - r; out.push({ t, kind: 'hold', hands: [hand], to: [a], end: SPOT[hand][r2], via: SPOT[hand][1], dur, hue }); free[hand] = t + dur + 0.25; last = t + (lv ? dur * 0.3 : dur); } else { out.push({ t, kind: 'tap', hands: [hand], to: [a], hue }); last = t; free[hand] = t; } row = r;
  }); return { notes: out, end: bars.length * 16 * len };
}
const b4 = (e, L, lv) => e.i % L.grid !== 0 && !(lv === 0 && e.i % 4 === 0);
