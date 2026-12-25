import * as THREE from 'three';
import { Shell, $, snd, clamp, ease, mix, PHONE, TV } from './kit/shell.js';
import { Goals } from './kit/goals.js';
import { Night, V } from './night.js';
import { Fireworks } from './fireworks.js';
import { Show, SONGS, LEVELS, SHELLS } from './show.js';

const STAR = '<svg viewBox="0 0 24 24"><path d="M12 1.500l3.200 6.900 7.500.9-5.500 5.200 1.400 7.400L12 18.200l-6.600 3.700 1.400-7.400L1.300 9.300l7.500-.9z"/></svg>', stars = n => `<span class="stars">${[0, 1, 2].map(i => STAR.replace('<svg', `<svg class="${i < n ? 'on' : ''}"`)).join('')}</span>`;
const shell = new Shell({
  id: 'boom-maestro', mark: '#ffb52e', lobbyName: 'All songs', go: 'Light it', count: 3, logo: '<h1 class="logo">Boom<br>Maestro</h1>', tag: 'Your hands light the sky.',
  hud: '<div id="line"><b></b></div><div id="score"><span class="num" id="pts">0</span><span id="mult"></span></div><div id="run"></div><div id="fuse"><span>Finale</span><i><b></b></i></div><div id="words"></div>',
  lobby: '<header><h1 class="logo">Boom Maestro</h1><div id="tally"></div></header><div id="mid"><div id="songs"></div><aside id="card"><h3>Goals</h3><div id="goals"></div><p id="shells"></p></aside></div><footer><div id="levels" role="group" aria-label="Difficulty"></div><button class="main" id="go">Play</button><p id="how"></p></footer>',
  manual(I, sh) { const s = game.show; for (const k of sh.tapped) { if (typeof k === 'object') { const h = Math.tan(stage.cam.fov * Math.PI / 360) * 6; s.press({ x: k.x * h * stage.cam.aspect, y: k.y * h }) || (s.fuse >= 1 && k.y > 0.3 && s.press('up2')); } else if (['ArrowLeft', 'f', 'a', 'd'].includes(k)) s.press(0); else if (['ArrowRight', 'j', 'k', 'l'].includes(k)) s.press(1); else if ([' ', 'Enter', 'ArrowDown'].includes(k)) s.press('both'); else if (k === 'ArrowUp' || k === 'w') s.press('up2'); } },
});
const save = shell.save; save.song ??= 'lanterns'; save.level ??= 0; save.best ??= {};
const goals = new Goals([
  { id: 'h', text: 'Hit # sparks', stat: 'hits', need: 60, sum: true, pay: 1 }, { id: 's', text: 'Hit # in a row', stat: 'streak', need: 15, pay: 1, more: 10 }, { id: 'f', text: 'Set off # finale', stat: 'finale', need: 1, sum: true, pay: 1 }, { id: 'p', text: 'Hit # perfectly', stat: 'perfect', need: 60, sum: true, pay: 1 }, { id: 't', text: 'Get # stars on one song', stat: 'stars', need: 2, pay: 1, more: 1, max: 3 }, { id: 'c', text: 'Follow # trails to the end', stat: 'holds', need: 8, sum: true, pay: 1 }, { id: 'm', text: 'Reach ×# in one song', stat: 'mult', need: 4, pay: 1, more: 2, max: 8 }, { id: 'b', text: 'Clap # gold sparks', stat: 'claps', need: 6, sum: true, pay: 1 },
], save, shell.store);
const key = (s, l) => s.id + l, starsOf = s => Math.max(0, ...LEVELS.map((_, l) => save.best[key(s, l)]?.stars || 0)), total = () => SONGS.reduce((a, s) => a + LEVELS.reduce((b, _, l) => b + (save.best[key(s, l)]?.stars || 0), 0), 0), openSong = i => i === 0 || starsOf(SONGS[i - 1]) > 0, shellsNow = () => Math.min(SHELLS.length, 3 + Math.floor((total() + save.goals.done) * 0.6));

const stage = shell.stage, night = new Night(stage), fw = new Fireworks(night, stage), song = () => SONGS.find(s => s.id === save.song); Object.assign(stage.post.look, { cut: 0.9, bloom: 0.75, sat: 1.12, con: 1.05, vig: 0.6 }); let shown = 0, crowd;
const game = window.game = {
  show: null, paused: false,
  lobby() { this.mode = 'lobby'; this.paused = false; this.demo(); draw(); this.loop(0.42); },
  demo() { this.show.frozen = false; this.show.load(song(), 0, true); this.show.shells = shellsNow(); },
  loop(v) { if (!snd.ctx) return; this.show.play(); snd.duck(v); this.show.t = -1.4; },
  start() { this.mode = 'play'; this.paused = false; const s = this.show; s.load(song(), save.level, false); s.shells = shellsNow(); s.cam = shell.source !== 'hands'; s.frozen = true; s.step = 0; shown = 0; $('run').className = ''; $('mult').className = ''; $('mult').textContent = ''; snd.stop(); snd.duck(1, 0.05); fuse(); },
  go() { const s = this.show; s.frozen = false; if (!s.run && !s.step) { s.t = -1.4; s.play(); } },
  pause(on) { this.paused = on; if (on) this.show.hold(); else if (this.show.step > 0) this.show.resume(); }, quit() { this.show.clear(); },
  end() {
    const s = this.show, r = s.rate, n = r >= 0.92 ? 3 : r >= 0.75 ? 2 : r >= 0.5 ? 1 : 0, id = key(song(), save.level), old = save.best[id], score = Math.round(s.score), top = !old || score > old.score, was = shellsNow(), i = SONGS.indexOf(song()), next = SONGS[i + 1], shut = next && !openSong(i + 1); save.best[id] = { score: Math.max(score, old?.score || 0), stars: Math.max(n, old?.stars || 0) };
    const won = goals.settle({ hits: s.hits, streak: s.best, finale: s.usedFinale, perfect: s.perfect, stars: n, holds: s.holds, mult: s.topMult || 1, claps: s.claps }); shell.store(); const now = shellsNow(), fresh = SHELLS.slice(was, now).map(x => x.name), opened = shut && openSong(i + 1); this.mode = 'result';
    shell.result(`<p class="where">${song().name}, ${LEVELS[save.level].name}</p><div class="bigstars">${stars(n)}</div><h2 class="num big">${score.toLocaleString()}</h2><p class="${top ? 'new' : ''}">${n === 0 ? 'Half the sparks earns a star. You’re close.' : s.missed === 0 ? 'Every single spark. Maestro!' : top ? 'New best' : `Best ${old.score.toLocaleString()}`}</p><div class="facts"><span><b>${Math.round(r * 100)}%</b> on the beat</span><span><b>${s.best}</b> in a row</span><span><b>${s.perfect}</b> perfect</span><span><b>${s.missed}</b> missed</span></div>${goals.html(won)}${opened ? `<p class="new">New song: ${next.name}</p>` : ''}${fresh.length ? `<p class="new">New firework${fresh.length > 1 ? 's' : ''} in your show: ${fresh.join(', ')}</p>` : ''}`);
    if (opened) { save.song = next.id; this.fresh = true; shell.store(); $('toLobby').textContent = `Try ${next.name}`; } else $('toLobby').textContent = 'All songs'; if (n) snd.fanfare(); this.demo(); this.show.t = -3;
  },
  frame(dt, now, I) {
    const s = this.show, c = stage.cam, P = stage.portrait; if (this.asp !== c.aspect) { this.asp = c.aspect; c.fov = P ? 66 : 60; c.updateProjectionMatrix(); s.fit(); } const sway = Math.sin(now / 5200) * 0.12; c.position.set(sway, 2.7, 6.2); c.lookAt(sway * 0.6, P ? 7 : 6.2, -14); c.updateMatrixWorld(); if (this.mode === 'play' && shell.counting && !s.step) s.t = -1.4;
    if (this.mode === 'lobby' && !snd.run && snd.ctx && s.t > s.end) this.loop(0.42); s.G.visible = this.mode === 'play'; if (!this.paused) s.update(dt, I); else s.draw(dt, I); fw.update(this.paused ? 0 : dt, stage.post.main.height * 0.62); night.update(dt, s.joy);
    if (this.mode !== 'play' && !this.paused && (this.next = (this.next ?? 0.6) - dt) < 0) { this.next = 0.55 + Math.random() * 0.9; s.sky(0.9 + Math.random() * 0.35, 1.1); } const home = this.mode === 'home', o = home ? (P ? 0.12 : 0) : 0, x = home && !P ? -0.16 : 0; if (this.o !== o + x * 3 + c.aspect) { this.o = o + x * 3 + c.aspect; o || x ? c.setViewOffset(innerWidth, innerHeight, x * innerWidth, o * innerHeight, innerWidth, innerHeight) : c.clearViewOffset(); }
    if (this.mode === 'play') { shown = mix(shown, s.score, ease(12, dt)); $('pts').textContent = Math.round(shown).toLocaleString(); s.topMult = Math.max(s.topMult || 1, s.mult); $('line').firstChild.style.width = clamp(s.t / s.end, 0, 1) * 100 + '%'; const k = Math.round((s.finale > 0 ? s.finale / 9 : s.fuse) * 100); if (k !== this.fk) { this.fk = k; fuse(); } if (s.streak !== this.sk) { this.sk = s.streak; $('run').innerHTML = s.streak > 3 ? `<b class="num">${s.streak}</b> in a row` : ''; } }
  },
};
game.show = new Show(night, fw, stage, {
  word(t, at, c, quiet) { if (quiet) return; const p = at.clone().project(stage.cam), e = document.createElement('span'); e.textContent = t; e.style.cssText = `left:${clamp(p.x * 50 + 50, 10, 90)}%;top:${clamp(50 - p.y * 50, 10, 86)}%;color:${c}`; e.className = t === 'Perfect' ? 'p' : ''; $('words').append(e); setTimeout(() => e.remove(), 750); },
  mult(m) { const e = $('mult'); if (m > 1 && !(+e.dataset.m >= m)) snd.fanfare([72, 76, 79]); e.dataset.m = m; e.textContent = m > 1 ? '×' + m : ''; e.className = ''; void e.offsetWidth; e.className = m > 1 ? 'on m' + m : ''; }, lost() { shell.toast('Streak lost', 700, 'bad'); },
  finale(on) { document.body.classList.toggle('finale', on); fuse(); if (on) shell.toast('Grand finale<small>Double points</small>', 1700); }, done: () => game.end(),
});
function fuse() { const s = game.show, e = $('fuse'), k = s.finale > 0 ? s.finale / 9 : s.fuse; e.querySelector('b').style.width = k * 100 + '%'; const full = s.fuse >= 1 && s.finale <= 0; e.className = full ? 'full' : s.finale > 0 ? 'burn' : ''; e.querySelector('span').textContent = full ? (shell.source === 'hands' ? (PHONE ? 'Tap high in the sky for the finale' : 'Press up for the finale') : 'Raise both hands for the finale') : s.finale > 0 ? 'Grand finale' : 'Finale'; }
function draw() {
  $('tally').innerHTML = `${STAR}<b class="num">${total()}</b>`; $('goals').innerHTML = goals.html(); const n = shellsNow(); $('shells').textContent = n < SHELLS.length ? `${n} of ${SHELLS.length} fireworks in your show. Stars and goals add more.` : 'Every firework is in your show.';
  $('songs').innerHTML = SONGS.map((s, i) => { const ok = openSong(i), b = save.best[key(s, save.level)]; return `<button data-id="${s.id}" class="${s.id === save.song ? 'on' : ''}${ok ? '' : 'locked'}" style="--c:${s.colour}"><b>${s.name}</b><small>${ok ? s.mood : `Earn a star on ${SONGS[i - 1].name}`}</small>${ok ? stars(b?.stars || 0) : ''}</button>`; }).join(''); $('levels').innerHTML = LEVELS.map((l, i) => `<button data-l="${i}" class="${i === save.level ? 'on' : ''}">${l.name}</button>`).join('');
  $('songs').querySelectorAll('button').forEach(b => { b.onclick = () => { const i = SONGS.findIndex(s => s.id === b.dataset.id); if (!openSong(i)) return shell.toast(`Not open yet<small>Earn a star on ${SONGS[i - 1].name} first</small>`, 2200); if (save.song === b.dataset.id) return; save.song = b.dataset.id; shell.store(); game.demo(); game.loop(0.42); draw(); $('songs').querySelector('.on').focus({ preventScroll: true }); }; }); $('levels').querySelectorAll('button').forEach(b => { b.onclick = () => { save.level = +b.dataset.l; shell.store(); draw(); $('levels').querySelector('.on').focus({ preventScroll: true }); }; });
  $('how').className = shell.source === 'hands' ? '' : 'cam'; $('how').innerHTML = shell.source === 'hands' ? (PHONE ? 'Tap each ring as it closes.' : TV ? 'Left for orange, right for blue, OK for gold, right as the ring closes.' : 'F for orange, J for blue, Space for gold, right as the ring closes. Or click the rings.') : '<b class="l">Left hand</b> meets orange, <b class="r">right hand</b> meets blue, <b class="g">both</b> meet gold, right as the ring closes.';
}
$('go').onclick = () => shell.play(); game.mode = 'home'; game.demo(); window.__ok = true; window.shell = shell; shell.begin(game);
