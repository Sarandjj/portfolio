import { istNow, phaseOf, type Phase } from './time';
import { setSleep, isAsleep } from './mayil';
import { launchDemo } from './demo';

const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- sky on the phone follows Tamil Nadu time ---------- */
const SKY: Record<Phase, { top: string; bot: string; hill: string; sun: number; moon: boolean; stars: number; label: string; note: string }> = {
  morning: { top: '#8ec5ff', bot: '#ffe1b0', hill: '#5cc27e', sun: 450, moon: false, stars: 0, label: 'Morning', note: 'Coffee and code' },
  day: { top: '#3d8bff', bot: '#a9d8ff', hill: '#2bb673', sun: 425, moon: false, stars: 0, label: 'Day', note: 'Probably building something' },
  evening: { top: '#5a3f9e', bot: '#ff9a6b', hill: '#3a6b52', sun: 472, moon: false, stars: 0.35, label: 'Evening', note: 'Wrapping up the day' },
  night: { top: '#0b1230', bot: '#2b2f63', hill: '#1d2b3a', sun: 700, moon: true, stars: 1, label: 'Night', note: 'Asleep. Mayil too. Leave a message' },
};
let forced: Phase | null = null;

function paintSky() {
  const t = istNow();
  const ph = forced ?? phaseOf(t.h);
  const s = SKY[ph];
  const screen = $('#screen').style;
  screen.setProperty('--sky-top', s.top);
  screen.setProperty('--sky-bot', s.bot);
  screen.setProperty('--hill', s.hill);
  $('#sun').style.transform = `translateY(${s.sun}px)`;
  $('#sun').style.opacity = s.moon ? '0' : '1';
  $('#moon').style.transform = `translateY(${s.moon ? 428 : 700}px)`;
  $('#moon').style.opacity = s.moon ? '1' : '0';
  $('#stars').style.opacity = String(s.stars);
  $('#pTime').textContent = t.hhmm;
  $('#wTime').textContent = t.hhmm;
  $('#istSmall').textContent = 'IST ' + t.hhmm;
  $('#wLabel').textContent = 'Tamil Nadu · ' + s.label;
  $('#wNote').textContent = s.note;
  setSleep(ph === 'night');
}
// first paint: jump straight to the right sky, no 1.2s colour transition
const screenEl = $('#screen');
screenEl.style.transition = 'none';
paintSky();
requestAnimationFrame(() => requestAnimationFrame(() => (screenEl.style.transition = '')));
setInterval(paintSky, 20000);

$('#skypick').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button');
  if (!b) return;
  $$('#skypick button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  forced = b.dataset.t === 'live' ? null : (b.dataset.t as Phase);
  paintSky();
});

/* ---------- Mayil speech bubble ---------- */
const LINES = {
  en: [
    "Vanakkam! I'm Mayil, Tamil for peacock 🦚",
    'Apps with a green dot really run. Tap one!',
    'The sky follows Tamil Nadu time ☀️',
    'From Kovilpatti, home of kadalai mittai 🥜',
    'Press ⌘K to jump anywhere',
    'Try the த switch at the top for Tamil',
  ],
  ta: [
    'வணக்கம்! நான் மயில் 🦚',
    'போனில் ஒரு செயலியைத் தொட்டுப் பாருங்கள்!',
    'இந்த வானம் தமிழ்நாட்டு நேரத்தைப் பின்பற்றுகிறது ☀️',
    'கோவில்பட்டி கடலை மிட்டாய் சாப்பிட்டிருக்கீங்களா? 🥜',
    'எங்கும் செல்ல ⌘K அழுத்துங்கள்',
  ],
};
const lines = () => LINES[document.documentElement.dataset.lang === 'ta' ? 'ta' : 'en'];
const nightLine = () => (document.documentElement.dataset.lang === 'ta' ? 'zzz… (தமிழ்நாட்டில் இப்போது இரவு)' : "zzz… (it's night in Tamil Nadu)");
let li = 0;
let sayTimer: ReturnType<typeof setTimeout>;
function say(text: string, ms = 3200) {
  const b = $('#say');
  b.textContent = text;
  b.classList.remove('hide');
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => b.classList.add('hide'), ms);
}
$('#mayilBtn').addEventListener('click', () => {
  if (isAsleep()) return say(nightLine());
  // fan the tail out while it talks
  const m = $('#mayilBtn svg');
  m.classList.add('show');
  setTimeout(() => m.classList.remove('show'), 1600);
  const l = lines();
  say(l[li++ % l.length]);
});
setTimeout(() => (isAsleep() ? say('zzz…', 2600) : say(lines()[0])), 1400);
addEventListener('site:lang', () => say(lines()[0]));

/* ---------- phone: open and close apps ---------- */
const win = $('#win');
const pages = $$('.win-page');
let openedFrom: HTMLElement | null = null;

const phoneScreen = $('#screen');
/* A live demo runs right in the phone when the page is wide enough for it to be used with a mouse. On a
   phone, a phone inside a phone is too small to tap, so the window offers the app full screen instead. */
const roomToRun = matchMedia('(min-width: 961px) and (hover: hover)');
const runBox = $('#run');
const runbar = $('#runbar');
let stopDemo: (() => void) | null = null;
function stopRun() {
  if (!stopDemo) return;
  const stop = stopDemo;
  stopDemo = null;
  runbar.hidden = true;
  $('#skypick').classList.remove('away');
  // let the window shrink back into its icon first, then unload the app
  setTimeout(() => { if (!stopDemo) { stop(); win.classList.remove('running'); } }, reduce ? 0 : 450);
}
function runApp(btn: HTMLElement) {
  const { demoUrl, demoTitle, demoName } = btn.dataset;
  const page = btn.closest<HTMLElement>('.win-page')!;
  for (const v of ['--c1', '--c2']) win.style.setProperty(v, page.style.getPropertyValue(v));
  const icon = document.createElement('span');
  icon.className = 'demo-ic';
  icon.append(page.querySelector('.splash .appicon')!.cloneNode(true));
  stopDemo = launchDemo(runBox, { url: demoUrl!, title: demoTitle!, name: demoName!, icon });
  win.classList.add('running');
  if (!navigator.onLine) return; // the phone says so itself; nothing is running
  $('#runName').textContent = demoName!;
  $<HTMLAnchorElement>('#runCase').href = btn.dataset.case!;
  $<HTMLAnchorElement>('#runFull').href = demoUrl!;
  runbar.hidden = false;
  $('#skypick').classList.add('away');
  dispatchEvent(new CustomEvent('site:track', { detail: { name: 'demo_launch', params: { demo: demoTitle! } } }));
}

function closeApp(refocus: unknown = true) {
  if (!win.classList.contains('open')) return;
  win.classList.remove('open');
  win.style.removeProperty('transform');
  stopRun();
  phoneScreen.classList.remove('app-open');
  win.setAttribute('aria-hidden', 'true');
  win.setAttribute('inert', '');
  if (refocus) openedFrom?.focus({ preventScroll: true });
}
function openApp(btn: HTMLElement, from = btn) {
  const id = btn.dataset.app!;
  pages.forEach((p) => p.classList.toggle('on', p.id === `app-${id}`));
  const screenBox = $('#screen').getBoundingClientRect();
  const icon = btn.querySelector('i')!.getBoundingClientRect();
  win.style.transformOrigin = `${icon.left + icon.width / 2 - screenBox.left}px ${icon.top + icon.height / 2 - screenBox.top}px`;
  openedFrom = from;
  win.removeAttribute('inert');
  win.setAttribute('aria-hidden', 'false');
  win.classList.add('open');
  phoneScreen.classList.add('app-open');
  $('#home').classList.add('used');
  // someone who asked their browser to save data gets the page with the button (and the size) first
  const run = win.querySelector<HTMLElement>('.win-page.on [data-run]');
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  if (run && roomToRun.matches && !saveData) {
    runApp(run);
    $('#runClose').focus({ preventScroll: true });
  } else {
    const first = [...win.querySelectorAll<HTMLElement>('.win-page.on .go, .win-page.on h2')].find((el) => el.offsetParent);
    first?.focus({ preventScroll: true });
  }
}
$('#runClose').addEventListener('click', closeApp);
win.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-run]');
  if (b) runApp(b);
});
win.setAttribute('inert', '');

/* drag the home bar up to close the app, like iOS (a plain tap still closes it) */
const hit = $('#closeApp');
let dragY: number | null = null;
let dragged = false;
hit.addEventListener('pointerdown', (e) => {
  dragY = e.clientY;
  dragged = false;
  hit.setPointerCapture(e.pointerId);
  win.classList.add('dragging');
});
hit.addEventListener('pointermove', (e) => {
  if (dragY === null) return;
  const up = Math.max(0, dragY - e.clientY);
  if (up > 4) dragged = true;
  const k = Math.min(1, up / 220);
  win.style.transform = `translateY(${-up * 0.6}px) scale(${1 - k * 0.35})`;
});
const endDrag = (e: PointerEvent) => {
  if (dragY === null) return;
  const up = dragY - e.clientY;
  dragY = null;
  win.classList.remove('dragging');
  if (!dragged || up > 60) closeApp();
  else win.style.removeProperty('transform');
};
hit.addEventListener('pointerup', endDrag);
hit.addEventListener('pointercancel', endDrag);
$('#home').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('.app[data-app]');
  if (b) openApp(b);
});
// keyboard: Enter or Space on the home bar button still closes the app
hit.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && closeApp());
win.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a.go[href^="#"]')) closeApp();
});
addEventListener('keydown', (e) => e.key === 'Escape' && closeApp());

/* ---------- glass cards: light follows the pointer; the two buttons in the hero also tilt a little ---------- */
if (matchMedia('(hover: hover)').matches && !reduce) {
  $$('.pcard, .door').forEach((c) => {
    const tilt = c.classList.contains('door');
    c.addEventListener('pointermove', (e) => {
      const r = c.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      c.style.setProperty('--mx', `${x}px`);
      c.style.setProperty('--my', `${y}px`);
      if (tilt) c.style.setProperty('--rx', `${((y / r.height) - 0.5) * -3}deg`), c.style.setProperty('--ry', `${((x / r.width) - 0.5) * 3}deg`);
    });
    c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
  });
}

/* ---------- proof numbers count up once when seen ---------- */
const counters = $$('[data-count]');
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    const el = e.target as HTMLElement, end = Number(el.dataset.count), t0 = performance.now();
    if (end === 0) return;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1200);
      el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  counters.forEach((c) => io.observe(c));
}

/* ---------- short / long bio ---------- */
$$('.biotog button').forEach((b) =>
  b.addEventListener('click', () => {
    $$('.biotog button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('[data-bio]').forEach((el) => (el.hidden = el.dataset.bio !== b.dataset.len));
  }),
);

/* ---------- case studies already read (stored in this browser only) ---------- */
let seen: string[] = [];
try { seen = JSON.parse(localStorage.getItem('seen-projects') ?? '[]'); } catch {}
const cards = $$('[data-slug]');
cards.forEach((c) => {
  if (seen.includes(c.dataset.slug!)) c.querySelector<HTMLElement>('.seen')!.hidden = false;
});

/* ---------- thoranam: leaves near the pointer flick and spring back ---------- */
const thor = document.querySelector<SVGSVGElement>('.thoranam svg');
if (thor && !reduce && matchMedia('(hover: hover)').matches) {
  const pieces = [...thor.querySelectorAll<SVGGElement>('.sway')].map((g) => ({ x: Number(g.dataset.x), push: g.querySelector<SVGGElement>('.push')! }));
  let lastX = 0, raf = 0, ev: PointerEvent | null = null;
  addEventListener('pointermove', (e) => {
    ev = e;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      const r = thor.getBoundingClientRect();
      if (!ev || ev.clientY > r.bottom + 30 || ev.clientY < r.top) { if (ev) lastX = ev.clientX; return; }
      const vx = ev.clientX - lastX;
      lastX = ev.clientX;
      // map the pointer into the SVG's own coordinates (the viewBox is 1400 wide, sliced to fill)
      const s = Math.max(r.width / 1400, r.height / 110);
      const sx = (ev.clientX - r.left - (r.width - 1400 * s) / 2) / s;
      for (const p of pieces) {
        const d = Math.abs(p.x - sx);
        if (d > 70) continue;
        const angle = Math.max(-22, Math.min(22, -vx * 0.9 * (1 - d / 70)));
        p.push.style.setProperty('--p', `${angle}deg`);
        clearTimeout((p.push as any)._t);
        (p.push as any)._t = setTimeout(() => p.push.style.setProperty('--p', '0deg'), 140);
      }
    });
  }, { passive: true });
}

/* ---------- doorstep lamps: tap to light or put out ---------- */
document.querySelectorAll<SVGGElement>('[data-lamp]').forEach((l) =>
  l.addEventListener('click', () => {
    l.classList.add('touched');
    l.classList.toggle('on');
  }),
);

/* ---------- hero: kolam dots glow around the pointer ---------- */
const hero = document.querySelector<HTMLElement>('.hero');
const field = document.querySelector<HTMLElement>('.pulli-field');
if (hero && field && !reduce && matchMedia('(hover: hover)').matches) {
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    field.style.setProperty('--hx', `${e.clientX - r.left}px`);
    field.style.setProperty('--hy', `${e.clientY - r.top}px`);
  }, { passive: true });
  hero.addEventListener('pointerleave', () => field.style.setProperty('--hx', '-500px'));
}

/* ---------- the tour: the phone travels down the page and shows the app being read about ----------
   The travelling is plain CSS (position: sticky inside .phone-track). This sets how far the track
   reaches, and which app is on the screen. The same media query is in home.css. */
const wide = matchMedia('(min-width: 1100px) and (min-height: 600px)');
const stages = $$('.stage');
const tour = $('#tour');
const track = $('.phone-track');
const work = $('#work');
let step = -1;
function measureTrack() {
  if (!wide.matches || !stages.length) return void track.style.removeProperty('height');
  const end = stages[stages.length - 1].getBoundingClientRect().bottom;
  track.style.height = `${Math.round(end - $('.phone-col').getBoundingClientRect().top)}px`;
}
function setStep(n: number) {
  if (n === step) return;
  step = n;
  const slug = stages[n]?.dataset.slug;
  const on = Boolean(slug);
  // an app left running gives way once the page is about a different one
  if (win.classList.contains('open') && openedFrom?.dataset.app !== slug && !(openedFrom === tour && tour.dataset.app === slug)) closeApp(false);
  $$('.tour-app').forEach((a) => {
    const i = stages.findIndex((s) => s.dataset.slug === a.dataset.tour);
    a.classList.toggle('on', i <= n);
    a.classList.toggle('under', i < n);
    if (i === n) tour.setAttribute('aria-label', `Run ${a.dataset.name}, live demo`);
  });
  tour.classList.toggle('on', on);
  if (!on && document.activeElement === tour) tour.blur(); // it is about to be hidden
  tour.tabIndex = on ? 0 : -1;
  tour.setAttribute('aria-hidden', String(!on));
  tour.dataset.app = slug ?? '';
  $('#home').toggleAttribute('inert', on);
  $('.dock').toggleAttribute('inert', on);
  $('#skypick').classList.toggle('touring', on);
  work.classList.toggle('tinted', on);
  if (on) work.style.setProperty('--tint', stages[n].style.getPropertyValue('--c1'));
}
function findStep() {
  if (!wide.matches) return setStep(-1);
  let n = -1;
  stages.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.55) n = i; });
  setStep(n);
}
tour.addEventListener('click', () => {
  const b = $(`#home [data-app="${tour.dataset.app}"]`);
  if (b) openApp(b, tour);
});
let queued = false;
addEventListener('scroll', () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; findStep(); });
}, { passive: true });
const refit = () => { measureTrack(); findStep(); };
wide.addEventListener('change', refit);
if ('ResizeObserver' in window) new ResizeObserver(refit).observe($('#main'));
addEventListener('resize', refit);
refit();

/* Small screens: the app cards stack, each sliding over the one before (home.css). */
stages.forEach((s, i) => {
  // the picture of the app opens it too, like tapping the phone on a wide screen
  s.querySelector('.feat-shots, .half-shots')?.addEventListener('click', () => s.querySelector<HTMLElement>('.btn.solid')?.click());
  // tabbing back to a card that a later one has covered brings it into view again
  s.addEventListener('focusin', () => {
    const next = stages[i + 1];
    if (wide.matches || !next || getComputedStyle(s).position !== 'sticky') return;
    const covered = s.getBoundingClientRect().bottom - next.getBoundingClientRect().top;
    if (covered > 0) scrollBy({ top: -covered - 16, behavior: 'instant' });
  });
});
