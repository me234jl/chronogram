const THEME_KEY = 'chronogram.theme';
const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

const SKY_LIGHT = [
  [0, '#cfd6ec'], [4.5, '#d5d3ea'], [6, '#f5d6cc'], [7.5, '#fbe5d2'], [10, '#dbe9fb'],
  [14, '#d4e6fb'], [16.5, '#fbe6c8'], [18.5, '#f0cdd7'], [20.5, '#d3d3ee'], [24, '#cfd6ec']
];
const SKY_DARK = [
  [0, '#101a3e'], [4.5, '#241f4a'], [6, '#4a2f52'], [7.5, '#5b3a4c'], [10, '#18335f'],
  [14, '#17315c'], [16.5, '#5a3d44'], [18.5, '#43294f'], [20.5, '#171f48'], [24, '#101a3e']
];

export function getThemePref() {
  try { return localStorage.getItem(THEME_KEY) || 'auto'; } catch (e) { return 'auto'; }
}

export function resolvedTheme() {
  const pref = getThemePref();
  if (pref === 'light' || pref === 'dark') return pref;
  return media && media.matches ? 'dark' : 'light';
}

export function setThemePref(pref) {
  try { localStorage.setItem(THEME_KEY, pref); } catch (e) { }
  applyTheme();
}

export function applyTheme() {
  const theme = resolvedTheme();
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1020' : '#f1f4f8');
  paintSky();
  window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
}

if (media && media.addEventListener) {
  media.addEventListener('change', function() { if (getThemePref() === 'auto') applyTheme(); });
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function skyAt(stops, hour) {
  let a = stops[0], b = stops[stops.length - 1];
  for (let i = 0; i < stops.length - 1; i++) {
    if (hour >= stops[i][0] && hour <= stops[i + 1][0]) { a = stops[i]; b = stops[i + 1]; break; }
  }
  const span = b[0] - a[0] || 1;
  const t = Math.min(1, Math.max(0, (hour - a[0]) / span));
  const ca = hexToRgb(a[1]), cb = hexToRgb(b[1]);
  return 'rgb(' + ca.map((v, i) => Math.round(v + (cb[i] - v) * t)).join(', ') + ')';
}

let zoneOf = function() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } };
let timer = 0;

export function localClock(tz, date) {
  const d = date || new Date();
  try {
    const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(d);
    const get = (t) => Number((parts.find(p => p.type === t) || {}).value || 0);
    return { h: get('hour'), m: get('minute'), s: get('second') };
  } catch (e) {
    return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() };
  }
}

export function paintSky() {
  const root = document.documentElement;
  const c = localClock(zoneOf());
  const hour = c.h + c.m / 60 + c.s / 3600;
  const dark = root.dataset.theme === 'dark';
  root.style.setProperty('--sky-top', skyAt(dark ? SKY_DARK : SKY_LIGHT, hour));
  const frac = (c.h * 3600 + c.m * 60 + c.s) / 86400;
  root.style.setProperty('--day-p', (frac * 100).toFixed(2) + '%');
  root.style.setProperty('--day-deg', (frac * 360 - 180).toFixed(2) + 'deg');
  const phase = hour < 5 || hour >= 20.5 ? 'night' : hour < 7.5 ? 'dawn' : hour < 16.5 ? 'day' : hour < 20.5 ? 'dusk' : 'night';
  root.dataset.phase = phase;
  const marker = document.getElementById('dayMarker');
  if (marker) {
    const hh = String(c.h).padStart(2, '0'), mm = String(c.m).padStart(2, '0');
    marker.title = hh + ':' + mm + ' · ' + Math.round(frac * 100) + '% of your day has passed';
  }
}

export function startSky(getZone) {
  if (typeof getZone === 'function') zoneOf = getZone;
  clearInterval(timer);
  paintSky();
  timer = setInterval(paintSky, 20000);
}

applyTheme();
startSky();
