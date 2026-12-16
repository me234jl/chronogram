import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm'
const supabase = createClient(
'https://bgcimxyadtgubxzfhdrt.supabase.co',
'sb_publishable_lCXQlIN6km92AidBgmkCFA_XI80r-wK'
)

const LOCK_UNTIL_YOU_POST = true;
const FEED_HOURS = 24;
const FEED_LIMIT = 200;
const BOARD_LIMIT = 400;
const BUCKET = 'post-images';
const MAX_PICK_BYTES = 30 * 1024 * 1024;
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const AVATAR_SIZE = 320;
const MILESTONES = [3, 7, 14, 30, 50, 100, 200, 365];
const IMAGE_TYPES = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif',
  'image/webp': 'webp', 'image/avif': 'avif', 'image/bmp': 'bmp'
};
const REWIND_YEARS = 5;
const HEIC_LIB = 'https://cdn.jsdelivr.net/npm/heic-to@1.6.7/dist/heic-to.js';
const PICTURE_TYPES_TEXT = 'a JPG, PNG, HEIC, GIF, WebP, AVIF or BMP picture';
const SPOTIFY_ID = /^[A-Za-z0-9]{22}$/;
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;
const IMAGE_PATH = /^[0-9a-f-]{36}\/[A-Za-z0-9._-]+$/;
const SPOTIFY_CDN = /^https:\/\/[a-z0-9.-]+\.(scdn\.co|spotifycdn\.com)\//i;
const POST_COLS = 'id, user_id, post_date, kind, media_id, media_url, image_path, title, cover_url, caption, created_at';
const PROFILE_COLS = 'id, username, display_name, bio, avatar_path, tz, created_at';
const DETAIL_COLS = 'id, birth_month, birth_day, location_name, location_lat, location_lon';
const HANDLE_RE = /^[a-z0-9_]{3,20}$/;
const CONTACT_EMAIL = 'me234jl@leeds.ac.uk';
function nameOf(p) { return (p && (p.display_name || p.username)) || 'Someone'; }
function handleOf(p) { return '@' + ((p && p.username) || 'unknown'); }
const KIND_LABEL = { spotify: 'Song', youtube: 'Video', image: 'Picture', blink: 'Moment', blink_video: 'Moment', blink_link: 'Moment', photo: 'Moment' };
function deviceTz() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; }
}
const REDUCED_MOTION = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

const $ = (id) => document.getElementById(id);
const topbar = $('topbar');
const authSection = $('authSection');
const appSection = $('appSection');
const authForm = $('authForm');
const authHeading = $('authHeading');
const authSubmit = $('authSubmit');
const toggleText = $('toggleText');
const toggleLink = $('toggleLink');
const authMessage = $('authMessage');
const displayNameInput = $('displayName');
const handleField = $('handleField');
const handleInput = $('handleInput');
const handleHint = $('handleHint');
const logoutBtn = $('logoutBtn');
const profileBtn = $('profileBtn');
const bellBtn = $('bellBtn');
const bellBadge = $('bellBadge');
const notifPanel = $('notifPanel');
const notifList = $('notifList');
const notifReadAll = $('notifReadAll');
const mentionList = $('mentionList');
const toastEl = $('toast');
const cameraBtn = $('cameraBtn');
const cameraFile = $('cameraFile');
const cameraDialog = $('cameraDialog');
const cameraVideo = $('cameraVideo');
const cameraMsg = $('cameraMsg');
const cameraShutter = $('cameraShutter');
const cameraFlip = $('cameraFlip');
const cameraClose = $('cameraClose');
const tabCollabs = $('tabCollabs');
const viewCollabs = $('viewCollabs');
const collabRoot = $('collabRoot');
const occasions = $('occasions');
const promptCard = $('promptCard');
const dialogRemove = $('dialogRemove');
const birthMonth = $('birthMonth');
const birthDay = $('birthDay');
const collabNewDialog = $('collabNewDialog');
const collabNewForm = $('collabNewForm');
const collabName = $('collabName');
const collabDesc = $('collabDesc');
const collabNewMessage = $('collabNewMessage');
const collabNewSave = $('collabNewSave');
const itemDialog = $('itemDialog');
const itemForm = $('itemForm');
const itemUrl = $('itemUrl');
const itemFile = $('itemFile');
const itemHint = $('itemHint');
const itemPreview = $('itemPreview');
const itemCaption = $('itemCaption');
const itemMessage = $('itemMessage');
const itemSave = $('itemSave');
const inviteDialog = $('inviteDialog');
const inviteTitle = $('inviteTitle');
const inviteSend = $('inviteSend');
const collabFriends = $('collabFriends');
const picArea = $('picArea');
const picEmpty = $('picEmpty');
const picPreview = $('picPreview');
const picImg = $('picImg');
const picClear = $('picClear');
const picHint = $('picHint');
const pasteBtn = $('pasteBtn');
const feedbackBtn = $('feedbackBtn');
const songSearch = $('songSearch');
const songResults = $('songResults');
const kindSwitch = $('kindSwitch');
const songStepTitle = $('songStepTitle');
const songBox = $('songBox');
const videoBox = $('videoBox');
const videoUrl = $('videoUrl');
const videoHint = $('videoHint');
const videoPreview = $('videoPreview');
const itemSearch = $('itemSearch');
const itemResults = $('itemResults');
const feedbackDialog = $('feedbackDialog');
const aboutDialog = $('aboutDialog');
const boardBar = $('boardBar');
const boardBarNote = $('boardBarNote');
const eventsToggle = $('eventsToggle');
const addEventBtn = $('addEventBtn');
const eventDialog = $('eventDialog');
const eventForm = $('eventForm');
const eventTitle = $('eventTitle');
const eventStart = $('eventStart');
const eventEnd = $('eventEnd');
const eventBoard = $('eventBoard');
const eventNotes = $('eventNotes');
const eventShareHint = $('eventShareHint');
const eventMessage = $('eventMessage');
const eventExtra = $('eventExtra');
const eventSave = $('eventSave');
const dayDialog = $('dayDialog');
const dayHeading = $('dayHeading');
const dayEvents = $('dayEvents');
const dayPostsEl = $('dayPosts');
const dayPromptEl = $('dayPrompt');
const dialogPromptEl = $('dialogPrompt');
const dailyPromptEl = $('dailyPrompt');
const dayEmpty = $('dayEmpty');
const dayAddEvent = $('dayAddEvent');
const feedbackForm = $('feedbackForm');
const feedbackText = $('feedbackText');
const feedbackMessage = $('feedbackMessage');
const feedbackSend = $('feedbackSend');
const inviteList = $('inviteList');
const memberList = $('memberList');
const brandBtn = $('brandBtn');

const tabHome = $('tabHome');
const tabMine = $('tabMine');
const viewHome = $('viewHome');
const viewBoard = $('viewBoard');

const fwWrap = $('fwWrap');
const friendsWidget = $('friendsWidget');
const fwHead = $('fwHead');
const fwStack = $('fwStack');
const fwLabel = $('fwLabel');
const fwGrid = $('fwGrid');

const streakCard = $('streakCard');
const postForm = $('postForm');
const imageFile = $('imageFile');
const captionInput = $('caption');
const preview = $('preview');
const postBtn = $('postBtn');
const postMessage = $('postMessage');
const feedNote = $('feedNote');
const feed = $('feed');
const dailyBoard = $('dailyBoard');
const dailyGrid = $('dailyGrid');
const dailyDate = $('dailyDate');
const dailyMeta = $('dailyMeta');
const dailyNote = $('dailyNote');
const dailyFoot = $('dailyFoot');
const dailyPrev = $('dailyPrev');
const dailyNext = $('dailyNext');
const worldCard = $('worldCard');
const worldCanvas = $('worldCanvas');
const worldList = $('worldList');
const worldNow = $('worldNow');

const boardHead = $('boardHead');
const boardNote = $('boardNote');
const boardGrid = $('boardGrid');

const postDialog = $('postDialog');
const dialogEmbed = $('dialogEmbed');
const dialogTitle = $('dialogTitle');
const dialogCaption = $('dialogCaption');
const dialogAuthor = $('dialogAuthor');
const dialogLink = $('dialogLink');
const dialogSocial = $('dialogSocial');
const nudgeCard = $('nudgeCard');
const dialogClose = $('dialogClose');

const profileDialog = $('profileDialog');
const profileForm = $('profileForm');
const profileClose = $('profileClose');
const avatarPreview = $('avatarPreview');
const avatarFile = $('avatarFile');
const avatarRemove = $('avatarRemove');
const profileName = $('profileName');
const profileBio = $('profileBio');
const profileTz = $('profileTz');
const tzAuto = $('tzAuto');
const tzHint = $('tzHint');
const profileMessage = $('profileMessage');
const profileSave = $('profileSave');
const profileCancel = $('profileCancel');

const celebrateEl = $('celebrate');
const rewindCard = $('rewindCard');
const rewindDialog = $('rewindDialog');
const confettiCanvas = $('confetti');

let isRegisterMode = false;
let currentUsername = null;
let currentDisplay = null;
let currentUserId = null;
let people = [];
let peopleById = new Map();
let friendRows = [];
let friendsReady = false;
let mineToday = null;
let myDays = new Set();
let rewindItems = [];
let rewindIndex = 0;
let rewindDay = '';
let rewindWait = null;
let rewindToken = 0;
let streaks = new Map();
let recentPosters = new Set();
let boardUserId = null;
let renderedDay = null;
let clockTimer = null;
let rolloverBusy = false;
let streakPop = false;
let pickedSong = null;
let previewObjectUrl = null;
let avatarBlob = null;
let avatarCleared = false;
let avatarPreviewUrl = null;
let confettiRaf = 0;
let celebrateTimer = 0;
let notifications = [];
let notifPosts = new Map();
let notifsLoaded = false;
let notifChannel = null;
let notifPoll = 0;
let nudgePosts = [];
let nudgeKnown = null;
let nudgeTs = 0;
let viewsReady = false;
const seenPosts = new Set();
const viewSent = new Set();
const REPLY_MAX = 50;
let social = null;
let dailyPoll = 0;
let globeMod = null;
let globe = null;
const themeSelect = $('themeSelect');
let sky = null;
import('./sky.js').then(function(m) {
  sky = m;
  sky.startSky(function() { return currentUserId ? myTz() : deviceTz(); });
}).catch(function(e) { console.warn('Sky theme unavailable (is sky.js uploaded?)', e); });

const THEME_LABELS = { auto: 'Theme: matches your device', light: 'Theme: light', dark: 'Theme: dark' };
function syncThemeBtn() {
  let pref = 'auto';
  try { pref = localStorage.getItem('chronogram.theme') || 'auto'; } catch (e) { }
  if (!THEME_LABELS[pref]) pref = 'auto';
  const btn = $('themeBtn');
  btn.dataset.pref = pref;
  btn.title = THEME_LABELS[pref] + ' (tap to change)';
  btn.setAttribute('aria-label', THEME_LABELS[pref]);
  themeSelect.value = pref;
}
function toggleTheme() {
  const order = ['auto', 'light', 'dark'];
  const next = order[(order.indexOf($('themeBtn').dataset.pref) + 1) % 3];
  if (sky) sky.setThemePref(next);
  else {
    try { localStorage.setItem('chronogram.theme', next); } catch (e) { }
    document.documentElement.dataset.theme = next === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : next;
  }
  syncThemeBtn();
  showToast(THEME_LABELS[next]);
}
$('themeBtn').addEventListener('click', toggleTheme);
syncThemeBtn();
themeSelect.addEventListener('change', function() {
  if (sky) sky.setThemePref(themeSelect.value);
  else {
    try { localStorage.setItem('chronogram.theme', themeSelect.value); } catch (e) { }
    document.documentElement.dataset.theme = themeSelect.value === 'dark' ? 'dark' : 'light';
  }
  syncThemeBtn();
});

let globeTried = false;
let worldRows = [];
let worldPaintedAt = 0;
let dailyDay = null;
let dailyPosts = [];
let dailySeq = 0;
let toastTimer = 0;
let mentionMatches = [];
let mentionIndex = 0;
let mentionStart = -1;
let cameraStream = null;
let promptList = null;
let collabBoards = [];
let collabInvites = [];
let collabMembers = new Map();
let collabItems = new Map();
let collabOpenId = null;
let pendingCollabId = null;
let collabLoaded = false;
let itemObjectUrl = null;
let itemKey = null;
let notifBoards = new Map();
let feedbackKind = 'idea';
let songMode = 'spotify';
let boardData = [];
let boardMode = 'everyone';
let boardSeq = 0;
let showEvents = true;
let prefsFor = null;
let eventsList = [];
let eventsUnavailable = false;
let editingEvent = null;
let dayOpenDate = null;
let cameraFacing = 'user';

function h(tag, className, text) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (text !== undefined && text !== null) e.textContent = text;
  return e;
}

function clockLoader(size) {
  const c = h('span', 'clock-load' + (size ? ' ' + size : ''));
  c.setAttribute('aria-hidden', 'true');
  c.append(document.createElement('i'), document.createElement('b'));
  return c;
}

function setLoading(el, text) {
  el.replaceChildren(clockLoader(), h('span', null, text || 'One moment…'));
  el.className = 'note loading';
  el.hidden = false;
}

function setNote(el, text, isError) {
  el.replaceChildren(document.createTextNode(text));
  el.className = isError ? 'note error' : 'note';
  el.hidden = false;
}

function pad2(n) { return String(n).padStart(2, '0'); }

function hashStr(s) {
  let hash = 0;
  for (const ch of String(s)) hash = (hash * 31 + ch.charCodeAt(0)) % 100003;
  return hash;
}
function hueFromName(name) { return hashStr(name) % 360; }

function explain(error) {
  const msg = (error && error.message) || 'Unknown error';
  if ((error && error.code === '42501') || /permission denied|row-level security/i.test(msg)) {
    return 'Supabase is missing permissions for this. Run the latest setup.sql in the Supabase SQL Editor and try again. (' + msg + ')';
  }
  if (/bucket not found/i.test(msg)) {
    return 'The picture storage bucket doesn’t exist yet. Run the latest setup.sql in the Supabase SQL Editor. (' + msg + ')';
  }
  return msg;
}

const fmtCache = new Map();
const FORMATS = {
  time:    ['en-US', { hour: 'numeric', minute: '2-digit' }],
  timesec: ['en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit' }],
  day:     ['en-US', { year: 'numeric', month: '2-digit', day: '2-digit' }],
  hms:     ['en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }],
  offset:  ['en-US', { timeZoneName: 'shortOffset' }]
};
function getFmt(kind, tz) {
  const key = kind + '|' + tz;
  let f = fmtCache.get(key);
  if (f) return f;
  const spec = FORMATS[kind];
  try {
    f = new Intl.DateTimeFormat(spec[0], Object.assign({ timeZone: tz }, spec[1]));
  } catch (e) {
    f = new Intl.DateTimeFormat(spec[0], Object.assign({ timeZone: 'UTC' }, spec[1]));
  }
  fmtCache.set(key, f);
  return f;
}

function formatTime(date, tz, seconds) {
  const opts = seconds ? { hour: 'numeric', minute: '2-digit', second: '2-digit', timeZone: tz }
                       : { hour: 'numeric', minute: '2-digit', timeZone: tz };
  try { return date.toLocaleTimeString(undefined, opts); }
  catch (e) { return getFmt(seconds ? 'timesec' : 'time', 'UTC').format(date); }
}
function dayStr(tz, date) {
  const parts = getFmt('day', tz).formatToParts(date || new Date());
  const g = (t) => parts.find(p => p.type === t).value;
  return g('year') + '-' + g('month') + '-' + g('day');
}
function hmsOf(tz, date) {
  const parts = getFmt('hms', tz).formatToParts(date || new Date());
  const g = (t) => Number(parts.find(p => p.type === t).value);
  return { h: g('hour'), m: g('minute'), s: g('second') };
}
function offsetLabel(tz) {
  const part = getFmt('offset', tz).formatToParts(new Date()).find(p => p.type === 'timeZoneName');
  return part ? part.value : '';
}
function locOf(p) {
  if (!p || p.location_lat == null || p.location_lon == null || !p.location_name) return null;
  return { lat: Number(p.location_lat), lon: Number(p.location_lon), name: p.location_name };
}
function placeOf(p, tz) { const l = locOf(p); return l ? l.name : cityOf(tz); }
function cityOf(tz) { return String(tz || 'UTC').split('/').pop().replace(/_/g, ' '); }
function shiftDay(str, n) {
  return new Date(Date.parse(str + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
}

function tzOf(person) { return (person && person.tz) || 'UTC'; }
function myTz() {
  const me = peopleById.get(currentUserId);
  return (me && me.tz) || deviceTz();
}
function myToday() { return dayStr(myTz()); }

function secondsToMidnight(tz) {
  const t = hmsOf(tz);
  return 86400 - (t.h * 3600 + t.m * 60 + t.s);
}
function fmtCountdown(sec) {
  return Math.floor(sec / 3600) + 'h ' + pad2(Math.floor((sec % 3600) / 60)) + 'm ' + pad2(sec % 60) + 's';
}

function prettyDate(str) {
  const today = myToday();
  if (str === today) return 'Today';
  if (str === shiftDay(today, -1)) return 'Yesterday';
  return new Date(str + 'T12:00:00Z').toLocaleDateString(undefined, {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
  });
}
function shortDate(str) {
  return new Date(str + 'T12:00:00Z').toLocaleDateString(undefined, {
    day: 'numeric', month: 'short', timeZone: 'UTC'
  });
}

function postedAt(post, isMine) {
  const when = new Date(post.created_at);
  const yourTz = myTz();
  const theirTz = isMine ? yourTz : tzOf(personOf(post.user_id));
  const theirs = formatTime(when, theirTz);
  if (isMine || theirTz === yourTz) return 'Posted ' + theirs;
  const yours = formatTime(when, yourTz);
  const theirDay = dayStr(theirTz, when);
  const yourDay = dayStr(yourTz, when);
  if (theirs === yours && theirDay === yourDay) return 'Posted ' + theirs;
  let theirLabel = theirs;
  if (theirDay !== yourDay) {
    let weekday = '';
    try { weekday = when.toLocaleDateString(undefined, { weekday: 'short', timeZone: theirTz }); } catch (e) { weekday = ''; }
    if (weekday) theirLabel = weekday + ' ' + theirs;
  }
  return 'Posted ' + theirLabel + ' their time · ' + yours + ' yours';
}

function clockEl(tz, seconds) {
  const wrap = h('span', 'clock');
  wrap.dataset.tz = tz;
  if (seconds) wrap.dataset.seconds = '1';
  wrap.append(h('span', 'phase'), h('span', 'clock-time'));
  paintClock(wrap);
  return wrap;
}
function paintClock(el) {
  const tz = el.dataset.tz;
  const now = new Date();
  const text = formatTime(now, tz, el.dataset.seconds === '1');
  const timeEl = el.lastChild;
  if (timeEl.textContent !== text) timeEl.textContent = text;
  const hr = hmsOf(tz, now).h;
  el.dataset.phase = hr >= 6 && hr < 18 ? 'day' : 'night';
}
async function renderWorld() {
  if (!people.length) { worldCard.hidden = true; return; }
  if (!globeTried) {
    globeTried = true;
    try { globeMod = await import('./globe.js'); } catch (e) { console.warn('The globe is unavailable (is globe.js uploaded?)', e); }
  }
  if (!globeMod || !currentUserId) { worldCard.hidden = true; return; }
  worldCard.hidden = false;

  const list = people.map(function(p) {
    const mine = p.id === currentUserId;
    return { id: p.id, name: mine ? 'You' : nameOf(p), initial: nameOf(p), avatar: imageUrl(p.avatar_path) || null, tz: mine ? myTz() : tzOf(p), mine: mine, loc: locOf(p), city: placeOf(p, mine ? myTz() : tzOf(p)) };
  });
  if (!globe) {
    globe = globeMod.createGlobe(worldCanvas, {
      still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      label: function(p, day) {
        return p.name + ' · ' + p.city + ' · ' + formatTime(new Date(), p.tz) + ' · ' + (day ? 'daytime' : 'night');
      },
      onSelect: function(p) { markWorldRow(p.id); },
      onZoom: function(z) { $('worldZoomOut').hidden = z < 1.05; }
    });
  }
  globe.setPeople(list);
  globe.start();

  worldList.replaceChildren();
  worldRows = [];
  list.map(p => Object.assign({ lon: p.loc ? p.loc.lon : globeMod.coordsOf(p.tz).lon }, p))
    .sort((a, b) => b.lon - a.lon)
    .forEach(function(p) {
      const person = personOf(p.id);
      const row = h('li', null);
      const btn = h('button', 'world-row' + (p.mine ? ' mine' : ''));
      btn.type = 'button';
      btn.dataset.id = p.id;
      const text = h('span', 'wr-text');
      text.append(h('span', 'wr-name', p.name), h('span', 'wr-city', p.city));
      const tod = h('i', 'wr-tod');
      const clock = clockEl(p.tz, false);
      btn.append(avatarEl(person, 'xs'), text, clock, tod);
      btn.addEventListener('click', function() { globe.focus(p.id); markWorldRow(p.id); });
      row.appendChild(btn);
      worldList.appendChild(row);
      worldRows.push({ tz: p.tz, loc: p.loc, tod: tod, btn: btn });
    });
  worldPaintedAt = 0;
  paintWorld();
}

function markWorldRow(id) {
  worldRows.forEach(r => r.btn.classList.toggle('picked', r.btn.dataset.id === id));
}

function paintWorld() {
  if (!globeMod || worldCard.hidden) return;
  const now = Date.now();
  if (now - worldPaintedAt < 20000) return;
  worldPaintedAt = now;
  const sun = globeMod.sunPoint(new Date(now));
  worldRows.forEach(function(r) {
    const c = r.loc || globeMod.coordsOf(r.tz);
    const day = globeMod.isDay(c.lat, c.lon, sun);
    r.tod.className = 'wr-tod ' + (day ? 'day' : 'night');
    r.tod.title = day ? 'Daytime there' : 'Night-time there';
  });
  const d = new Date(now);
  worldNow.textContent = 'UTC ' + String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0');
}

function updateClocks() {
  document.querySelectorAll('.clock').forEach(paintClock);
  paintWorld();
  const stamp = document.getElementById('nowStamp');
  if (stamp) {
    const tz = myTz();
    const text = cityOf(tz) + ' · ' + formatTime(new Date(), tz) + ' · ' + offsetLabel(tz);
    if (stamp.textContent !== text) stamp.textContent = text;
  }
  const text = fmtCountdown(secondsToMidnight(myTz()));
  document.querySelectorAll('.countdown').forEach(el => { el.textContent = text; });

  if (renderedDay && !rolloverBusy && myToday() !== renderedDay) {
    rolloverBusy = true;
    refresh().finally(function() { rolloverBusy = false; });
  }
}

function personOf(id) {
  const p = peopleById.get(id);
  if (p) return p;
  return {
    id: id,
    username: id === currentUserId ? (currentUsername || 'you') : 'unknown',
    display_name: id === currentUserId ? (currentDisplay || 'You') : 'Someone',
    bio: null,
    avatar_path: null,
    tz: id === currentUserId ? deviceTz() : null
  };
}

function imageUrl(path) {
  if (typeof path !== 'string' || !IMAGE_PATH.test(path)) return null;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

function avatarEl(person, size) {
  const name = nameOf(person) || '?';
  const box = h('span', 'avatar avatar-' + size);
  const letter = function() {
    box.replaceChildren();
    box.classList.add('avatar-letter');
    box.style.setProperty('--hue', hueFromName(name));
    box.textContent = name.charAt(0).toUpperCase();
  };
  const url = person ? imageUrl(person.avatar_path) : null;
  if (url) {
    const img = document.createElement('img');
    img.alt = '';
    img.loading = 'lazy';
    img.src = url;
    img.addEventListener('error', letter);
    box.appendChild(img);
  } else {
    letter();
  }
  return box;
}

const FLAME_SVG =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
  '<path class="f-out" d="M12 1.8c.6 3.1-.9 4.9-2.5 6.7C8 10.2 6.2 12.2 6.2 15.2a5.8 5.8 0 0 0 11.6 0c0-2.2-.9-3.9-2.1-5.3-.1 1.5-.7 2.6-1.7 3.2.5-3.3-.5-7.7-2-11.3z"/>' +
  '<path class="f-in" d="M12 21.6a3.3 3.3 0 0 1-3.3-3.3c0-1.7 1.1-2.7 2.1-3.8.3 1 .9 1.6 1.6 1.8.8-.6 1.5-1.3 1.5-2.4.9.9 1.4 2.1 1.4 3.5a3.3 3.3 0 0 1-3.3 3.2z"/>' +
  '</svg>';

function tierOf(n) {
  if (n >= 30) return 'legend';
  if (n >= 14) return 'blaze';
  if (n >= 7) return 'hot';
  if (n >= 3) return 'warm';
  if (n >= 1) return 'spark';
  return 'none';
}

function flameEl(n) {
  const el = h('span', 'flame tier-' + tierOf(n));
  el.innerHTML = FLAME_SVG;
  return el;
}

function streakChip(n, quiet) {
  if (!n || n < 1) return null;
  const chip = h('span', 'streak tier-' + tierOf(n) + (quiet ? ' quiet' : ''));
  chip.title = n + '-day streak';
  chip.append(flameEl(n), h('b', null, String(n)));
  return chip;
}

function streakStats(dates, tz) {
  const set = new Set(dates);
  const sorted = Array.from(set).sort();
  let longest = 0;
  let run = 0;
  let prev = null;
  sorted.forEach(function(d) {
    run = prev && shiftDay(prev, 1) === d ? run + 1 : 1;
    if (run > longest) longest = run;
    prev = d;
  });
  let day = dayStr(tz);
  if (!set.has(day)) day = shiftDay(day, -1);
  let current = 0;
  while (set.has(day)) { current++; day = shiftDay(day, -1); }
  return { current: current, longest: longest, total: set.size };
}

function statsOf(userId) {
  return streaks.get(userId) || { current: 0, longest: 0, total: 0 };
}
function myStats() {
  return streaks.get(currentUserId) || streakStats(Array.from(myDays), myTz());
}

function countUp(el, to) {
  if (REDUCED_MOTION || to <= 1) { el.textContent = String(to); return; }
  const t0 = performance.now();
  const dur = 800;
  function step(t) {
    const k = Math.min(1, (t - t0) / dur);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
    if (k < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function burstConfetti(count) {
  if (REDUCED_MOTION) return;
  const ctx = confettiCanvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const W = window.innerWidth;
  const H = window.innerHeight;
  confettiCanvas.width = W * dpr;
  confettiCanvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = ['#e60023', '#ffb020', '#ff8a00', '#2f8bff', '#0a7a35', '#8a5cff', '#ff5fa2'];
  const parts = [];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2;
    const speed = 7 + Math.random() * 11;
    parts.push({
      x: W / 2, y: H * 0.5,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
      r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.4,
      c: colors[Math.floor(Math.random() * colors.length)], life: 0
    });
  }
  cancelAnimationFrame(confettiRaf);
  function frame() {
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    parts.forEach(function(p) {
      p.life++;
      p.vx *= 0.99;
      p.vy = p.vy * 0.99 + 0.35;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      if (p.y < H + 20 && p.life < 230) {
        alive++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.globalAlpha = Math.min(1, (230 - p.life) / 60);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
    });
    if (alive) confettiRaf = requestAnimationFrame(frame);
    else ctx.clearRect(0, 0, W, H);
  }
  frame();
}

function hideCelebration() {
  clearTimeout(celebrateTimer);
  celebrateEl.hidden = true;
  celebrateEl.replaceChildren();
}
celebrateEl.addEventListener('click', hideCelebration);

function celebrate(n) {
  const milestone = MILESTONES.indexOf(n) !== -1;
  if (!milestone) {
    showToast(n === 1 ? 'Streak started. Come back tomorrow!' : n + '-day streak. See you tomorrow!', 'streak');
    return;
  }
  burstConfetti(240);

  const card = h('div', 'celebrate-card tier-' + tierOf(n));
  card.appendChild(h('span', 'ribbon', 'New badge unlocked'));
  card.appendChild(h('div')).appendChild(flameEl(n));
  const num = h('p', 'celebrate-num');
  const numText = h('span', null, '0');
  num.append(numText, h('small', null, n === 1 ? 'day streak started' : 'day streak'));
  card.appendChild(num);
  card.appendChild(h('p', 'celebrate-msg',
    n + ' days in a row. That’s a real habit now.'));

  celebrateEl.replaceChildren(card);
  celebrateEl.hidden = false;
  countUp(numText, n);
  clearTimeout(celebrateTimer);
  celebrateTimer = setTimeout(hideCelebration, 4500);
}

function toUrl(s) {
  return new URL(/^[a-z][a-z0-9+.-]*:/i.test(s) ? s : 'https://' + s);
}

function parseSpotifyTrack(input) {
  const s = String(input || '').trim();
  let m = s.match(/^spotify:track:([A-Za-z0-9]{22})$/);
  if (m) return m[1];
  try {
    const u = toUrl(s);
    if (u.hostname !== 'open.spotify.com') return null;
    m = u.pathname.match(/^\/(?:intl-[a-z-]+\/)?track\/([A-Za-z0-9]{22})\/?$/i);
    return m ? m[1] : null;
  } catch (e) {
    return null;
  }
}

function parseYouTube(input) {
  const s = String(input || '').trim();
  try {
    const u = toUrl(s);
    const host = u.hostname.replace(/^(www|m|music)\./, '');
    let id = null;
    if (host === 'youtu.be') {
      id = u.pathname.slice(1).split('/')[0];
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (u.pathname === '/watch') {
        id = u.searchParams.get('v');
      } else {
        const m = u.pathname.match(/^\/(?:shorts|embed|live|v)\/([^/?]+)/);
        if (m) id = m[1];
      }
    }
    return id && YOUTUBE_ID.test(id) ? id : null;
  } catch (e) {
    return null;
  }
}

function parseMedia(input) {
  const sp = parseSpotifyTrack(input);
  if (sp) return { kind: 'spotify', id: sp };
  const yt = parseYouTube(input);
  if (yt) return { kind: 'youtube', id: yt };
  return null;
}

const PLATFORMS = {
  'instagram.com': 'Instagram', 'tiktok.com': 'TikTok', 'x.com': 'X', 'twitter.com': 'X',
  'facebook.com': 'Facebook', 'fb.watch': 'Facebook', 'threads.net': 'Threads', 'threads.com': 'Threads',
  'bsky.app': 'Bluesky', 'reddit.com': 'Reddit', 'pinterest.com': 'Pinterest', 'pin.it': 'Pinterest',
  'vimeo.com': 'Vimeo', 'twitch.tv': 'Twitch', 'soundcloud.com': 'SoundCloud', 'snapchat.com': 'Snapchat',
  'linkedin.com': 'LinkedIn', 'tumblr.com': 'Tumblr', 'youtube.com': 'YouTube', 'youtu.be': 'YouTube',
  'spotify.com': 'Spotify', 'letterboxd.com': 'Letterboxd', 'behance.net': 'Behance', 'dribbble.com': 'Dribbble'
};
function platformOf(host) {
  const parts = host.split('.');
  for (let i = 0; i < parts.length - 1; i++) {
    const name = PLATFORMS[parts.slice(i).join('.')];
    if (name) return name;
  }
  return null;
}
function parseSocial(input) {
  let raw = String(input || '').trim();
  if (!raw || /\s/.test(raw)) return null;
  const yt = parseYouTube(raw);
  if (yt) return { kind: 'youtube', id: yt };
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw)) raw = 'https://' + raw;
  let u;
  try { u = new URL(raw); } catch (e) { return null; }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
  if (u.username || u.password) return null;
  const host = u.hostname.toLowerCase();
  if (host.indexOf('.') < 1 || /^\d+(\.\d+){3}$/.test(host) || !/^[a-z0-9.-]+$/.test(host)) return null;
  if (u.href.length > 2000) return null;
  return { kind: 'link', url: u.href, host: host.replace(/^www\./, '') };
}

function linkCard(url) {
  const found = parseSocial(url);
  if (!found || found.kind !== 'link') return h('p', 'note', 'This link is not valid.');
  const a = document.createElement('a');
  a.className = 'link-card';
  a.href = found.url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer nofollow';
  const u = new URL(found.url);
  const path = (u.pathname === '/' ? '' : u.pathname) + u.search;
  const shown = (found.host + path).slice(0, 48) + ((found.host + path).length > 48 ? '…' : '');
  const text = h('span', 'lc-text');
  text.append(h('span', 'lc-platform', platformOf(found.host) || found.host), h('span', 'lc-url', shown));
  a.append(h('span', 'lc-icon', '↗'), text, h('span', 'lc-open', 'Open'));
  return a;
}

async function fetchJson(url) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (res.status === 404 || res.status === 401) return { missing: true };
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchInfo(kind, id) {
  if (kind === 'spotify') {
    const json = await fetchJson('https://open.spotify.com/oembed?url=' +
      encodeURIComponent('https://open.spotify.com/track/' + id));
    if (!json) return null;
    if (json.missing) return { missing: true };
    return {
      title: json.title ? String(json.title).slice(0, 200) : null,
      cover: safeCover(json.thumbnail_url)
    };
  }
  const json = await fetchJson('https://www.youtube.com/oembed?format=json&url=' +
    encodeURIComponent('https://www.youtube.com/watch?v=' + id));
  if (!json) return null;
  if (json.missing) return { missing: true };
  return { title: json.title ? String(json.title).slice(0, 200) : null, cover: null };
}

function safeCover(url) {
  return typeof url === 'string' && SPOTIFY_CDN.test(url) ? url : null;
}

const FULL_SIDE = 1440;
const THUMB_SIDE = 480;

function encodeCanvas(canvas, preferWebp, quality) {
  return new Promise(function(resolve) {
    const tryType = function(type, fill) {
      let c = canvas;
      if (fill) {
        c = document.createElement('canvas');
        c.width = canvas.width;
        c.height = canvas.height;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(canvas, 0, 0);
      }
      c.toBlob(function(blob) { resolve(blob); }, type, quality);
    };
    if (preferWebp) {
      canvas.toBlob(function(blob) {
        if (blob && blob.type === 'image/webp') resolve(blob);
        else tryType('image/jpeg', true);
      }, 'image/webp', quality);
    } else {
      tryType('image/jpeg', true);
    }
  });
}

function drawScaled(bmp, side) {
  const scale = Math.min(1, side / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bmp.width * scale));
  canvas.height = Math.max(1, Math.round(bmp.height * scale));
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return canvas;
}

function isHeicFile(file) {
  return /^image\/hei[cf]/i.test(file.type) || /\.(heic|heif)$/i.test(file.name || '');
}

function jpegFile(blob, name) {
  return new File([blob], (name || 'photo').replace(/\.[^.]+$/, '') + '.jpg', { type: 'image/jpeg', lastModified: Date.now() });
}

let heicLib = null;

async function heicToJpeg(file) {
  try {
    const bmp = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = bmp.width;
    canvas.height = bmp.height;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bmp, 0, 0);
    bmp.close();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.92));
    if (blob) return jpegFile(blob, file.name);
  } catch (e) { }
  if (!heicLib) heicLib = import(HEIC_LIB);
  const lib = await heicLib.catch(function(err) { heicLib = null; throw err; });
  const out = await lib.heicTo({ blob: file, type: 'image/jpeg', quality: 0.92 });
  return jpegFile(out, file.name);
}

async function resolvePicked(input, hintEl) {
  const file = input.files[0];
  if (!file || !isHeicFile(file)) return file;
  hintEl.textContent = 'Converting your iPhone photo…';
  let jpg = null;
  try { jpg = await heicToJpeg(file); } catch (e) { console.warn('HEIC conversion failed', e); }
  if (input.files[0] !== file) return null;
  if (!jpg) {
    input.value = '';
    hintEl.textContent = 'Couldn’t read that HEIC photo. Check your connection, or export it as a JPG and try again.';
    return null;
  }
  hintEl.textContent = '';
  const dt = new DataTransfer();
  dt.items.add(jpg);
  input.files = dt.files;
  return jpg;
}

async function prepareImages(file) {
  if (file.type === 'image/gif') return { full: file, thumb: null };
  try {
    const bmp = await createImageBitmap(file);
    const fullCanvas = drawScaled(bmp, FULL_SIDE);
    const fullBlob = await encodeCanvas(fullCanvas, true, 0.78);
    if (!fullBlob || !IMAGE_TYPES[fullBlob.type]) { bmp.close(); return { full: file, thumb: null }; }
    const thumbCanvas = drawScaled(bmp, THUMB_SIDE);
    bmp.close();
    const thumbBlob = await encodeCanvas(thumbCanvas, fullBlob.type === 'image/webp', 0.7);
    if (fullBlob.size >= file.size && file.size <= 400 * 1024) {
      return { full: file, thumb: null };
    }
    const sameType = thumbBlob && thumbBlob.type === fullBlob.type;
    return { full: fullBlob, thumb: sameType ? thumbBlob : null };
  } catch (e) {
    console.warn('Could not compress the picture; uploading it as it is.', e);
    return { full: file, thumb: null };
  }
}

async function uploadPicture(file) {
  const made = await prepareImages(file);
  const ext = IMAGE_TYPES[made.full.type];
  if (!ext || made.full.size > MAX_UPLOAD_BYTES) return { tooBig: true };
  const stem = currentUserId + '/' + (made.thumb && (ext === 'webp' || ext === 'jpg') ? 'c' : '') + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
  const path = stem + '.' + ext;
  const up = await supabase.storage.from(BUCKET).upload(path, made.full, { contentType: made.full.type, cacheControl: '31536000' });
  if (up.error) return { error: up.error };
  if (made.thumb && THUMB_PATH.test(path)) {
    const tp = thumbPathOf(path);
    const tu = await supabase.storage.from(BUCKET).upload(tp, made.thumb, { contentType: made.thumb.type, cacheControl: '31536000' });
    if (tu.error) console.warn('Thumbnail upload failed; the full picture will be used instead.', tu.error);
  }
  return { path: path };
}

async function makeAvatar(file) {
  const bmp = await createImageBitmap(file);
  const side = Math.min(bmp.width, bmp.height);
  const sx = (bmp.width - side) / 2;
  const sy = (bmp.height - side) / 2;
  const canvas = document.createElement('canvas');
  canvas.width = AVATAR_SIZE;
  canvas.height = AVATAR_SIZE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);
  ctx.drawImage(bmp, sx, sy, side, side, 0, 0, AVATAR_SIZE, AVATAR_SIZE);
  bmp.close();
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.9));
  if (!blob) throw new Error('Could not process that picture.');
  return blob;
}

function spotifyEmbed(id) {
  if (!SPOTIFY_ID.test(id)) return h('p', 'note', 'This song link is not valid.');
  const frame = document.createElement('iframe');
  frame.className = 'spotify-embed';
  frame.src = 'https://open.spotify.com/embed/track/' + id;
  frame.title = 'Spotify player';
  frame.loading = 'lazy';
  frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
  return frame;
}

function youtubeEmbed(id) {
  if (!YOUTUBE_ID.test(id)) return h('p', 'note', 'This video link is not valid.');
  const wrap = h('div', 'video-frame');
  const frame = document.createElement('iframe');
  frame.src = 'https://www.youtube-nocookie.com/embed/' + id;
  frame.title = 'YouTube video player';
  frame.loading = 'lazy';
  frame.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allowFullscreen = true;
  wrap.appendChild(frame);
  return wrap;
}

function imageView(post) {
  const url = imageUrl(post.image_path);
  if (!url) return h('p', 'note', 'This picture is unavailable.');
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  const img = document.createElement('img');
  img.className = 'post-image';
  img.src = url;
  img.alt = post.caption || 'Posted picture';
  img.decoding = 'async';
  const preview = thumbUrlOf(post.image_path);
  if (preview && preview !== url) {
    img.classList.add('blur-up');
    img.style.backgroundImage = 'url("' + preview + '")';
    img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
    img.addEventListener('error', () => img.classList.add('loaded'), { once: true });
    if (img.complete && img.naturalWidth) img.classList.add('loaded');
  }
  link.appendChild(img);
  return link;
}

function mediaEmbed(post) {
  if (post.kind === 'blink_video') {
    const wrap = h('div', 'blink-media');
    wrap.appendChild(imageView(post));
    wrap.appendChild(youtubeEmbed(post.media_id));
    return wrap;
  }
  if (post.kind === 'blink_link') {
    const wrap = h('div', 'blink-media');
    wrap.appendChild(imageView(post));
    wrap.appendChild(linkCard(post.media_url));
    return wrap;
  }
  if (post.kind === 'blink') {
    const wrap = h('div', 'blink-media');
    wrap.appendChild(imageView(post));
    wrap.appendChild(spotifyEmbed(post.media_id));
    return wrap;
  }
  if (post.kind === 'spotify') return spotifyEmbed(post.media_id);
  if (post.kind === 'youtube') return youtubeEmbed(post.media_id);
  if (post.kind === 'image' || post.kind === 'photo') return imageView(post);
  return h('p', 'note', 'This post type is not supported.');
}

const THUMB_PATH = /^[0-9a-f-]{36}\/c\d+-[a-z0-9]+\.(webp|jpg)$/;
function thumbPathOf(path) { return typeof path === 'string' && THUMB_PATH.test(path) ? path.replace(/\.(webp|jpg)$/, '_t.$1') : null; }
function thumbUrlOf(path) { const t = thumbPathOf(path); return (t && imageUrl(t)) || imageUrl(path); }
function imageFiles(path) { const t = thumbPathOf(path); return t ? [path, t] : [path]; }

function fadeIn(img) {
  img.classList.add('fade-img');
  const done = () => img.classList.add('loaded');
  if (img.complete && img.naturalWidth) done();
  else {
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  }
}

function bindThumb(img, post) {
  img.decoding = 'async';
  fadeIn(img);
  img.addEventListener('error', function() {
    const full = imageUrl(post.image_path);
    if (full && img.src !== full) img.src = full;
  }, { once: true });
}

function thumbOf(post) {
  if (post.kind === 'blink' || post.kind === 'blink_video' || post.kind === 'blink_link' || post.kind === 'photo') return thumbUrlOf(post.image_path) || safeCover(post.cover_url);
  if (post.kind === 'spotify') return safeCover(post.cover_url);
  if (post.kind === 'youtube' && YOUTUBE_ID.test(post.media_id)) {
    return 'https://i.ytimg.com/vi/' + post.media_id + '/mqdefault.jpg';
  }
  if (post.kind === 'image') return thumbUrlOf(post.image_path);
  return null;
}

function originalLink(post) {
  if ((post.kind === 'spotify' || post.kind === 'blink') && SPOTIFY_ID.test(post.media_id)) {
    return { href: 'https://open.spotify.com/track/' + post.media_id, text: 'Open in Spotify' };
  }
  if ((post.kind === 'youtube' || post.kind === 'blink_video') && YOUTUBE_ID.test(post.media_id)) {
    return { href: 'https://www.youtube.com/watch?v=' + post.media_id, text: 'Watch on YouTube' };
  }
  if (post.kind === 'blink_link') {
    const found = parseSocial(post.media_url);
    if (found && found.kind === 'link') return { href: found.url, text: 'Open on ' + (platformOf(found.host) || found.host) };
  }
  if (post.kind === 'image' && imageUrl(post.image_path)) {
    return { href: imageUrl(post.image_path), text: 'Open full size' };
  }
  return null;
}

toggleLink.addEventListener('click', function(event) {
  event.preventDefault();
  isRegisterMode = !isRegisterMode;
  setMessage('');
  displayNameInput.hidden = !isRegisterMode;
  displayNameInput.required = isRegisterMode;
  handleField.hidden = !isRegisterMode;
  handleInput.required = isRegisterMode;
  handleHint.hidden = !isRegisterMode;
  $('consentLine').hidden = !isRegisterMode;
  $('forgotRow').hidden = isRegisterMode;
  if (isRegisterMode) setHandleHint('', '');
  if (isRegisterMode) {
    authHeading.textContent = 'Register';
    authSubmit.textContent = 'Create account';
    toggleText.textContent = 'Already have an account?';
    toggleLink.textContent = 'Log in';
    $('password').autocomplete = 'new-password';
  } else {
    authHeading.textContent = 'Log in';
    authSubmit.textContent = 'Log in';
    toggleText.textContent = 'No account yet?';
    toggleLink.textContent = 'Register';
    $('password').autocomplete = 'current-password';
  }
});

const HANDLE_PERMANENT = 'Permanent: your username can’t be changed later. 3–20 letters, numbers or underscores.';
function setHandleHint(text, kind) {
  handleHint.textContent = text || HANDLE_PERMANENT;
  handleHint.className = 'hint handle-hint' + (kind ? ' ' + kind : '');
}

async function handleIsFree(handle) {
  try {
    const { data, error } = await supabase.rpc('username_available', { wanted: handle });
    if (error) { console.warn(error); return null; }
    return data === true;
  } catch (e) {
    return null;
  }
}

let handleTimer = 0;
let handleSeq = 0;
handleInput.addEventListener('input', function() {
  const v = handleInput.value.trim().replace(/^@/, '').toLowerCase();
  if (handleInput.value !== v) handleInput.value = v;
  clearTimeout(handleTimer);
  if (!v) { setHandleHint('', ''); return; }
  if (!HANDLE_RE.test(v)) {
    setHandleHint(v.length < 3 ? 'At least 3 characters.' : 'Letters, numbers and underscores only (max 20).', 'bad');
    return;
  }
  setHandleHint('Checking…', '');
  const seq = ++handleSeq;
  handleTimer = setTimeout(async function() {
    const free = await handleIsFree(v);
    if (seq !== handleSeq) return;
    if (free === null) setHandleHint('', '');
    else setHandleHint(free ? '@' + v + ' is available' : '@' + v + ' is taken', free ? 'good' : 'bad');
  }, 350);
});

function setMessage(text, isSuccess) {
  authMessage.textContent = text;
  authMessage.className = isSuccess ? 'success' : 'error';
}

function setPostMessage(text) {
  postMessage.textContent = text;
}

$('forgotBtn').addEventListener('click', async function() {
  const email = $('email').value.trim();
  if (!email) {
    setMessage('Type your email above first, then tap “Forgot password?”.');
    $('email').focus();
    return;
  }
  setMessage('');
  const btn = $('forgotBtn');
  btn.disabled = true;
  try {
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    if (error) setMessage(error.message);
    else setMessage('If that email has an account, a reset link is on its way. Check your inbox and spam folder.', true);
  } catch (e) {
    setMessage('Couldn’t send the email. Try again in a moment.');
  }
  btn.disabled = false;
});

authForm.addEventListener('submit', async function(event) {
  event.preventDefault();
  setMessage('');

  const email = $('email').value.trim();
  const password = $('password').value;

  if (isRegisterMode) {
    const displayName = displayNameInput.value.trim();
    const handle = handleInput.value.trim().replace(/^@/, '').toLowerCase();
    if (!displayName) {
      setMessage('Please choose a display name.');
      return;
    }
    if (!HANDLE_RE.test(handle)) {
      setMessage('Usernames are 3–20 letters, numbers or underscores.');
      return;
    }
    const free = await handleIsFree(handle);
    if (free === false) {
      setMessage('@' + handle + ' is already taken. Try another username.');
      return;
    }
    if (!confirm('Your username will be @' + handle + ' and can’t be changed later. Continue?')) return;
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: { data: { username: handle, display_name: displayName, tz: deviceTz() } }
    });
    if (error) {
      setMessage(error.message);
      return;
    }
    if (!data.session) {
      setMessage('Almost done! Check your email and click the confirmation link, then log in.', true);
      authForm.reset();
      return;
    }
  } else {
    const { error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password
    });
    if (error) {
      setMessage(error.message);
      return;
    }
  }

  authForm.reset();
});

logoutBtn.addEventListener('click', async function() {
  profileDialog.close();
  await supabase.auth.signOut();
});

supabase.auth.onAuthStateChange(function(event, session) {
  if (event === 'PASSWORD_RECOVERY') setTimeout(openRecovery, 50);
  const newId = session ? session.user.id : null;
  if (newId === currentUserId) return;
  currentUserId = newId;
  setTimeout(function() {
    if (session) enterApp(session); else leaveApp();
  }, 0);
});

async function enterApp(session) {
  currentUsername = (session.user.user_metadata && session.user.user_metadata.username) || 'friend';
  currentDisplay = (session.user.user_metadata && session.user.user_metadata.display_name) || currentUsername;
  authSection.hidden = true;
  appSection.hidden = false;
  topbar.hidden = false;
  renderHeader();
  showView('home');

  await refresh();
  if (currentUserId !== session.user.id) return;
  applyRoute();
  clearInterval(clockTimer);
  clockTimer = setInterval(updateClocks, 1000);
  startNotifications();
  loadPrompt();
  feedbackBtn.hidden = false;
}

function leaveApp() {
  clearInterval(clockTimer);
  stopNotifications();
  currentUsername = null;
  currentDisplay = null;
  friendRows = [];
  friendsReady = false;
  people = [];
  peopleById = new Map();
  mineToday = null;
  myDays = new Set();
  rewindItems = [];
  rewindWait = null;
  rewindDay = '';
  rewindToken++;
  rewindCard.hidden = true;
  if (rewindDialog.open) rewindDialog.close();
  streaks = new Map();
  recentPosters = new Set();
  boardUserId = null;
  collabBoards = []; collabInvites = []; collabMembers = new Map(); collabItems = new Map();
  collabOpenId = null; pendingCollabId = null; collabLoaded = false; promptList = null;
  collabRoot.replaceChildren();
  occasions.replaceChildren(); occasions.hidden = true;
  promptCard.replaceChildren(); promptCard.hidden = true;
  [collabNewDialog, itemDialog, inviteDialog, feedbackDialog, aboutDialog, friendsDialog, accountDialog].forEach(d => { if (d.open) d.close(); });
  renderedDay = null;
  tzSyncTried = '';
  feed.replaceChildren();
  dailyBoard.hidden = true;
  worldCard.hidden = true;
  if (globe) globe.stop();
  worldRows = [];
  dailyGrid.replaceChildren();
  dailyDay = null;
  dailyPosts = [];
  fwGrid.replaceChildren();
  fwStack.replaceChildren();
  boardGrid.replaceChildren();
  boardHead.replaceChildren();
  boardMode = 'everyone'; eventsList = []; eventsUnavailable = false; prefsFor = null; editingEvent = null;
  boardBar.hidden = true;
  [eventDialog, dayDialog].forEach(d => { if (d.open) d.close(); });
  streakCard.replaceChildren();
  streakCard.hidden = true;
  profileBtn.replaceChildren();
  postForm.reset();
  clearSongPreview();
  clearVideoPreview();
  clearPicture();
  setSongMode('spotify');
  setPostMessage('');
  feedbackBtn.hidden = true;
  hideCelebration();
  if (cameraDialog.open) cameraDialog.close();
  if (postDialog.open) postDialog.close();
  if (profileDialog.open) profileDialog.close();
  setWidgetOpen(false);
  topbar.hidden = true;
  appSection.hidden = true;
  authSection.hidden = false;
  appNav = false;
  document.title = BASE_TITLE;
  replaceRoute('/');
}

function showView(name, keepScroll) {
  viewHome.hidden = name !== 'home';
  viewBoard.hidden = name !== 'board';
  viewCollabs.hidden = name !== 'collabs';
  tabCollabs.setAttribute('aria-pressed', String(name === 'collabs'));
  tabHome.setAttribute('aria-pressed', String(name === 'home'));
  tabMine.setAttribute('aria-pressed', String(name === 'board' && boardUserId === currentUserId));
  document.title = name === 'board' ? 'Boards · ' + BASE_TITLE : name === 'collabs' ? 'Collabs · ' + BASE_TITLE : BASE_TITLE;
  if (!keepScroll) window.scrollTo({ top: 0 });
}
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const BASE_TITLE = 'Chronogram';
let appNav = false;
let routeKeep = false;

function parseRoute() {
  let raw = '/';
  try { raw = decodeURIComponent((location.hash || '').replace(/^#/, '')) || '/'; } catch (e) { raw = '/'; }
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length) return { name: 'home' };
  if (parts[0] === 'boards') return { name: 'boards', mine: parts[1] === 'mine' };
  if (parts[0] === 'collabs') return { name: 'collabs', id: UUID_RE.test(parts[1] || '') ? parts[1].toLowerCase() : null };
  if (parts[0] === 'add' && parts[1]) return { name: 'add', handle: parts[1].replace(/^@/, '').toLowerCase() };
  if (parts[0].charAt(0) === '@' && parts[0].length > 1) return { name: 'friend', handle: parts[0].slice(1).toLowerCase() };
  return { name: 'home' };
}

function go(path, keepScroll) {
  if (!currentUserId) return;
  routeKeep = !!keepScroll;
  if (location.hash === '#' + path || (path === '/' && (location.hash === '' || location.hash === '#'))) {
    applyRoute();
    return;
  }
  appNav = true;
  location.hash = path;
}

function replaceRoute(path) {
  try { history.replaceState(history.state, '', location.pathname + location.search + '#' + path); } catch (e) { }
}

function goBack() {
  if (appNav && history.length > 1) history.back();
  else go('/');
}

function boardsPath() { return boardMode === 'mine' ? '/boards/mine' : '/boards'; }
function profilePath(p) { return p.id === currentUserId ? boardsPath() : '/@' + p.username; }

function applyRoute() {
  if (!currentUserId || appSection.hidden) return;
  const keep = routeKeep;
  routeKeep = false;
  document.querySelectorAll('dialog[open]').forEach(d => { if (d !== legalDialog && d !== recoveryDialog) d.close(); });
  if (!notifPanel.hidden) setNotifOpen(false);
  setWidgetOpen(false);
  const r = parseRoute();
  if (r.name === 'boards') {
    boardMode = r.mine ? 'mine' : 'everyone';
    showBoard(currentUserId, keep);
  } else if (r.name === 'collabs') {
    if (r.id) openCollabById(r.id); else showCollabs();
  } else if (r.name === 'friend') {
    const p = people.find(x => x.username === r.handle);
    if (!p) {
      replaceRoute('/');
      showView('home');
      showToast('@' + r.handle + ' isn’t one of your friends yet.');
      openFriends(r.handle);
    } else if (p.id === currentUserId) {
      showBoard(currentUserId, keep);
    } else {
      showBoard(p.id, keep);
    }
  } else if (r.name === 'add') {
    replaceRoute('/');
    showView('home');
    openFriends(r.handle);
  } else {
    showView('home', keep);
  }
}

const legalDialog = $('legalDialog');
const recoveryDialog = $('recoveryDialog');
const accountDialog = $('accountDialog');

function showLegal(doc) {
  const which = doc === 'privacy' ? 'privacy' : 'terms';
  legalDialog.querySelectorAll('[data-doc]').forEach(b => {
    const on = b.dataset.doc === which;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  $('docTerms').hidden = which !== 'terms';
  $('docPrivacy').hidden = which !== 'privacy';
  legalDialog.querySelector('.sheet').scrollTop = 0;
  if (!legalDialog.open) legalDialog.showModal();
}

function legalFromHash() {
  const first = (location.hash || '').replace(/^#\/?/, '').split('/')[0];
  if (first !== 'terms' && first !== 'privacy') return false;
  replaceRoute('/');
  showLegal(first);
  return true;
}

if (CONTACT_EMAIL) document.querySelectorAll('[data-contact]').forEach(el => {
  const link = document.createElement('a');
  link.href = 'mailto:' + CONTACT_EMAIL;
  link.textContent = CONTACT_EMAIL;
  el.replaceChildren(link);
});

document.querySelectorAll('[data-legal]').forEach(b => b.addEventListener('click', () => showLegal(b.dataset.legal)));
legalDialog.querySelectorAll('[data-doc]').forEach(b => b.addEventListener('click', () => showLegal(b.dataset.doc)));
$('legalClose').addEventListener('click', () => legalDialog.close());
legalDialog.addEventListener('click', e => { if (e.target === legalDialog) legalDialog.close(); });

window.addEventListener('hashchange', function() {
  if (legalFromHash()) return;
  applyRoute();
});

brandBtn.addEventListener('click', () => go('/'));
tabHome.addEventListener('click', () => go('/'));
tabMine.addEventListener('click', () => go(boardsPath()));
profileBtn.addEventListener('click', openProfile);

function renderHeader() {
  const me = personOf(currentUserId);
  profileBtn.replaceChildren(avatarEl(me, 'sm'));
  profileBtn.title = nameOf(me) + ' – edit profile';
}

async function refresh() {
  const [pRes, frRes, dtRes] = await Promise.all([
    supabase.from('profiles').select(PROFILE_COLS).order('username'),
    supabase.from('friendships').select('id, requester_id, addressee_id, status, created_at'),
    supabase.from('profile_details').select(DETAIL_COLS)
  ]);
  if (pRes.error) {
    console.error(pRes.error);
    setNote(feedNote, 'Could not load profiles: ' + explain(pRes.error), true);
    return;
  }
  if (frRes.error) {
    console.warn('Friendships unavailable (run the latest setup.sql):', frRes.error);
  }
  friendRows = frRes.error ? [] : frRes.data;
  friendsReady = !frRes.error;
  if (dtRes.error) console.warn('Profile details unavailable (run the latest setup.sql):', dtRes.error);
  const detailsById = new Map((dtRes.error ? [] : dtRes.data).map(d => [d.id, d]));
  pRes.data.forEach(p => Object.assign(p, detailsById.get(p.id) || {}));
  peopleById = new Map(pRes.data.map(p => [p.id, p]));
  const friendIds = new Set(friendRows.filter(f => f.status === 'accepted')
    .map(f => f.requester_id === currentUserId ? f.addressee_id : f.requester_id));
  people = pRes.data.filter(p => p.id === currentUserId || friendIds.has(p.id) || !friendsReady);

  const me = peopleById.get(currentUserId);
  if (me) {
    currentUsername = me.username || currentUsername;
    currentDisplay = me.display_name || currentDisplay;
    await syncTz();
  }

  const today = myToday();
  const since = new Date(Date.now() - FEED_HOURS * 3600 * 1000).toISOString();
  const [fRes, mRes, dRes, sRes] = await Promise.all([
    supabase.from('posts').select('user_id')
      .gte('created_at', since)
      .order('created_at', { ascending: false })
      .limit(FEED_LIMIT),
    supabase.from('posts').select(POST_COLS)
      .eq('user_id', currentUserId).eq('post_date', today).maybeSingle(),
    supabase.from('posts').select('post_date')
      .eq('user_id', currentUserId).gte('post_date', shiftDay(today, -13)),
    supabase.rpc('get_streaks')
  ]);

  const failed = fRes.error || mRes.error || dRes.error;
  if (failed) {
    console.error(failed);
    setNote(feedNote, 'Could not load posts: ' + explain(failed), true);
    return;
  }

  mineToday = mRes.data || null;
  myDays = new Set(dRes.data.map(r => r.post_date));
  recentPosters = new Set(fRes.data.map(p => p.user_id));
  if (mineToday) recentPosters.add(currentUserId);

  streaks = new Map();
  if (sRes.error) {
    console.warn('Streak totals unavailable (run the latest setup.sql):', sRes.error);
  } else {
    (sRes.data || []).forEach(function(r) {
      streaks.set(r.user_id, { current: r.current_streak, longest: r.longest_streak, total: r.total_posts });
    });
  }

  renderedDay = today;
  renderHeader();
  renderStreakCard();
  renderOccasions();
  renderPrompt();
  renderHome();
  loadNudges();
  loadRewind();
  loadDaily();
  renderFriends();
  renderFriendsCta();
  renderWorld();
  updateClocks();
  if (!viewBoard.hidden) showBoard(boardUserId || currentUserId, true);
}

const EXTRA_NOTABLE_DAYS = [];

const isLeap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

function notableDays(year) {
  if (notableCache.has(year)) return notableCache.get(year);
  const map = new Map();
  const add = (date, name, emoji) => {
    if (!map.has(date)) map.set(date, []);
    map.get(date).push({ name: name, emoji: emoji });
  };
  add(year + '-01-01', 'New Year’s Day', '🎆');
  add(year + '-12-25', 'Christmas Day', '🎄');
  add(year + '-12-31', 'New Year’s Eve', '🥂');
  EXTRA_NOTABLE_DAYS.forEach(function(x) {
    if (x.date && x.date.slice(0, 4) === String(year)) add(x.date, x.name, x.emoji);
    if (x.md) add(year + '-' + x.md, x.name, x.emoji);
  });
  notableCache.set(year, map);
  return map;
}
const notableCache = new Map();

function birthdayDate(person, year) {
  if (!person || !person.birth_month || !person.birth_day) return null;
  let d = person.birth_day;
  if (person.birth_month === 2 && d === 29 && !isLeap(year)) d = 28;
  return year + '-' + pad2(person.birth_month) + '-' + pad2(d);
}

function renderOccasions() {
  const today = myToday();
  const rows = [];
  for (let i = 0; i <= 7; i++) {
    const date = shiftDay(today, i);
    const year = Number(date.slice(0, 4));
    (notableDays(year).get(date) || []).forEach(function(n) {
      rows.push({ offset: i, emoji: n.emoji, text: n.name });
    });
    people.forEach(function(p) {
      if (birthdayDate(p, year) !== date) return;
      const mine = p.id === currentUserId;
      rows.push({
        offset: i, emoji: '🎂', birthday: true, mine: mine,
        text: i === 0 && mine ? 'Happy birthday, ' + nameOf(p) + '!' : (mine ? 'Your birthday' : nameOf(p) + '’s birthday')
      });
    });
  }
  occasions.replaceChildren();
  if (!rows.length) { occasions.hidden = true; return; }
  occasions.hidden = false;
  rows.slice(0, 4).forEach(function(r) {
    const row = h('div', 'occ-row' + (r.offset === 0 ? ' today' : '') + (r.birthday ? ' birthday' : ''));
    row.appendChild(h('span', 'occ-emoji', r.emoji));
    row.appendChild(h('span', 'occ-text', r.text));
    row.appendChild(h('span', 'occ-when', r.offset === 0 ? 'today' : r.offset === 1 ? 'tomorrow' : 'in ' + r.offset + ' days'));
    occasions.appendChild(row);
  });

  const mineToday_ = rows.find(r => r.mine && r.offset === 0);
  if (mineToday_) {
    const key = 'blinks-birthday-' + today;
    let seen = false;
    try { seen = localStorage.getItem(key) === '1'; localStorage.setItem(key, '1'); } catch (e) { }
    if (!seen) burstConfetti(160);
  }
}

async function loadPrompt() {
  const res = await supabase.from('prompts').select('id, text').order('id');
  if (res.error) {
    console.warn('Daily prompts unavailable (run the latest setup.sql):', res.error);
    promptList = [];
  } else {
    promptList = res.data;
  }
  renderPrompt();
}

function rewindEnabled() {
  try { return localStorage.getItem('chronogram.rewind') !== 'off'; } catch (e) { return true; }
}

function rewindDateFor(day, yearsBack) {
  const y = Number(day.slice(0, 4)) - yearsBack;
  let md = day.slice(5);
  if (md === '02-29' && !isLeap(y)) md = '02-28';
  return y + '-' + md;
}

function longDay(str) {
  return new Date(str + 'T12:00:00Z').toLocaleDateString(undefined, {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
  });
}

function yearsAgoText(n) { return n === 1 ? '1 year ago' : n + ' years ago'; }

async function loadRewind() {
  const today = myToday();
  if (!rewindEnabled()) { rewindCard.hidden = true; return; }
  if (rewindDay === today) { renderRewind(); return; }
  const token = ++rewindToken;
  const dates = [];
  for (let k = 1; k <= REWIND_YEARS; k++) dates.push(rewindDateFor(today, k));
  const [res, first] = await Promise.all([
    supabase.from('posts').select(POST_COLS).in('post_date', dates),
    supabase.from('posts').select('post_date').eq('user_id', currentUserId).order('post_date', { ascending: true }).limit(1)
  ]);
  if (token !== rewindToken) return;
  if (res.error || first.error) {
    console.warn('Rewind unavailable', res.error || first.error);
    rewindCard.hidden = true;
    return;
  }
  const rows = res.data || [];
  rewindItems = dates.map(function(date, i) {
    const mine = rows.find(r => r.user_id === currentUserId && r.post_date === date) || null;
    const friendIds = new Set(rows.filter(r => r.user_id !== currentUserId && r.post_date === date).map(r => r.user_id));
    return { years: i + 1, date: date, mine: mine, friends: Array.from(friendIds) };
  }).filter(x => x.mine);
  rewindWait = null;
  const firstDay = first.data && first.data[0] && first.data[0].post_date;
  if (!rewindItems.length && firstDay) {
    const arrives = rewindDateFor(firstDay, -1);
    if (arrives > today) {
      const span = Math.max(1, Math.round((Date.parse(arrives + 'T00:00:00Z') - Date.parse(firstDay + 'T00:00:00Z')) / 86400000));
      const gone = Math.round((Date.parse(today + 'T00:00:00Z') - Date.parse(firstDay + 'T00:00:00Z')) / 86400000);
      rewindWait = { arrives: arrives, gone: gone, pct: Math.max(1, Math.min(99, Math.round(gone / span * 100))) };
    }
  }
  rewindIndex = 0;
  rewindDay = today;
  renderRewind();
}

function rewindClock() {
  const c = h('span', 'clock-ic');
  c.setAttribute('aria-hidden', 'true');
  return c;
}

function rewindPhoto(post) {
  const wrap = h('div', 'rw-photo');
  const url = thumbOf(post);
  if (url) {
    const img = document.createElement('img');
    img.alt = post.caption || 'A moment from this day';
    img.decoding = 'async';
    img.src = url;
    fadeIn(img);
    wrap.appendChild(img);
  } else {
    wrap.classList.add('plain');
    wrap.appendChild(h('span', 'rw-kind', KIND_LABEL[post.kind] || 'Moment'));
  }
  return wrap;
}

function renderRewind() {
  rewindCard.replaceChildren();
  if (!rewindEnabled()) { rewindCard.hidden = true; return; }

  if (!rewindItems.length) {
    if (!rewindWait) { rewindCard.hidden = true; return; }
    const w = rewindWait;
    rewindCard.className = 'rewind card rw-wait';
    const ring = h('div', 'rw-ring');
    ring.style.setProperty('--p', w.pct + '%');
    ring.appendChild(h('span', '', w.pct + '%'));
    const head = h('div', 'rw-eyebrow');
    head.append(rewindClock(), document.createTextNode('Rewind'));
    rewindCard.append(
      ring, head,
      h('h3', 'rw-wait-title', 'Your first Rewind arrives on ' + new Date(w.arrives + 'T12:00:00Z').toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })),
      h('p', 'rw-wait-text', 'You’ve been posting for ' + w.gone + (w.gone === 1 ? ' day' : ' days') + '. Keep going and Chronogram will bring back your moment from this date, one year on.')
    );
    rewindCard.hidden = false;
    return;
  }

  if (rewindIndex >= rewindItems.length) rewindIndex = 0;
  const item = rewindItems[rewindIndex];
  rewindCard.className = 'rewind card rw-memory';
  const head = h('div', 'rw-head');
  const eyebrow = h('span', 'rw-eyebrow');
  eyebrow.append(rewindClock(), document.createTextNode('Rewind'));
  head.append(eyebrow, h('span', 'rw-when', longDay(item.date)));

  const photo = rewindPhoto(item.mine);
  const stamp = h('span', 'rw-stamp', yearsAgoText(item.years));
  photo.appendChild(stamp);
  photo.addEventListener('click', openRewind);

  const body = h('div', 'rw-body');
  if (item.mine.caption) body.appendChild(h('p', 'rw-cap', item.mine.caption));
  const seen = item.friends.map(id => peopleById.get(id)).filter(Boolean);
  if (seen.length) {
    const faces = h('div', 'rw-faces');
    const stack = h('span', 'rw-stack');
    seen.slice(0, 3).forEach(p => stack.appendChild(avatarEl(p, 'xs')));
    faces.append(stack, document.createTextNode(seen.length === 1 ? nameOf(seen[0]) + ' posted on this day too' : seen.length + ' friends posted on this day too'));
    body.appendChild(faces);
  }
  const actions = h('div', 'rw-actions');
  const look = h('button', 'btn primary small', 'Revisit');
  look.type = 'button';
  look.addEventListener('click', openRewind);
  actions.appendChild(look);
  if (!mineToday) {
    const post = h('button', 'btn small', 'Post today’s');
    post.type = 'button';
    post.addEventListener('click', jumpToComposer);
    actions.appendChild(post);
  }
  if (rewindItems.length > 1) {
    const pager = h('span', 'rw-pager');
    rewindItems.forEach(function(it, i) {
      const dot = h('button', i === rewindIndex ? 'on' : '');
      dot.type = 'button';
      dot.setAttribute('aria-label', yearsAgoText(it.years));
      dot.addEventListener('click', function() { rewindIndex = i; renderRewind(); });
      pager.appendChild(dot);
    });
    actions.appendChild(pager);
  }
  body.appendChild(actions);
  rewindCard.append(head, photo, body);
  rewindCard.hidden = false;
}

function jumpToComposer() {
  if (rewindDialog.open) rewindDialog.close();
  postForm.scrollIntoView({ behavior: REDUCED_MOTION ? 'auto' : 'smooth', block: 'start' });
  setTimeout(function() { if (!postForm.hidden) $('caption').focus({ preventScroll: true }); }, REDUCED_MOTION ? 0 : 350);
}

function openRewind() {
  if (!rewindItems.length) return;
  paintRewindDialog();
  if (!rewindDialog.open) rewindDialog.showModal();
}

function paintRewindDialog() {
  const item = rewindItems[rewindIndex];
  if (!item) return;
  const tabs = $('rewindTabs');
  tabs.replaceChildren();
  rewindItems.forEach(function(it, i) {
    const b = h('button', 'rw-tab' + (i === rewindIndex ? ' on' : ''), yearsAgoText(it.years));
    b.type = 'button';
    b.setAttribute('aria-pressed', String(i === rewindIndex));
    b.addEventListener('click', function() { rewindIndex = i; renderRewind(); paintRewindDialog(); });
    tabs.appendChild(b);
  });
  tabs.hidden = rewindItems.length < 2;

  const pair = $('rewindPair');
  pair.replaceChildren();

  const then = h('div', 'rw-cell');
  then.appendChild(h('small', '', shortDate(item.date) + ' ' + item.date.slice(0, 4)));
  const thenPhoto = rewindPhoto(item.mine);
  thenPhoto.addEventListener('click', function() { rewindDialog.close(); openPost(item.mine); });
  then.appendChild(thenPhoto);

  const now = h('div', 'rw-cell');
  now.appendChild(h('small', '', 'Today'));
  if (mineToday) {
    const nowPhoto = rewindPhoto(mineToday);
    nowPhoto.addEventListener('click', function() { rewindDialog.close(); openPost(mineToday); });
    now.appendChild(nowPhoto);
  } else {
    const empty = h('button', 'rw-empty');
    empty.type = 'button';
    empty.append(h('span', 'rw-plus', '+'), h('b', '', 'Same spot?'), h('span', '', 'Post a moment to see them side by side.'));
    empty.addEventListener('click', jumpToComposer);
    now.appendChild(empty);
  }
  pair.append(then, now);

  $('rewindCaption').textContent = item.mine.caption || '';
  $('rewindCaption').hidden = !item.mine.caption;
  const nextYear = rewindDateFor(myToday(), -1);
  $('rewindTip').textContent = 'Post today and it will come back as a Rewind on ' + new Date(nextYear + 'T12:00:00Z').toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) + '.';
  const cta = $('rewindPost');
  cta.hidden = !!mineToday;
}

const PROMPTS_START = '';

function promptForDay(date) {
  if (!promptList || !promptList.length) return null;
  if (PROMPTS_START && date < PROMPTS_START) return null;
  const dayNumber = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000);
  return promptList[((dayNumber % promptList.length) + promptList.length) % promptList.length];
}

function promptLine(date) {
  const entry = promptForDay(date);
  if (!entry) return null;
  const line = h('p', 'day-prompt');
  line.append(h('span', 'day-prompt-label', 'Prompt'), h('span', 'day-prompt-text', entry.text));
  return line;
}

function paintDailyPrompt() {
  const day = dailyDay || myToday();
  const line = (mineToday || dailyDay) ? promptLine(day) : null;
  dailyPromptEl.replaceChildren();
  if (line) dailyPromptEl.appendChild(line);
  dailyPromptEl.hidden = !line;
}

function renderPrompt() {
  promptCard.replaceChildren();
  paintDailyPrompt();
  if (!promptList || !promptList.length || mineToday) { promptCard.hidden = true; return; }
  const entry = promptForDay(myToday()) || promptList[0];
  promptCard.hidden = false;
  const body = h('div', 'prompt-body');
  body.append(h('span', 'prompt-label', 'Today’s prompt'), h('p', 'prompt-text', entry.text));
  const go = h('button', 'prompt-go', 'Answer it');
  go.type = 'button';
  go.addEventListener('click', jumpToComposer);
  promptCard.append(body, go);
}

let streakOpen = false;
function renderStreakCard() {
  const n = myStats().current;
  const posted = !!mineToday;

  streakCard.hidden = false;
  streakCard.className = 'streak-line tier-' + tierOf(n) + (n > 0 && !posted ? ' at-risk' : '') + (streakOpen ? ' open' : '') + (streakPop ? ' pop' : '');
  streakPop = false;
  streakCard.replaceChildren();

  const row = h('button', 'sl-row');
  row.type = 'button';
  row.setAttribute('aria-expanded', String(streakOpen));
  const label = h('span', 'sl-label');
  label.append(flameEl(n), h('span', null, n > 0 ? n + '-day streak' : 'No streak yet'));
  const when = h('span', 'sl-when');
  when.append(
    ...(posted ? [document.createTextNode('resets at midnight')] : [document.createTextNode(n > 0 ? 'keep it going: ' : 'post within '), h('span', 'countdown')])
  );
  row.append(label, when, h('span', 'sl-caret'));
  row.addEventListener('click', function() {
    streakOpen = !streakOpen;
    streakCard.classList.toggle('open', streakOpen);
    row.setAttribute('aria-expanded', String(streakOpen));
  });
  streakCard.appendChild(row);

  const more = h('div', 'sl-more');
  const inner = h('div', 'sl-inner');
  const today = myToday();
  const week = h('div', 'week');
  for (let i = 6; i >= 0; i--) {
    const d = shiftDay(today, -i);
    const done = d === today ? posted : myDays.has(d);
    const day = h('div', 'day' + (done ? ' done' : '') + (i === 0 ? ' today' : ''));
    const dot = h('span', 'dot');
    if (done) dot.appendChild(flameEl(Math.max(n, 1)));
    day.append(dot, h('span', null, i === 0
      ? 'Today'
      : new Date(d + 'T12:00:00Z').toLocaleDateString(undefined, { weekday: 'short', timeZone: 'UTC' })));
    week.appendChild(day);
  }
  inner.appendChild(week);
  const next = MILESTONES.find(m => m > n);
  inner.appendChild(h('p', 'sc-label', next
    ? (next - n) + (next - n === 1 ? ' day' : ' days') + ' to your ' + next + '-day badge'
    : 'Every badge unlocked.'));
  more.appendChild(inner);
  streakCard.appendChild(more);
}

const DAILY_MAX_BACK = 365;

async function loadDaily() {
  const day = dailyDay || myToday();
  const mine = ++dailySeq;
  if (!dailyGrid.childElementCount && (dailyDay || mineToday || !LOCK_UNTIL_YOU_POST)) {
    dailyBoard.hidden = false;
    dailyNote.hidden = true;
    for (let i = 0; i < 4; i++) {
      const sk = h('div', 'daily-skel s' + (i % 2));
      sk.appendChild(clockLoader('sm'));
      dailyGrid.appendChild(sk);
    }
  }
  const { data, error } = await supabase.from('posts').select(POST_COLS)
    .eq('post_date', day)
    .order('created_at', { ascending: true })
    .limit(FEED_LIMIT);
  if (mine !== dailySeq) return;
  dailyBoard.hidden = false;
  if (error) {
    console.error(error);
    dailyPosts = [];
    dailyGrid.replaceChildren();
    dailyMeta.textContent = '';
    dailyFoot.textContent = '';
    setNote(dailyNote, 'Could not load the daily board: ' + explain(error), true);
    return;
  }
  dailyPosts = data;
  renderDaily();
  loadSeen(data.filter(p => p.user_id !== currentUserId).map(p => p.id)).then(markSeen);
}

function dailyTile(post) {
  const isMine = post.user_id === currentUserId;
  const person = personOf(post.user_id);
  const tile = h('button', 'daily-tile' + (isMine ? ' mine' : ''));
  tile.type = 'button';
  tile.dataset.pid = post.id;
  if (!isMine && viewsReady && !seenPosts.has(post.id)) tile.classList.add('unseen');
  const label = post.caption || post.title || KIND_LABEL[post.kind] || 'Moment';
  tile.setAttribute('aria-label', (isMine ? 'Your moment' : nameOf(person) + '’s moment') + ': ' + label);

  const thumb = thumbOf(post);
  if (thumb) {
    const img = document.createElement('img');
    img.src = thumb;
    bindThumb(img, post);
    img.alt = '';
    img.loading = 'lazy';
    tile.appendChild(img);
  } else {
    const fb = h('div', 'tile-fallback', label);
    fb.style.setProperty('--hue', hashStr(post.id) % 360);
    tile.appendChild(fb);
  }

  const badge = post.kind === 'spotify' || post.kind === 'blink' ? '♪'
    : post.kind === 'youtube' || post.kind === 'blink_video' ? '▶'
    : post.kind === 'blink_link' ? '↗' : '';
  if (badge) tile.appendChild(h('span', 'tile-badge', badge));

  const tz = isMine ? myTz() : tzOf(person);
  const when = formatTime(new Date(post.created_at), tz);
  const where = !isMine && tz !== myTz() ? ' · ' + cityOf(tz) : '';
  const info = h('span', 'daily-info');
  const hour = hmsOf(tz, new Date(post.created_at)).h;
  const tod = h('span', 'tod ' + (hour >= 6 && hour < 18 ? 'day' : 'night'));
  tod.title = hour >= 6 && hour < 18 ? 'Daytime for them' : 'Night-time for them';
  const whenLine = h('span', 'daily-when');
  whenLine.append(tod, document.createTextNode(when + where));
  info.append(avatarEl(person, 'xs'), h('span', 'daily-who', isMine ? 'You' : nameOf(person)), whenLine);
  tile.appendChild(info);
  tile.addEventListener('click', () => openPost(post, tile.querySelector('img')));
  return tile;
}

function renderDaily() {
  const today = myToday();
  const day = dailyDay || today;
  const isToday = day === today;

  dailyDate.textContent = (isToday ? 'Today · ' : day === shiftDay(today, -1) ? 'Yesterday · ' : '') +
    new Date(day + 'T12:00:00Z').toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  dailyNext.disabled = isToday;
  dailyPrev.disabled = day <= shiftDay(today, -DAILY_MAX_BACK);
  dailyGrid.replaceChildren();
  paintDailyPrompt();
  dailyNote.hidden = true;
  dailyMeta.textContent = '';
  dailyFoot.textContent = '';

  if (isToday && !mineToday && LOCK_UNTIL_YOU_POST) {
    const n = dailyPosts.length;
    dailyNote.className = 'note';
    dailyNote.replaceChildren(
      h('strong', null, 'Post your moment to open today’s board'),
      document.createTextNode(n === 0 ? 'Nobody has posted yet. Go first!'
        : n + (n === 1 ? ' friend has' : ' friends have') + ' added a moment so far.'));
    dailyNote.hidden = false;
    return;
  }

  if (!dailyPosts.length) {
    setNote(dailyNote, isToday ? 'Nobody has posted yet. Go first!' : 'No moments were posted on this day.');
    return;
  }

  dailyPosts.forEach(p => dailyGrid.appendChild(dailyTile(p)));

  const n = dailyPosts.length;
  if (isToday) {
    const posted = new Set(dailyPosts.map(p => p.user_id));
    dailyMeta.textContent = posted.size + ' of ' + people.length + ' posted';
  } else {
    dailyMeta.textContent = n + (n === 1 ? ' moment' : ' moments');
  }
}

dailyPrev.addEventListener('click', function() {
  dailyDay = shiftDay(dailyDay || myToday(), -1);
  dailyPosts = []; dailyGrid.replaceChildren();
  loadDaily();
});
dailyNext.addEventListener('click', function() {
  const next = shiftDay(dailyDay || myToday(), 1);
  dailyDay = next >= myToday() ? null : next;
  dailyPosts = []; dailyGrid.replaceChildren();
  loadDaily();
});

function renderHome() {
  postForm.hidden = !!mineToday;
  feed.replaceChildren();
  feedNote.replaceChildren();
  feedNote.hidden = true;
  if (!mineToday) return;

  const card = h('article', 'card card-note-only');
  const note = h('p', 'card-note');
  note.append(document.createTextNode('You’ve posted today. The timer resets at midnight, and then you can post a new moment.'));
  card.appendChild(note);
  feed.appendChild(card);
}

function clearSongPreview() {
  pickedSong = null;
  preview.replaceChildren();
  songSearch.parentElement.hidden = false;
}

function setSong(hit) {
  if (!hit || !SPOTIFY_ID.test(hit.id)) return;
  setPostMessage('');
  pickedSong = hit;
  songSearch.parentElement.hidden = true;
  const again = h('button', 'link-btn song-change', 'Choose a different song');
  again.type = 'button';
  again.addEventListener('click', function() {
    clearSongPreview();
    songSearch.focus();
  });
  preview.replaceChildren(spotifyEmbed(hit.id), again);
}

function clearPicture() {
  if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
  previewObjectUrl = null;
  imageFile.value = '';
  picImg.removeAttribute('src');
  picPreview.hidden = true;
  picEmpty.hidden = false;
  picHint.textContent = '';
}

imageFile.addEventListener('change', async function() {
  setPostMessage('');
  const file = await resolvePicked(imageFile, picHint);
  if (!file) {
    if (!imageFile.files[0]) { const keep = picHint.textContent; clearPicture(); picHint.textContent = keep; }
    return;
  }
  if (!IMAGE_TYPES[file.type]) {
    clearPicture();
    picHint.textContent = 'Please choose ' + PICTURE_TYPES_TEXT + '.';
    return;
  }
  if (file.size > MAX_PICK_BYTES) {
    clearPicture();
    picHint.textContent = 'That picture is too big (the limit is 30 MB).';
    return;
  }
  picHint.textContent = '';
  if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
  previewObjectUrl = URL.createObjectURL(file);
  picImg.src = previewObjectUrl;
  picPreview.hidden = false;
  picEmpty.hidden = true;
});
picClear.addEventListener('click', clearPicture);

function attachSongSearch(input, list, onPick) {
  let timer = 0;
  let seq = 0;
  let hits = [];
  let active = -1;
  let previewTimer = 0;
  let previewId = '';
  const touchOnly = window.matchMedia('(hover: none)').matches;

  function hide() {
    seq++;
    clearTimeout(timer);
    clearTimeout(previewTimer);
    previewId = '';
    list.hidden = true;
    list.replaceChildren();
    input.setAttribute('aria-expanded', 'false');
    hits = [];
    active = -1;
  }

  function note(text) {
    list.replaceChildren(h('p', 'search-note', text));
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  }

  function pick(hit) {
    input.value = '';
    hide();
    onPick(hit);
  }

  function minutes(ms) {
    if (!(ms > 0)) return '';
    const s = Math.round(ms / 1000);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }

  function showPreview(hit) {
    clearTimeout(previewTimer);
    const box = list.querySelector('.search-preview');
    if (!box || !hit || hit.id === previewId) return;
    previewTimer = setTimeout(function() {
      const again = list.querySelector('.search-preview');
      if (!again || list.hidden) return;
      previewId = hit.id;
      const bar = h('div', 'search-preview-bar');
      bar.appendChild(h('span', 'search-preview-label', 'Preview'));
      const use = h('button', 'search-use', 'Use this song');
      use.type = 'button';
      use.addEventListener('mousedown', e => e.preventDefault());
      use.addEventListener('click', () => pick(hit));
      bar.appendChild(use);
      again.replaceChildren(bar, spotifyEmbed(hit.id));
    }, 300);
  }

  function setActive(i, scroll) {
    active = i;
    list.querySelectorAll('.search-hit').forEach(function(row, n) {
      row.classList.toggle('active', n === i);
      row.setAttribute('aria-selected', n === i ? 'true' : 'false');
      if (n === i && scroll) row.scrollIntoView({ block: 'nearest' });
    });
    if (i >= 0) showPreview(hits[i]);
  }

  function draw() {
    list.replaceChildren();
    const rows = h('div', 'search-rows');
    hits.forEach(function(hit, i) {
      const row = h('button', 'search-hit' + (i === active ? ' active' : ''));
      row.type = 'button';
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', i === active ? 'true' : 'false');
      const cover = safeCover(hit.cover);
      if (cover) {
        const img = document.createElement('img');
        img.src = cover;
        img.alt = '';
        img.loading = 'lazy';
        row.appendChild(img);
      } else {
        row.appendChild(h('span', 'search-cover-empty', '♪'));
      }
      const text = h('span', 'search-text');
      const extra = [hit.artists, hit.album].filter(Boolean).join(' · ');
      text.append(h('span', 'search-title', hit.title), h('span', 'search-artist', extra));
      row.appendChild(text);
      const len = minutes(hit.ms);
      if (len) row.appendChild(h('span', 'search-len', len));
      row.addEventListener('mousedown', e => e.preventDefault());
      row.addEventListener('mouseenter', () => { if (!touchOnly) setActive(i, false); });
      row.addEventListener('click', function() {
        if (touchOnly) setActive(i, false);
        else pick(hit);
      });
      rows.appendChild(row);
    });
    list.appendChild(rows);
    list.appendChild(h('div', 'search-preview'));
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    if (active >= 0) showPreview(hits[active]);
  }

  async function run(q) {
    const mine = ++seq;
    note('Searching...');
    let res;
    try {
      res = await supabase.functions.invoke('spotify-search', { body: { q: q } });
    } catch (e) {
      res = { error: e };
    }
    if (mine !== seq) return;
    if (res.error || !res.data || !Array.isArray(res.data.tracks)) {
      console.warn('Song search is unavailable:', res.error || res.data);
      note('Song search isn’t available right now. Paste a Spotify link below instead.');
      return;
    }
    hits = res.data.tracks.filter(t => SPOTIFY_ID.test(t.id));
    active = -1;
    if (!hits.length) { note('No songs found. Try different words.'); return; }
    draw();
  }

  input.addEventListener('input', function() {
    clearTimeout(timer);
    const q = input.value.trim();
    if (q.length < 2) { hide(); return; }
    timer = setTimeout(() => run(q), 350);
  });
  input.addEventListener('keydown', function(e) {
    if (list.hidden || !hits.length) {
      if (e.key === 'Escape') hide();
      return;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = e.key === 'ArrowDown'
        ? (active + 1 >= hits.length ? 0 : active + 1)
        : (active <= 0 ? hits.length - 1 : active - 1);
      setActive(next, true);
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      pick(hits[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      hide();
    }
  });
  input.addEventListener('blur', function() {
    setTimeout(function() {
      if (!list.contains(document.activeElement)) hide();
    }, 150);
  });
  document.addEventListener('mousedown', function(e) {
    if (!list.hidden && !list.contains(e.target) && e.target !== input) hide();
  });
}

attachSongSearch(songSearch, songResults, setSong);
attachSongSearch(itemSearch, itemResults, function(hit) {
  itemUrl.value = 'https://open.spotify.com/track/' + hit.id;
  itemUrl.dispatchEvent(new Event('input'));
});

function clearVideoPreview() {
  videoPreview.replaceChildren();
  videoHint.textContent = '';
  videoUrl.dataset.key = '';
}

function setSongMode(mode) {
  songMode = mode;
  songBox.hidden = mode !== 'spotify';
  videoBox.hidden = mode !== 'youtube';
  kindSwitch.textContent = mode === 'spotify' ? 'Share a social media link instead' : 'Use a song instead';
  songStepTitle.textContent = mode === 'spotify' ? 'Add a song' : 'Add a social media link';
  setPostMessage('');
}
kindSwitch.addEventListener('click', () => setSongMode(songMode === 'spotify' ? 'youtube' : 'spotify'));

videoUrl.addEventListener('input', function() {
  const raw = videoUrl.value.trim();
  setPostMessage('');
  const found = parseSocial(raw);
  const key = found ? (found.kind === 'youtube' ? 'yt:' + found.id : 'url:' + found.url) : '';
  if (key && key === videoUrl.dataset.key) return;
  clearVideoPreview();
  if (found && found.kind === 'youtube') {
    videoUrl.dataset.key = key;
    videoPreview.appendChild(youtubeEmbed(found.id));
  } else if (found) {
    videoUrl.dataset.key = key;
    videoPreview.appendChild(linkCard(found.url));
  } else if (raw) {
    videoHint.textContent = 'That doesn’t look like a web link yet. Try copying it from your browser’s address bar or the app’s Share button.';
  }
});

function imageFromClipboard(data) {
  if (!data) return null;
  const files = Array.from(data.files || []).filter(f => f.type.indexOf('image/') === 0);
  if (files.length) return files[0];
  const items = Array.from(data.items || []);
  for (let i = 0; i < items.length; i++) {
    if (items[i].kind === 'file' && items[i].type.indexOf('image/') === 0) {
      const f = items[i].getAsFile();
      if (f) return f;
    }
  }
  return null;
}

function setItemPicture(file) {
  const dt = new DataTransfer();
  dt.items.add(file);
  itemFile.files = dt.files;
  itemFile.dispatchEvent(new Event('change'));
}

document.addEventListener('paste', function(e) {
  const img = imageFromClipboard(e.clipboardData);
  if (itemDialog.open) {
    if (img) { e.preventDefault(); setItemPicture(img); }
    return;
  }
  if (document.querySelector('dialog[open]')) return;
  if (appSection.hidden || viewHome.hidden || postForm.hidden) return;
  if (img) {
    e.preventDefault();
    setPostPicture(img);
    showToast('Screenshot added');
    return;
  }
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;
  const text = e.clipboardData ? e.clipboardData.getData('text').trim() : '';
  const found = text ? parseSpotifyTrack(text) : null;
  if (found && songMode === 'spotify') {
    e.preventDefault();
    setSong({ id: found, title: '', artists: '', cover: null });
    showToast('Song added');
  }
});

['dragenter', 'dragover'].forEach(function(name) {
  picArea.addEventListener(name, function(e) { e.preventDefault(); picArea.classList.add('drag'); });
});
['dragleave', 'drop'].forEach(function(name) {
  picArea.addEventListener(name, function(e) { e.preventDefault(); picArea.classList.remove('drag'); });
});
picArea.addEventListener('drop', function(e) {
  const file = Array.from(e.dataTransfer.files || []).find(f => f.type.indexOf('image/') === 0);
  if (file) setPostPicture(file);
  else picHint.textContent = 'Drop a picture file (JPG, PNG, WebP...).';
});

if (navigator.clipboard && navigator.clipboard.read) pasteBtn.hidden = false;
pasteBtn.addEventListener('click', async function() {
  try {
    const items = await navigator.clipboard.read();
    for (let i = 0; i < items.length; i++) {
      const type = items[i].types.find(t => t.indexOf('image/') === 0);
      if (type) {
        const blob = await items[i].getType(type);
        setPostPicture(new File([blob], 'screenshot-' + Date.now() + '.' + (IMAGE_TYPES[type] || 'png'), { type: type }));
        return;
      }
    }
    picHint.textContent = 'There is no picture on your clipboard. Take a screenshot, then press Paste.';
  } catch (e) {
    picHint.textContent = 'Could not read the clipboard. Click this box and press Ctrl+V (⌘+V on Mac) instead.';
  }
});

function setPostPicture(file) {
  const dt = new DataTransfer();
  dt.items.add(file);
  imageFile.files = dt.files;
  imageFile.dispatchEvent(new Event('change'));
}

function stopCamera() {
  if (cameraStream) cameraStream.getTracks().forEach(t => t.stop());
  cameraStream = null;
  cameraVideo.srcObject = null;
  cameraShutter.disabled = true;
}

async function startCamera() {
  stopCamera();
  cameraMsg.textContent = 'Starting camera...';
  cameraMsg.hidden = false;
  cameraVideo.classList.toggle('mirror', cameraFacing === 'user');
  try {
    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: cameraFacing, width: { ideal: 1920 }, height: { ideal: 1920 } },
      audio: false
    });
    if (!cameraDialog.open) { stopCamera(); return; }
    cameraVideo.srcObject = cameraStream;
    await cameraVideo.play().catch(() => {});
    cameraMsg.hidden = true;
    cameraShutter.disabled = false;
    const devices = await navigator.mediaDevices.enumerateDevices();
    cameraFlip.hidden = devices.filter(d => d.kind === 'videoinput').length < 2;
  } catch (e) {
    console.warn('Camera error:', e);
    cameraShutter.disabled = true;
    cameraMsg.hidden = false;
    cameraMsg.textContent = e && e.name === 'NotAllowedError'
      ? 'Camera access is blocked. Allow it for this site in your browser settings, then try again.'
      : e && (e.name === 'NotFoundError' || e.name === 'OverconstrainedError')
        ? 'No camera was found on this device.'
        : 'The camera could not be started. Another app may be using it.';
  }
}

cameraBtn.addEventListener('click', function() {
  setPostMessage('');
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cameraFile.click();
    return;
  }
  cameraFacing = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ? 'environment' : 'user';
  cameraDialog.showModal();
  startCamera();
});

cameraFile.addEventListener('change', function() {
  const file = cameraFile.files[0];
  cameraFile.value = '';
  if (file) setPostPicture(file);
});

cameraFlip.addEventListener('click', function() {
  cameraFacing = cameraFacing === 'user' ? 'environment' : 'user';
  startCamera();
});

cameraShutter.addEventListener('click', function() {
  const w = cameraVideo.videoWidth;
  const hgt = cameraVideo.videoHeight;
  if (!w || !hgt) return;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = hgt;
  canvas.getContext('2d').drawImage(cameraVideo, 0, 0, w, hgt);
  canvas.toBlob(function(blob) {
    if (!blob) { cameraMsg.hidden = false; cameraMsg.textContent = 'Could not take the photo. Try again.'; return; }
    setPostPicture(new File([blob], 'photo-' + Date.now() + '.jpg', { type: 'image/jpeg' }));
    cameraDialog.close();
  }, 'image/jpeg', 0.92);
});

cameraClose.addEventListener('click', () => cameraDialog.close());
cameraDialog.addEventListener('click', function(e) { if (e.target === cameraDialog) cameraDialog.close(); });
cameraDialog.addEventListener('close', stopCamera);

function resetPostButton() {
  postBtn.disabled = false;
  postBtn.textContent = 'Post';
}

postForm.addEventListener('submit', async function(event) {
  event.preventDefault();
  setPostMessage('');

  if (mineToday) {
    setPostMessage('You have already posted today. The timer resets at midnight.');
    return;
  }

  const file = imageFile.files[0];
  const isLink = songMode === 'youtube';
  const found = isLink ? parseSocial(videoUrl.value) : (pickedSong ? { kind: 'spotify', id: pickedSong.id } : null);
  const isVideo = !!found && found.kind === 'youtube';
  const caption = captionInput.value.trim() || null;

  if (!file) { setPostMessage('Add a picture first. You can paste a screenshot with Ctrl+V.'); return; }
  if (!IMAGE_TYPES[file.type]) { setPostMessage('Please choose ' + PICTURE_TYPES_TEXT + '.'); return; }
  if (!found && isLink && videoUrl.value.trim()) {
    setPostMessage('That link doesn’t look right. Fix it, or clear it to post without one.');
    return;
  }
  if (!caption) { setPostMessage('Write a caption for your moment.'); captionInput.focus(); return; }

  postBtn.disabled = true;

  postBtn.textContent = !found ? 'Preparing...' : found.kind === 'link' ? 'Checking the link...' : (isVideo ? 'Checking the video...' : 'Checking the song...');
  const info = !found || found.kind === 'link' ? null : await fetchInfo(found.kind, found.id);
  if (info && info.missing) {
    resetPostButton();
    setPostMessage(isVideo
      ? 'YouTube could not find that video, or its owner does not allow it to be embedded.'
      : 'Spotify could not find that track. Check the link and try again.');
    return;
  }

  postBtn.textContent = 'Uploading...';
  const sent = await uploadPicture(file);
  if (sent.tooBig) {
    resetPostButton();
    setPostMessage('That picture is still over 10 MB after resizing. Please choose a smaller one.');
    return;
  }
  if (sent.error) {
    console.error(sent.error);
    resetPostButton();
    setPostMessage('The picture could not be uploaded: ' + explain(sent.error));
    return;
  }
  const path = sent.path;

  postBtn.textContent = 'Posting...';
  const row = {
    kind: !found ? 'photo' : found.kind === 'link' ? 'blink_link' : (isVideo ? 'blink_video' : 'blink'),
    image_path: path,
    media_id: !found || found.kind === 'link' ? null : found.id,
    title: null,
    cover_url: found && found.kind === 'spotify' && info ? info.cover : null,
    caption: caption
  };
  if (found && found.kind === 'link') row.media_url = found.url;
  const before = myStats().current;
  const { error } = await supabase.from('posts').insert([row]);
  resetPostButton();

  if (error) {
    console.error(error);
    await supabase.storage.from(BUCKET).remove(imageFiles(path));
    setPostMessage(error.code === '23505'
      ? 'You have already posted today. The timer resets at midnight.'
      : 'Something went wrong: ' + explain(error));
    return;
  }

  postForm.reset();
  clearSongPreview();
  clearVideoPreview();
  clearPicture();
  setSongMode('spotify');
  streakPop = true;
  await refresh();
  const after = myStats().current;
  const tagged = findMentions(caption || '').filter(p => p.id !== currentUserId);
  if (after > before) celebrate(after);
  if (tagged.length) showToast('Notified ' + tagged.map(nameOf).join(', '), 'bell');
  loadNotifications();
});

function currentPageName() {
  if (!viewBoard.hidden) return 'boards';
  if (!viewCollabs.hidden) return 'collabs';
  return 'home';
}

function openFeedback() {
  feedbackForm.reset();
  feedbackMessage.textContent = '';
  feedbackKind = 'idea';
  feedbackForm.querySelectorAll('.seg-btn').forEach(function(b) {
    const on = b.dataset.kind === 'idea';
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  feedbackDialog.showModal();
  feedbackText.focus();
}

feedbackBtn.addEventListener('click', openFeedback);

document.querySelectorAll('[data-about]').forEach(b => b.addEventListener('click', () => aboutDialog.showModal()));
$('aboutClose').addEventListener('click', () => aboutDialog.close());
$('aboutDone').addEventListener('click', () => aboutDialog.close());
aboutDialog.addEventListener('click', e => { if (e.target === aboutDialog) aboutDialog.close(); });
$('feedbackClose').addEventListener('click', () => feedbackDialog.close());
$('feedbackCancel').addEventListener('click', () => feedbackDialog.close());
feedbackDialog.addEventListener('click', e => { if (e.target === feedbackDialog) feedbackDialog.close(); });
feedbackForm.querySelectorAll('.seg-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    feedbackKind = btn.dataset.kind;
    feedbackForm.querySelectorAll('.seg-btn').forEach(function(b) {
      const on = b === btn;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  });
});

feedbackForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  const message = feedbackText.value.trim();
  if (message.length < 3) { feedbackMessage.textContent = 'Please write a little more.'; return; }
  feedbackSend.disabled = true;
  feedbackSend.textContent = 'Sending...';
  const id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : null;
  const row = { kind: feedbackKind, message: message, page: currentPageName() };
  if (id) row.id = id;
  const { error } = await supabase.from('feedback').insert([row]);
  feedbackSend.disabled = false;
  feedbackSend.textContent = 'Send';
  if (error) {
    console.error(error);
    feedbackMessage.textContent = error.code === 'P0001' ? error.message : 'Could not send it: ' + explain(error);
    return;
  }
  feedbackDialog.close();
  showToast('Thanks! Your feedback was sent.');
  if (id) {
    try {
      const res = await supabase.functions.invoke('send-feedback', { body: { id: id } });
      if (res.error) console.warn('Feedback saved, but the email was not sent:', res.error);
    } catch (err) {
      console.warn('Feedback saved, but the email was not sent:', err);
    }
  }
});

function showToast(text, kind) {
  toastEl.className = 'toast' + (kind ? ' ' + kind : '');
  toastEl.textContent = text;
  toastEl.hidden = false;
  toastEl.classList.remove('show');
  void toastEl.offsetWidth;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function() { toastEl.hidden = true; }, 3600);
}

const WORD_CHAR = /[\p{L}\p{N}_]/u;

function scanMentions(text) {
  const found = [];
  const lower = text.toLowerCase();
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== '@') continue;
    if (i > 0 && WORD_CHAR.test(text[i - 1])) continue;
    let best = null;
    people.forEach(function(p) {
      const name = p.username.toLowerCase();
      const end = i + 1 + name.length;
      if (lower.slice(i + 1, end) !== name) return;
      if (end < text.length && WORD_CHAR.test(text[end])) return;
      if (!best || name.length > best.name.length) best = { person: p, name: name, end: end };
    });
    if (best) {
      found.push({ start: i, end: best.end, person: best.person });
      i = best.end - 1;
    }
  }
  return found;
}

function findMentions(text) {
  const seen = new Set();
  return scanMentions(text).map(m => m.person).filter(function(p) {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

function renderCaption(text, target) {
  let pos = 0;
  scanMentions(text).forEach(function(m) {
    if (m.start > pos) target.appendChild(document.createTextNode(text.slice(pos, m.start)));
    const tag = h('button', 'mention', text.slice(m.start, m.end));
    tag.type = 'button';
    tag.addEventListener('click', function() {
      if (postDialog.open) postDialog.close();
      go(profilePath(m.person));
    });
    target.appendChild(tag);
    pos = m.end;
  });
  if (pos < text.length) target.appendChild(document.createTextNode(text.slice(pos)));
  return target;
}

function hideMentions() {
  mentionList.hidden = true;
  mentionList.replaceChildren();
  mentionMatches = [];
  mentionStart = -1;
  captionInput.setAttribute('aria-expanded', 'false');
}

function updateMentions() {
  const caret = captionInput.selectionStart;
  const before = captionInput.value.slice(0, caret);
  const m = /(^|[^\p{L}\p{N}_])@([^@]{0,30})$/u.exec(before);
  if (!m) { hideMentions(); return; }
  const query = m[2].toLowerCase();
  const matches = people
    .filter(p => p.id !== currentUserId && (p.username.startsWith(query.replace(/^@/, '')) || nameOf(p).toLowerCase().startsWith(query)))
    .sort((a, b) => a.username.localeCompare(b.username))
    .slice(0, 6);
  if (!matches.length) { hideMentions(); return; }

  mentionStart = caret - m[2].length - 1;
  mentionMatches = matches;
  if (mentionIndex >= matches.length) mentionIndex = 0;
  mentionList.replaceChildren();
  matches.forEach(function(p, i) {
    const opt = h('button', 'mention-opt' + (i === mentionIndex ? ' active' : ''));
    opt.type = 'button';
    opt.setAttribute('role', 'option');
    opt.setAttribute('aria-selected', String(i === mentionIndex));
    opt.append(avatarEl(p, 'xs'), h('span', null, nameOf(p)), h('span', 'mention-handle', handleOf(p)));
    opt.addEventListener('mousedown', e => e.preventDefault());
    opt.addEventListener('click', () => pickMention(p));
    mentionList.appendChild(opt);
  });
  mentionList.hidden = false;
  captionInput.setAttribute('aria-expanded', 'true');
}

function pickMention(person) {
  if (mentionStart < 0) return;
  const caret = captionInput.selectionStart;
  const insert = '@' + person.username + ' ';
  const next = captionInput.value.slice(0, mentionStart) + insert + captionInput.value.slice(caret);
  if (next.length > captionInput.maxLength) {
    showToast('That tag would make the caption too long.');
    return;
  }
  captionInput.value = next;
  const at = mentionStart + insert.length;
  captionInput.setSelectionRange(at, at);
  captionInput.focus();
  mentionIndex = 0;
  hideMentions();
}

captionInput.addEventListener('input', function() { mentionIndex = 0; updateMentions(); });
captionInput.addEventListener('click', updateMentions);
captionInput.addEventListener('blur', hideMentions);
captionInput.addEventListener('keydown', function(e) {
  if (mentionList.hidden) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const n = mentionMatches.length;
    mentionIndex = (mentionIndex + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
    updateMentions();
  } else if (e.key === 'Enter' || e.key === 'Tab') {
    e.preventDefault();
    pickMention(mentionMatches[mentionIndex]);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    hideMentions();
  }
});

function ago(iso) {
  const sec = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (sec < 60) return 'just now';
  if (sec < 3600) return Math.floor(sec / 60) + 'm ago';
  if (sec < 86400) return Math.floor(sec / 3600) + 'h ago';
  return Math.floor(sec / 86400) + 'd ago';
}

async function loadNotifications() {
  const uid = currentUserId;
  if (!uid) return;
  const res = await supabase.from('notifications')
    .select('id, actor_id, post_id, item_id, board_id, type, created_at, read_at')
    .order('created_at', { ascending: false })
    .limit(30);
  if (uid !== currentUserId) return;
  if (res.error) {
    console.warn('Notifications unavailable (run the latest setup.sql):', res.error);
    return;
  }

  const boardIds = Array.from(new Set(res.data.filter(n => n.type === 'invite').map(n => n.board_id)));
  if (boardIds.length) {
    const bRes = await supabase.from('boards').select('id, name').in('id', boardIds);
    if (uid !== currentUserId) return;
    if (!bRes.error) bRes.data.forEach(b => notifBoards.set(b.id, b.name));
  }

  const ids = Array.from(new Set(res.data.filter(n => n.post_id).map(n => n.post_id)));
  if (ids.length) {
    const pRes = await supabase.from('posts').select(POST_COLS).in('id', ids);
    if (uid !== currentUserId) return;
    if (!pRes.error) pRes.data.forEach(p => notifPosts.set(p.id, p));
  }

  const known = new Set(notifications.map(n => n.id));
  const fresh = notifsLoaded ? res.data.filter(n => !n.read_at && !known.has(n.id)) : [];
  notifications = res.data;
  notifsLoaded = true;
  renderNotifications();

  if (fresh.length) {
    const first = fresh[0];
    const who = nameOf(personOf(first.actor_id));
    showToast(fresh.length > 1 ? fresh.length + ' new notifications, latest from ' + who
      : first.type === 'invite' ? who + ' invited you to a collab'
      : first.type === 'friend_request' ? who + ' wants to be friends'
      : first.type === 'friend_accepted' ? who + ' accepted your friend request'
      : first.type === 'reply' ? who + ' replied to your ' + (first.item_id ? 'collab item' : 'moment') : who + ' tagged you in a post', 'bell');
    if (fresh.some(n => n.type === 'invite') && !viewCollabs.hidden) loadCollabs();
    if (fresh.some(n => n.type === 'friend_request' || n.type === 'friend_accepted')) refresh();
  }
}

function renderNotifications() {
  const unread = notifications.filter(n => !n.read_at).length;
  bellBadge.textContent = unread > 9 ? '9+' : String(unread);
  bellBadge.hidden = unread === 0;
  bellBtn.setAttribute('aria-label', unread ? 'Notifications, ' + unread + ' unread' : 'Notifications');
  notifReadAll.hidden = unread === 0;

  notifList.replaceChildren();
  if (!notifications.length) {
    notifList.appendChild(h('p', 'notif-empty', 'Nothing yet. Friend requests, @tags and replies show up here.'));
    return;
  }
  notifications.forEach(function(n) {
    const actor = personOf(n.actor_id);
    const item = h('button', 'notif' + (n.read_at ? '' : ' unread'));
    item.type = 'button';
    const text = h('span', 'notif-text');
    const line = h('span', 'notif-line');
    if (n.type === 'invite') {
      line.append(h('b', null, nameOf(actor)), document.createTextNode(' invited you to '),
        h('b', null, notifBoards.get(n.board_id) || 'a collab'));
    } else {
      if (n.type === 'friend_request') {
      line.append(h('b', null, nameOf(actor)), document.createTextNode(' wants to be friends'));
    } else if (n.type === 'friend_accepted') {
      line.append(h('b', null, nameOf(actor)), document.createTextNode(' accepted your friend request'));
    } else if (n.type === 'reply') {
      line.append(h('b', null, nameOf(actor)), document.createTextNode(' replied to your ' + (n.item_id ? 'collab item' : 'moment')));
    } else {
      line.append(h('b', null, nameOf(actor)), document.createTextNode(' tagged you in their post'));
    }
    }
    text.append(line, h('span', 'notif-time', ago(n.created_at)));
    item.append(avatarEl(actor, 'sm'), text);
    if (!n.read_at) item.appendChild(h('span', 'notif-dot'));
    item.addEventListener('click', () => openNotification(n));
    notifList.appendChild(item);
  });
  renderNudges();
}

function setNotifOpen(open) {
  notifPanel.hidden = !open;
  bellBtn.setAttribute('aria-expanded', String(open));
  if (open) loadNotifications();
}

async function markRead(list) {
  const unread = list.filter(n => !n.read_at);
  if (!unread.length) return;
  const stamp = new Date().toISOString();
  unread.forEach(n => { n.read_at = stamp; });
  renderNotifications();
  const { error } = await supabase.from('notifications').update({ read_at: stamp }).in('id', unread.map(n => n.id));
  if (error) {
    console.error(error);
    unread.forEach(n => { n.read_at = null; });
    renderNotifications();
  }
}

function openNotification(n) {
  markRead([n]);
  if (n.type === 'invite') {
    setNotifOpen(false);
    showCollabs();
    return;
  }
  if (n.type === 'friend_request' || n.type === 'friend_accepted') {
    setNotifOpen(false);
    openFriends();
    return;
  }
  if (n.item_id) {
    setNotifOpen(false);
    openItemById(n.board_id, n.item_id);
    return;
  }
  const post = notifPosts.get(n.post_id);
  setNotifOpen(false);
  if (!post) { showToast('That post is no longer available.'); return; }
  if (!mineToday && LOCK_UNTIL_YOU_POST && post.user_id !== currentUserId) {
    showToast('Post your moment for today to open this one.');
    return;
  }
  openPost(post);
}

bellBtn.addEventListener('click', () => setNotifOpen(notifPanel.hidden));
notifReadAll.addEventListener('click', () => markRead(notifications));
document.addEventListener('pointerdown', function(e) {
  if (notifPanel.hidden) return;
  if (notifPanel.contains(e.target) || bellBtn.contains(e.target)) return;
  setNotifOpen(false);
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape' && !notifPanel.hidden) { setNotifOpen(false); bellBtn.focus(); }
});

let presenceChannel = null;
let onlineIds = new Set();

function sharingOnline() {
  try { return localStorage.getItem('chronogram.showOnline') !== 'off'; } catch (e) { return true; }
}

function isOnline(id) {
  return id === currentUserId || (onlineIds.has(id) && peopleById.has(id));
}

function paintOnline() {
  document.querySelectorAll('.day-ring[data-uid]').forEach(function(el) {
    const on = isOnline(el.dataset.uid);
    el.classList.toggle('online', on);
    el.title = on ? (el.dataset.uid === currentUserId ? 'You’re online' : 'Online now') : '';
  });
}

function syncPresence() {
  if (!presenceChannel) return;
  try {
    if (sharingOnline() && document.visibilityState === 'visible') presenceChannel.track({ at: Date.now() });
    else presenceChannel.untrack();
  } catch (e) { }
}

function startPresence() {
  stopPresence();
  try {
    presenceChannel = supabase.channel('chronogram-online', { config: { presence: { key: currentUserId } } });
    presenceChannel
      .on('presence', { event: 'sync' }, function() {
        onlineIds = new Set(Object.keys(presenceChannel.presenceState()));
        paintOnline();
      })
      .subscribe(function(status) { if (status === 'SUBSCRIBED') syncPresence(); });
  } catch (e) {
    presenceChannel = null;
  }
}

function stopPresence() {
  if (presenceChannel) {
    try { supabase.removeChannel(presenceChannel); } catch (e) { }
    presenceChannel = null;
  }
  onlineIds = new Set();
}

document.addEventListener('visibilitychange', syncPresence);

function startNotifications() {
  stopNotifications();
  startPresence();
  loadNotifications();
  const uid = currentUserId;
  try {
    notifChannel = supabase
      .channel('notifications-' + uid)
      .on('postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'notifications', filter: 'user_id=eq.' + uid },
        () => loadNotifications())
      .subscribe();
  } catch (e) {
    console.warn('Live notifications unavailable, checking every 45 seconds instead.', e);
  }
  notifPoll = setInterval(function() {
    loadNotifications();
    if (!document.hidden && Date.now() - nudgeTs > 30000) loadNudges();
  }, 45000);
  dailyPoll = setInterval(function() {
    if (!dailyDay && !viewHome.hidden && !appSection.hidden && !document.hidden) loadDaily();
  }, 60000);
}

function stopNotifications() {
  stopPresence();
  clearInterval(notifPoll);
  clearInterval(dailyPoll);
  if (notifChannel) {
    try { supabase.removeChannel(notifChannel); } catch (e) { }
    notifChannel = null;
  }
  notifications = [];
  notifPosts = new Map();
  notifBoards = new Map();
  notifsLoaded = false;
  hideMentions();
  if (!notifPanel.hidden) setNotifOpen(false);
  renderNotifications();
}

const ITEM_COLS = 'id, board_id, user_id, kind, media_id, image_path, title, cover_url, caption, created_at';

function collabBoard() { return collabBoards.find(b => b.id === collabOpenId) || null; }
function iAmOwner(board) { return !!board && board.owner_id === currentUserId; }

function confirmTap(btn, armedText, action) {
  const label = btn.textContent;
  let armed = false;
  let timer = 0;
  const reset = function() { armed = false; btn.textContent = label; btn.classList.remove('danger'); };
  btn.addEventListener('click', function() {
    if (!armed) {
      armed = true;
      btn.textContent = armedText;
      btn.classList.add('danger');
      timer = setTimeout(reset, 3000);
      return;
    }
    clearTimeout(timer);
    reset();
    action();
  });
}

function showCollabs() {
  collabOpenId = null;
  showView('collabs');
  renderCollabs();
  loadCollabs();
}

async function loadCollabs() {
  const uid = currentUserId;
  if (!uid) return;
  const [bRes, mRes, iRes] = await Promise.all([
    supabase.from('boards').select('id, owner_id, name, description, invite_code, created_at').order('created_at', { ascending: false }),
    supabase.from('board_members').select('board_id, user_id, role'),
    supabase.from('board_invites').select('id, board_id, inviter_id, invitee_id, created_at').eq('invitee_id', uid)
  ]);
  if (uid !== currentUserId) return;
  const err = bRes.error || mRes.error || iRes.error;
  if (err) {
    console.error(err);
    collabRoot.replaceChildren(h('p', 'note error', 'Could not load collabs: ' + explain(err)));
    return;
  }

  collabMembers = new Map();
  mRes.data.forEach(function(m) {
    if (!collabMembers.has(m.board_id)) collabMembers.set(m.board_id, []);
    collabMembers.get(m.board_id).push(m);
  });
  const mine = new Set(mRes.data.filter(m => m.user_id === uid).map(m => m.board_id));
  const byId = new Map(bRes.data.map(b => [b.id, b]));
  collabBoards = bRes.data.filter(b => mine.has(b.id));
  collabInvites = iRes.data.filter(i => !mine.has(i.board_id))
    .map(i => Object.assign({}, i, { board: byId.get(i.board_id) || null }));

  collabItems = new Map();
  collabBoards.forEach(b => collabItems.set(b.id, []));
  if (collabBoards.length) {
    const itRes = await supabase.from('board_items').select(ITEM_COLS)
      .in('board_id', collabBoards.map(b => b.id))
      .order('created_at', { ascending: false })
      .limit(800);
    if (uid !== currentUserId) return;
    if (itRes.error) console.error(itRes.error);
    else itRes.data.forEach(it => collabItems.get(it.board_id).push(it));
  }

  collabLoaded = true;
  if (pendingCollabId) { collabOpenId = pendingCollabId; pendingCollabId = null; }
  if (collabOpenId && !collabBoard()) { collabOpenId = null; if (parseRoute().name === 'collabs') replaceRoute('/collabs'); }
  renderCollabs();
}

function renderCollabs() {
  if (viewCollabs.hidden && !collabLoaded) return;
  collabRoot.replaceChildren();
  if (!collabLoaded) { const wait = h('p', 'note'); setLoading(wait); collabRoot.appendChild(wait); return; }
  const board = collabBoard();
  if (board) renderCollabDetail(board);
  else renderCollabList();
}

function avatarRow(ids, max) {
  const row = h('span', 'avatar-row');
  ids.slice(0, max).forEach(id => row.appendChild(avatarEl(personOf(id), 'xs')));
  if (ids.length > max) row.appendChild(h('span', 'avatar-more', '+' + (ids.length - max)));
  return row;
}

function buildFriendPicker(container, candidates, disabled, onChange) {
  container.replaceChildren();
  if (!candidates.length) {
    container.appendChild(h('p', 'hint', 'Everyone is already in this collab.'));
    return;
  }
  candidates.forEach(function(p) {
    const off = disabled.has(p.id);
    const row = h('label', 'pick-item' + (off ? ' disabled' : ''));
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.value = p.id;
    box.disabled = off;
    box.addEventListener('change', onChange);
    row.append(box, avatarEl(p, 'sm'), h('span', 'person-name', nameOf(p)));
    if (off) row.appendChild(h('span', 'person-tag', 'Invited'));
    container.appendChild(row);
  });
}

function pickedFriends(container) {
  return Array.from(container.querySelectorAll('input:checked')).map(i => i.value);
}

async function sendInvites(boardId, ids) {
  if (!ids.length) return { error: null };
  return supabase.from('board_invites').insert(ids.map(id => ({ board_id: boardId, invitee_id: id })));
}

function renderCollabList() {
  const head = h('div', 'collab-head');
  head.append(h('h1', null, 'Collabs'),
    h('p', 'collab-sub', 'Shared moodboards for art, music, movies and anything else you collect together.'));
  const newBtn = h('button', 'btn primary', 'New collab');
  newBtn.type = 'button';
  newBtn.addEventListener('click', function() {
    collabNewForm.reset();
    collabNewMessage.textContent = '';
    buildFriendPicker(collabFriends, people.filter(p => p.id !== currentUserId), new Set(), function() {});
    collabNewDialog.showModal();
    collabName.focus();
  });
  head.appendChild(newBtn);
  collabRoot.appendChild(head);

  if (collabInvites.length) {
    const box = h('div', 'invites');
    box.id = 'collabInvites';
    box.appendChild(h('h2', 'collab-h2', 'Invitations'));
    collabInvites.forEach(function(inv) {
      const card = h('div', 'invite-card');
      const text = h('span', 'invite-text');
      text.append(h('b', null, nameOf(personOf(inv.inviter_id))), document.createTextNode(' invited you to '),
        h('b', null, inv.board ? inv.board.name : 'a collab'));
      const accept = h('button', 'btn small primary', 'Accept');
      const decline = h('button', 'btn small', 'Decline');
      accept.type = decline.type = 'button';
      accept.addEventListener('click', async function() {
        accept.disabled = decline.disabled = true;
        const { data, error } = await supabase.rpc('accept_invite', { p_board: inv.board_id });
        if (error) { console.error(error); showToast(explain(error)); accept.disabled = decline.disabled = false; return; }
        await loadCollabs();
        go('/collabs/' + data);
      });
      decline.addEventListener('click', async function() {
        accept.disabled = decline.disabled = true;
        const { error } = await supabase.from('board_invites').delete().eq('id', inv.id);
        if (error) { console.error(error); showToast(explain(error)); accept.disabled = decline.disabled = false; return; }
        loadCollabs();
      });
      card.append(avatarEl(personOf(inv.inviter_id), 'sm'), text, h('span', 'invite-actions'));
      card.lastChild.append(accept, decline);
      box.appendChild(card);
    });
    collabRoot.appendChild(box);
  }

  if (!collabBoards.length) {
    collabRoot.appendChild(h('p', 'note', 'No collabs yet. Start one and pick friends to add.'));
    return;
  }

  const list = h('div', 'collab-list');
  collabBoards.forEach(function(b) {
    const items = collabItems.get(b.id) || [];
    const members = (collabMembers.get(b.id) || []).map(m => m.user_id);
    const card = h('button', 'collab-card');
    card.type = 'button';
    const mosaic = h('span', 'cc-mosaic');
    for (let i = 0; i < 4; i++) {
      const cell = h('span', 'cc-cell');
      const it = items[i];
      const thumb = it ? thumbOf(it) : null;
      if (thumb) {
        const img = document.createElement('img');
        img.src = thumb;
        bindThumb(img, it);
        img.alt = '';
        img.loading = 'lazy';
        cell.appendChild(img);
      } else if (it) {
        cell.style.setProperty('--hue', hashStr(it.id) % 360);
        cell.classList.add('tint');
      }
      mosaic.appendChild(cell);
    }
    const body = h('span', 'cc-body');
    body.appendChild(h('span', 'cc-name', b.name));
    if (b.description) body.appendChild(h('span', 'cc-desc', b.description));
    const meta = h('span', 'cc-meta');
    meta.append(avatarRow(members, 4),
      h('span', null, members.length + (members.length === 1 ? ' person' : ' people') + ' · ' + items.length + (items.length === 1 ? ' item' : ' items')));
    body.appendChild(meta);
    card.append(mosaic, body);
    card.addEventListener('click', () => go('/collabs/' + b.id));
    list.appendChild(card);
  });
  collabRoot.appendChild(list);
}

function renderCollabDetail(board) {
  const owner = iAmOwner(board);
  const members = (collabMembers.get(board.id) || []).map(m => m.user_id);
  const items = collabItems.get(board.id) || [];

  const head = h('div', 'collab-head detail');
  const back = h('button', 'btn small back', '← All collabs');
  back.type = 'button';
  back.addEventListener('click', goBack);
  head.appendChild(back);
  head.appendChild(h('h1', null, board.name));
  if (board.description) head.appendChild(h('p', 'collab-sub', board.description));

  const people = h('button', 'collab-people');
  people.type = 'button';
  people.append(avatarRow(members, 5), h('span', null, members.length + (members.length === 1 ? ' person' : ' people')));
  people.addEventListener('click', openInvite);
  head.appendChild(people);

  const actions = h('div', 'collab-actions');
  const add = h('button', 'btn primary', 'Add to board');
  const invite = h('button', 'btn', 'Invite');
  const leave = h('button', 'btn', owner ? 'Delete board' : 'Leave');
  add.type = invite.type = leave.type = 'button';
  add.addEventListener('click', openItemDialog);
  invite.addEventListener('click', openInvite);
  confirmTap(leave, owner ? 'Delete for everyone?' : 'Leave this board?', async function() {
    const q = owner
      ? supabase.from('boards').delete().eq('id', board.id)
      : supabase.from('board_members').delete().eq('board_id', board.id).eq('user_id', currentUserId);
    const { error } = await q;
    if (error) { console.error(error); showToast(explain(error)); return; }
    showToast(owner ? 'Board deleted' : 'You left ' + board.name);
    collabOpenId = null;
    replaceRoute('/collabs');
    loadCollabs();
  });
  actions.append(add, invite, leave);
  head.appendChild(actions);
  collabRoot.appendChild(head);

  if (!items.length) {
    collabRoot.appendChild(h('p', 'note', 'Nothing here yet. Add the first song, video or picture.'));
    return;
  }
  const wall = h('div', 'cm-wall');
  items.forEach(it => wall.appendChild(collabItemEl(it, board)));
  collabRoot.appendChild(wall);
}

function collabItemEl(item, board) {
  const el = h('button', 'cm-item kind-' + item.kind);
  el.type = 'button';
  const label = item.title || item.caption || '';
  el.setAttribute('aria-label', (label || KIND_LABEL[item.kind] || 'Item') + ', added by ' + nameOf(personOf(item.user_id)));

  const thumb = thumbOf(item);
  if (thumb) {
    const img = document.createElement('img');
    img.className = 'cm-img';
    img.src = thumb;
    bindThumb(img, item);
    img.alt = '';
    img.loading = 'lazy';
    el.appendChild(img);
  } else {
    const fb = h('span', 'cm-fallback', label || KIND_LABEL[item.kind] || 'Item');
    fb.style.setProperty('--hue', hashStr(item.id) % 360);
    el.appendChild(fb);
  }
  if (item.kind === 'spotify') el.appendChild(h('span', 'tile-badge', '♪'));
  if (item.kind === 'youtube') el.appendChild(h('span', 'tile-badge', '▶'));

  const info = h('span', 'cm-info');
  if (label) info.appendChild(h('span', 'cm-label', label));
  const by = h('span', 'cm-by');
  by.append(avatarEl(personOf(item.user_id), 'xs'), h('span', null, item.user_id === currentUserId ? 'You' : nameOf(personOf(item.user_id))));
  info.appendChild(by);
  el.appendChild(info);
  el.addEventListener('click', () => openItem(item, board));
  return el;
}

function openItem(item, board) {
  const person = personOf(item.user_id);
  const isMine = item.user_id === currentUserId;
  dialogEmbed.replaceChildren(mediaEmbed(item));
  dialogTitle.textContent = item.title || '';
  dialogTitle.hidden = !item.title;
  dialogCaption.replaceChildren();
  if (item.caption) dialogCaption.textContent = item.caption;
  dialogCaption.hidden = !item.caption;

  const added = new Date(item.created_at);
  const who = h('span', 'who');
  who.append(
    h('b', null, (isMine ? 'You' : nameOf(person)) + ' · ' + prettyDate(dayStr(myTz(), added))),
    h('span', null, 'Added at ' + formatTime(added, myTz())));
  dialogAuthor.replaceChildren(avatarEl(person, 'sm'), who);

  const orig = originalLink(item);
  dialogLink.hidden = !orig;
  if (orig) { dialogLink.href = orig.href; dialogLink.textContent = orig.text; }

  dialogPromptEl.hidden = true;
  buildSocial(item, isMine || iAmOwner(board), true);
  const canRemove = isMine || iAmOwner(board);
  dialogRemove.hidden = !canRemove;
  dialogRemove.textContent = 'Remove from board';
  dialogRemove.classList.remove('danger');
  let armed = false;
  dialogRemove.onclick = async function() {
    if (!armed) {
      armed = true;
      dialogRemove.textContent = 'Tap again to remove';
      dialogRemove.classList.add('danger');
      setTimeout(function() { armed = false; dialogRemove.textContent = 'Remove from board'; dialogRemove.classList.remove('danger'); }, 3000);
      return;
    }
    const { error } = await supabase.from('board_items').delete().eq('id', item.id);
    if (error) { console.error(error); showToast(explain(error)); return; }
    if (isMine && item.image_path) await supabase.storage.from(BUCKET).remove(imageFiles(item.image_path));
    postDialog.close();
    showToast('Removed');
    loadCollabs();
  };
  postDialog.showModal();
}

function closeCollabNew() { collabNewDialog.close(); }
$('collabNewClose').addEventListener('click', closeCollabNew);
$('collabNewCancel').addEventListener('click', closeCollabNew);
collabNewDialog.addEventListener('click', e => { if (e.target === collabNewDialog) closeCollabNew(); });
collabNewForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  const name = collabName.value.trim();
  if (!name) { collabNewMessage.textContent = 'Give your collab a name.'; return; }
  collabNewSave.disabled = true;
  const { data, error } = await supabase.rpc('create_board', { p_name: name, p_description: collabDesc.value.trim() || null });
  collabNewSave.disabled = false;
  if (error) {
    console.error(error);
    collabNewMessage.textContent = 'Could not create it: ' + explain(error);
    return;
  }
  const chosen = pickedFriends(collabFriends);
  const inv = await sendInvites(data, chosen);
  if (inv.error) console.error(inv.error);
  collabNewDialog.close();
  await loadCollabs();
  go('/collabs/' + data);
  showToast(chosen.length && !inv.error
    ? 'Collab created. Invited ' + chosen.length + (chosen.length === 1 ? ' friend' : ' friends')
    : 'Collab created');
});

function clearItemPreview() {
  itemKey = null;
  if (itemObjectUrl) URL.revokeObjectURL(itemObjectUrl);
  itemObjectUrl = null;
  itemPreview.replaceChildren();
  itemHint.textContent = '';
}

function openItemDialog() {
  itemForm.reset();
  clearItemPreview();
  itemMessage.textContent = '';
  itemDialog.showModal();
  itemUrl.focus();
}

itemUrl.addEventListener('input', function() {
  const raw = itemUrl.value.trim();
  itemMessage.textContent = '';
  if (raw && itemFile.value) itemFile.value = '';
  const found = parseMedia(raw);
  const key = found ? found.kind + ':' + found.id : null;
  if (key !== null && key === itemKey) return;
  clearItemPreview();
  if (found) {
    itemKey = key;
    itemPreview.appendChild(found.kind === 'spotify' ? spotifyEmbed(found.id) : youtubeEmbed(found.id));
  } else if (raw) {
    itemHint.textContent = 'That doesn’t look like a Spotify song or YouTube video link yet.';
  }
});

itemFile.addEventListener('change', async function() {
  itemMessage.textContent = '';
  clearItemPreview();
  const file = await resolvePicked(itemFile, itemHint);
  if (!file) return;
  if (!IMAGE_TYPES[file.type]) {
    itemFile.value = '';
    itemHint.textContent = 'Please choose ' + PICTURE_TYPES_TEXT + '.';
    return;
  }
  if (file.size > MAX_PICK_BYTES) {
    itemFile.value = '';
    itemHint.textContent = 'That picture is too big (the limit is 30 MB).';
    return;
  }
  itemUrl.value = '';
  itemKey = 'file';
  itemObjectUrl = URL.createObjectURL(file);
  const img = document.createElement('img');
  img.className = 'post-image';
  img.src = itemObjectUrl;
  img.alt = 'Preview of your picture';
  itemPreview.appendChild(img);
});

function closeItemDialog() { itemDialog.close(); }
$('itemClose').addEventListener('click', closeItemDialog);
$('itemCancel').addEventListener('click', closeItemDialog);
itemDialog.addEventListener('click', e => { if (e.target === itemDialog) closeItemDialog(); });
itemDialog.addEventListener('close', clearItemPreview);

itemForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  itemMessage.textContent = '';
  const boardId = collabOpenId;
  if (!boardId) return;
  const file = itemFile.files[0];
  const caption = itemCaption.value.trim() || null;
  const finish = function(msg) { itemSave.disabled = false; itemSave.textContent = 'Add'; if (msg) itemMessage.textContent = msg; };
  let row = null;
  let uploadedPath = null;
  itemSave.disabled = true;

  if (file) {
    itemSave.textContent = 'Uploading...';
    const sent = await uploadPicture(file);
    if (sent.tooBig) { finish('That picture is still over 10 MB after resizing. Please choose a smaller one.'); return; }
    if (sent.error) { console.error(sent.error); finish('The picture could not be uploaded: ' + explain(sent.error)); return; }
    uploadedPath = sent.path;
    row = { kind: 'image', image_path: sent.path, caption: caption };
  } else {
    const found = parseMedia(itemUrl.value);
    if (!found) { finish('Paste a Spotify song or YouTube video link, or upload a picture.'); return; }
    itemSave.textContent = 'Adding...';
    const info = await fetchInfo(found.kind, found.id);
    if (info && info.missing) {
      finish(found.kind === 'spotify'
        ? 'Spotify could not find that track. Check the link and try again.'
        : 'YouTube could not find that video, or its owner does not allow it to be embedded.');
      return;
    }
    row = { kind: found.kind, media_id: found.id, title: info ? info.title : null, cover_url: info ? info.cover : null, caption: caption };
  }

  row.board_id = boardId;
  const { error } = await supabase.from('board_items').insert([row]);
  if (error) {
    console.error(error);
    if (uploadedPath) await supabase.storage.from(BUCKET).remove(imageFiles(uploadedPath));
    finish('Something went wrong: ' + explain(error));
    return;
  }
  finish();
  itemDialog.close();
  showToast('Added to the board');
  loadCollabs();
});

async function openInvite() {
  const board = collabBoard();
  if (!board) return;
  inviteTitle.textContent = 'Add friends to ' + board.name;
  inviteList.replaceChildren(clockLoader('xs'));
  inviteSend.disabled = true;
  inviteSend.textContent = 'Add friends';
  memberList.replaceChildren();
  inviteDialog.showModal();
  renderMembers(board);
  refreshInviteList(board);
}

async function refreshInviteList(board) {
  const res = await supabase.from('board_invites').select('invitee_id').eq('board_id', board.id);
  const pending = new Set(res.error ? [] : res.data.map(r => r.invitee_id));
  const memberIds = new Set((collabMembers.get(board.id) || []).map(m => m.user_id));
  const others = people.filter(p => !memberIds.has(p.id));
  buildFriendPicker(inviteList, others, pending, function() {
    const n = pickedFriends(inviteList).length;
    inviteSend.disabled = n === 0;
    inviteSend.textContent = n ? 'Add ' + n + (n === 1 ? ' friend' : ' friends') : 'Add friends';
  });
  inviteSend.disabled = true;
  inviteSend.textContent = 'Add friends';
}

inviteSend.addEventListener('click', async function() {
  const board = collabBoard();
  const ids = pickedFriends(inviteList);
  if (!board || !ids.length) return;
  inviteSend.disabled = true;
  inviteSend.textContent = 'Adding...';
  const { error } = await sendInvites(board.id, ids);
  if (error && error.code !== '23505') {
    console.error(error);
    showToast(explain(error));
    inviteSend.disabled = false;
    inviteSend.textContent = 'Add friends';
    return;
  }
  showToast(ids.length === 1 ? 'Invited ' + nameOf(personOf(ids[0])) : 'Invited ' + ids.length + ' friends', 'bell');
  refreshInviteList(board);
});

function renderMembers(board) {
  memberList.replaceChildren();
  (collabMembers.get(board.id) || []).forEach(function(m) {
    const p = personOf(m.user_id);
    const row = h('div', 'person-row');
    row.append(avatarEl(p, 'sm'), h('span', 'person-name', m.user_id === currentUserId ? nameOf(p) + ' (you)' : nameOf(p)));
    if (m.role === 'owner') {
      row.appendChild(h('span', 'person-tag', 'Owner'));
    } else if (iAmOwner(board)) {
      const rm = h('button', 'btn small', 'Remove');
      rm.type = 'button';
      confirmTap(rm, 'Sure?', async function() {
        const { error } = await supabase.from('board_members').delete().eq('board_id', board.id).eq('user_id', m.user_id);
        if (error) { console.error(error); showToast(explain(error)); return; }
        await loadCollabs();
        const b = collabBoard();
        if (b) { renderMembers(b); refreshInviteList(b); }
      });
      row.appendChild(rm);
    }
    memberList.appendChild(row);
  });
}

$('inviteClose').addEventListener('click', () => inviteDialog.close());
inviteDialog.addEventListener('click', e => { if (e.target === inviteDialog) inviteDialog.close(); });

tabCollabs.addEventListener('click', () => go('/collabs'));

function setWidgetOpen(open) {
  friendsWidget.classList.toggle('open', open);
  fwHead.setAttribute('aria-expanded', String(open));
}

let fwCloseTimer = 0;
let fwPointer = 'mouse';
friendsWidget.addEventListener('pointerdown', function(e) { fwPointer = e.pointerType || 'mouse'; });
friendsWidget.addEventListener('keydown', function() { fwPointer = 'key'; });
friendsWidget.addEventListener('pointerenter', function(e) {
  if (e.pointerType !== 'mouse') return;
  clearTimeout(fwCloseTimer);
  setWidgetOpen(true);
});
friendsWidget.addEventListener('pointerleave', function(e) {
  if (e.pointerType !== 'mouse') return;
  clearTimeout(fwCloseTimer);
  fwCloseTimer = setTimeout(() => setWidgetOpen(false), 200);
});
fwHead.addEventListener('click', function() {
  if (fwPointer === 'mouse') setWidgetOpen(true);
  else setWidgetOpen(!friendsWidget.classList.contains('open'));
});
document.addEventListener('pointerdown', function(e) {
  if (!friendsWidget.contains(e.target)) setWidgetOpen(false);
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') setWidgetOpen(false);
});

function renderFriends() {
  const others = people.filter(p => p.id !== currentUserId);
  fwStack.replaceChildren();
  others.slice(0, 4).forEach(p => fwStack.appendChild(avatarEl(p, 'xs')));
  if (others.length === 0) fwStack.appendChild(avatarEl(personOf(currentUserId), 'xs'));
  fwLabel.textContent = others.length === 0 ? 'Invite friends' : 'Friends · ' + others.length;

  const sorted = people.slice().sort(function(a, b) {
    if (a.id === currentUserId) return -1;
    if (b.id === currentUserId) return 1;
    return nameOf(a).localeCompare(nameOf(b));
  });

  fwGrid.replaceChildren();
  sorted.forEach(function(p) {
    const tile = h('button', 'fw-tile');
    tile.type = 'button';
    tile.title = nameOf(p) + ' (' + handleOf(p) + ') – ' + (p.tz || 'UTC');

    const av = h('span', 'fw-avatar' + (recentPosters.has(p.id) ? ' posted' : ''));
    av.appendChild(avatarEl(p, 'sm'));
    const chip = streakChip(p.id === currentUserId ? myStats().current : statsOf(p.id).current, true);
    if (chip) av.appendChild(chip);
    tile.appendChild(av);

    tile.appendChild(h('span', 'fw-name', p.id === currentUserId ? 'You' : nameOf(p)));
    tile.appendChild(clockEl(tzOf(p.id === currentUserId ? { tz: myTz() } : p), false));
    tile.appendChild(h('span', 'fw-city', placeOf(p, p.id === currentUserId ? myTz() : p.tz)));

    tile.addEventListener('click', function() {
      setWidgetOpen(false);
      go(profilePath(p));
    });
    fwGrid.appendChild(tile);
  });
}

function renderBoardHead(person, list) {
  const isMe = person.id === currentUserId;
  if (!isMe) document.title = nameOf(person) + ' · ' + BASE_TITLE;
  const tz = isMe ? myTz() : tzOf(person);
  boardHead.replaceChildren();

  if (!isMe) {
    const back = h('button', 'btn small back', '← Back');
    back.type = 'button';
    back.addEventListener('click', goBack);
    boardHead.appendChild(back);
  }

  const ring = h('span', 'day-ring');
  ring.dataset.uid = person.id;
  ring.dataset.tz = tz;
  ring.appendChild(avatarEl(person, 'lg'));
  boardHead.appendChild(ring);
  paintOnline();
  boardHead.appendChild(h('h1', 'board-name', nameOf(person)));
  if (person.bio) boardHead.appendChild(h('p', 'board-bio', person.bio));

  const clock = h('div', 'board-clock');
  clock.append(clockEl(tz, true), h('span', 'tzname', placeOf(person, tz) + ' · ' + offsetLabel(tz)));
  boardHead.appendChild(clock);

  if (list) {
    const s = streakStats(list.map(p => p.post_date), tz);
    const stats = h('div', 'board-stats');
    const mk = function(label, value, withFlame) {
      const box = h('div', 'stat' + (withFlame && value > 0 ? ' hot tier-' + tierOf(value) : ''));
      const num = h('div', 'stat-num');
      if (withFlame) num.appendChild(flameEl(value));
      const n = h('span', null, '0');
      num.appendChild(n);
      box.append(num, h('div', 'stat-label', label));
      countUp(n, value);
      return box;
    };
    stats.append(mk('Day streak', s.current, true), mk('Longest', s.longest, false), mk('Posts', s.total, false));
    boardHead.appendChild(stats);

    const badges = h('div', 'badges');
    MILESTONES.forEach(function(m, i) {
      const earned = s.longest >= m;
      const b = h('span', 'badge' + (earned ? ' earned tier-' + tierOf(m) : ''), String(m));
      b.style.setProperty('--i', String(i));
      b.title = earned ? m + '-day streak badge: earned' : m + '-day streak badge: not yet';
      badges.appendChild(b);
    });
    boardHead.appendChild(badges);
  }

  if (isMe) {
    const edit = h('button', 'btn', 'Edit profile');
    edit.type = 'button';
    edit.addEventListener('click', openProfile);
    boardHead.appendChild(edit);
  }
}

async function showBoard(userId, keepScroll) {
  boardUserId = userId;
  showView('board', keepScroll);
  loadPrefs();
  if (userId === currentUserId && boardMode === 'everyone') return showEveryone(keepScroll);

  const seq = ++boardSeq;
  const person = personOf(userId);
  syncBoardBar();
  renderBoardHead(person, null);
  boardGrid.replaceChildren();
  boardData = [];
  setLoading(boardNote);

  const evOn = eventsActive();
  const [res] = await Promise.all([
    supabase.from('posts').select(POST_COLS)
      .eq('user_id', userId)
      .order('post_date', { ascending: false })
      .limit(BOARD_LIMIT),
    evOn ? loadEvents() : null
  ]);
  const { data, error } = res;

  if (seq !== boardSeq) return;
  if (error) {
    console.error(error);
    setNote(boardNote, 'Could not load this moodboard: ' + explain(error), true);
    return;
  }

  const hideToday = userId !== currentUserId && !mineToday && LOCK_UNTIL_YOU_POST;
  const shown = hideToday ? data.filter(p => p.post_date < myToday()) : data;
  const hidden = data.length - shown.length;
  renderBoardHead(person, shown);
  boardNote.hidden = true;
  boardData = shown;

  if (shown.length === 0) {
    setNote(boardNote, userId === currentUserId
      ? 'Your board is empty. Post something on Home to start it.'
      : hidden ? 'Post your moment on Home to see ' + nameOf(person) + '’s moment from today.'
      : nameOf(person) + ' hasn’t posted anything yet.');
  } else if (hidden) {
    setNote(boardNote, 'Post your moment on Home to unlock today’s moment from ' + nameOf(person) + '.');
  }
  renderBoardBody();
}

async function showEveryone(keepScroll) {
  const seq = ++boardSeq;
  boardUserId = currentUserId;
  showView('board', keepScroll);
  syncBoardBar();
  renderEveryoneHead(null);
  boardGrid.replaceChildren();
  boardData = [];
  setLoading(boardNote);

  const locked = !mineToday && LOCK_UNTIL_YOU_POST;
  const since = shiftDay(myToday(), -183);
  const [res] = await Promise.all([
    supabase.from('posts').select(POST_COLS)
      .gte('post_date', since)
      .order('post_date', { ascending: false })
      .limit(1500),
    eventsActive() ? loadEvents() : null
  ]);
  if (seq !== boardSeq) return;
  if (res.error) {
    console.error(res.error);
    setNote(boardNote, 'Could not load the everyone board: ' + explain(res.error), true);
    return;
  }

  boardData = locked ? res.data.filter(p => p.post_date < myToday()) : res.data;
  renderEveryoneHead(boardData);
  if (locked) setNote(boardNote, 'Post your moment on Home to unlock today’s moments. Everything before today is open.');
  else if (!boardData.length) setNote(boardNote, 'Nobody has posted anything in the last six months.');
  else boardNote.hidden = true;
  renderBoardBody();
}

function renderEveryoneHead(list) {
  boardHead.replaceChildren();
  const stack = h('div', 'everyone-stack');
  people.slice(0, 6).forEach(p => stack.appendChild(avatarEl(p, 'md')));
  boardHead.append(stack, h('h1', 'board-name', 'Everyone'),
    h('p', 'board-bio', 'Every friend’s moments in one calendar. Tap a day to see them all.'));
  if (list && list.length) {
    const who = new Set(list.map(p => p.user_id)).size;
    boardHead.appendChild(h('p', 'hint center',
      list.length + (list.length === 1 ? ' moment' : ' moments') + ' from ' + who + (who === 1 ? ' friend' : ' friends') + ' in the last six months'));
  }
}

function longDate(str) {
  return new Date(str + 'T12:00:00Z').toLocaleDateString(undefined, {
    day: 'numeric', month: 'short', timeZone: 'UTC'
  });
}

function collageCell(post) {
  const thumb = thumbOf(post);
  if (thumb) {
    const img = document.createElement('img');
    img.src = thumb;
    bindThumb(img, post);
    img.alt = '';
    img.loading = 'lazy';
    return img;
  }
  const fb = h('div', 'tile-fallback');
  fb.style.setProperty('--hue', hashStr(post.id) % 360);
  return fb;
}

function boardTile(posts, onClick, showCount) {
  const post = posts[posts.length - 1];
  const label = post.title || post.caption || '';
  const tile = h('button', 'tile');
  tile.type = 'button';
  tile.setAttribute('aria-label', posts.length > 1
    ? posts.length + ' moments, ' + prettyDate(post.post_date)
    : (label || KIND_LABEL[post.kind] || 'Post') + ', ' + prettyDate(post.post_date));

  if (posts.length > 1) {
    const shown = posts.slice(-4);
    const collage = h('span', 'collage n' + shown.length);
    shown.forEach(p => collage.appendChild(collageCell(p)));
    tile.appendChild(collage);
  } else {
    const thumb = thumbOf(post);
    if (thumb) {
      const img = document.createElement('img');
      img.src = thumb;
      bindThumb(img, post);
      img.alt = '';
      img.loading = 'lazy';
      tile.appendChild(img);
    } else {
      const fb = h('div', 'tile-fallback', label || KIND_LABEL[post.kind] || 'Post');
      fb.style.setProperty('--hue', hashStr(post.id) % 360);
      tile.appendChild(fb);
    }
  }

  const over = h('span', 'tile-overlay');
  over.appendChild(h('b', null, longDate(post.post_date)));
  if (showCount) over.appendChild(h('i', 'tile-count', String(posts.length)));
  tile.appendChild(over);
  tile.addEventListener('click', onClick || (() => openPost(post, tile.querySelector('img'))));
  return tile;
}

function renderBoardBody() {
  boardGrid.replaceChildren();
  const everyone = boardMode === 'everyone' && boardUserId === currentUserId;
  const evOn = eventsActive();
  const evs = evOn ? eventsList : [];
  if (!boardData.length && !evOn) return;
  const person = personOf(boardUserId);
  const today = dayStr(boardUserId === currentUserId ? myTz() : tzOf(person));

  const byDay = new Map();
  boardData.forEach(function(p) {
    if (!byDay.has(p.post_date)) byDay.set(p.post_date, []);
    byDay.get(p.post_date).push(p);
  });

  const months = new Set(boardData.map(p => p.post_date.slice(0, 7)));
  months.add(today.slice(0, 7));
  evs.forEach(function(ev) {
    let k = ev.start_date.slice(0, 7);
    for (let n = 0; k <= ev.end_date.slice(0, 7) && n < 36; n++) { months.add(k); k = nextMonthKey(k); }
  });

  Array.from(months).sort().reverse().forEach(function(key) {
    const y = Number(key.slice(0, 4));
    const m = Number(key.slice(5, 7));
    const daysIn = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
    const first = key + '-01', last = key + '-' + String(daysIn).padStart(2, '0');
    const count = boardData.filter(p => p.post_date.slice(0, 7) === key).length;
    const monthEvs = evs.filter(ev => ev.start_date <= last && ev.end_date >= first);

    const month = h('section', 'cal-month');
    const head = h('header', 'cal-head');
    const bits = [];
    if (count || !monthEvs.length) bits.push(count + (count === 1 ? ' moment' : ' moments'));
    if (monthEvs.length) bits.push(monthEvs.length + (monthEvs.length === 1 ? ' event' : ' events'));
    head.append(
      h('h3', null, new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(undefined, { month: 'long', year: 'numeric', timeZone: 'UTC' })),
      h('span', null, bits.join(' · ')));
    month.appendChild(head);

    const dows = h('div', 'cal-dows');
    ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach(d => dows.appendChild(h('span', null, d)));
    month.appendChild(dows);

    const grid = h('div', 'cal-grid');
    const notable = notableDays(y);
    const birthdays = (everyone ? people : [person]).map(p => ({ p: p, date: birthdayDate(p, y) }));
    const isMe = boardUserId === currentUserId;
    const notes = [];
    for (let i = 0; i < lead; i++) grid.appendChild(h('span', 'cal-pad'));
    for (let d = 1; d <= daysIn; d++) {
      const date = key + '-' + String(d).padStart(2, '0');
      const dayPosts = byDay.get(date) || [];
      const post = dayPosts[dayPosts.length - 1] || null;
      const dayEvs = evs.filter(ev => ev.start_date <= date && date <= ev.end_date);
      const marks = (notable.get(date) || []).slice();
      birthdays.forEach(function(b) {
        if (b.date !== date) return;
        const own = b.p.id === currentUserId;
        marks.push({ name: (own ? 'Your' : nameOf(b.p) + '’s') + ' birthday', emoji: '🎂', birthday: true });
      });

      const cls = 'cal-cell' + (date === today ? ' today' : '') + (date > today ? ' future' : '')
        + (post ? ' has-post' : '') + (marks.length ? ' notable' : '') + (marks.some(x => x.birthday) ? ' birthday' : '')
        + (dayEvs.length ? ' has-evt' : '');
      const cell = h('div', cls);
      const num = h('span', 'cal-num', String(d));
      if (post) {
        cell.append(boardTile(everyone ? dayPosts : [post], everyone ? () => openDay(date) : null, everyone));
        const col = (lead + d - 1) % 7;
        if (col === 0) cell.classList.add('edge-l');
        if (col === 6) cell.classList.add('edge-r');
      } else {
        cell.appendChild(num);
      }
      if (marks.length) {
        cell.title = marks.map(x => x.name).join(' · ');
        cell.appendChild(h('span', 'cal-marks', marks.map(x => x.emoji).join('')));
        marks.forEach(x => notes.push({ day: d, mark: x }));
      }
      if (dayEvs.length) {
        const bars = h('span', 'cal-evts');
        dayEvs.slice(0, 3).forEach(function(ev) {
          const bar = h('i', 'evt-bar');
          bar.style.background = eventColor(ev);
          bars.appendChild(bar);
        });
        cell.appendChild(bars);
        cell.title = (cell.title ? cell.title + ' · ' : '') + dayEvs.map(ev => ev.title).join(' · ');
      }

      let action = null;
      if (everyone) {
        if (!post) action = dayEvs.length ? () => openDay(date) : (evOn ? () => openEventForm(null, date) : null);
      } else if (evOn && !post) {
        action = !dayEvs.length ? () => openEventForm(null, date)
          : dayEvs.length === 1 ? () => openEventForm(dayEvs[0]) : () => openDay(date);
      }
      if (action) {
        cell.classList.add('actionable');
        cell.tabIndex = 0;
        cell.setAttribute('role', 'button');
        cell.setAttribute('aria-label', dayEvs.length ? prettyDate(date) + ', ' + dayEvs.map(ev => ev.title).join(', ') : 'Add an event on ' + prettyDate(date));
        cell.addEventListener('click', function(e) { if (!e.target.closest('.tile')) action(); });
        cell.addEventListener('keydown', function(e) {
          if ((e.key === 'Enter' || e.key === ' ') && e.target === cell) { e.preventDefault(); action(); }
        });
      }
      grid.appendChild(cell);
    }
    month.appendChild(grid);

    if (notes.length) {
      const monthName = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(undefined, { month: 'short', timeZone: 'UTC' });
      const list = h('div', 'cal-notes');
      notes.forEach(n => list.appendChild(h('span', 'cal-note' + (n.mark.birthday ? ' birthday' : ''),
        n.mark.emoji + ' ' + n.day + ' ' + monthName + ' · ' + n.mark.name)));
      month.appendChild(list);
    }
    if (monthEvs.length) {
      const list = h('div', 'cal-events');
      monthEvs.forEach(ev => list.appendChild(eventRow(ev)));
      month.appendChild(list);
    }
    boardGrid.appendChild(month);
  });
}

const EVENT_COLS = 'id, owner_id, title, start_date, end_date, notes, board_id, created_at';
const EVENT_COLORS = ['#1f63e0', '#19a7e0', '#5a67e8', '#0b8aa0', '#6f7f99'];
const eventColor = (ev) => EVENT_COLORS[hashStr(ev.id) % EVENT_COLORS.length];

function nextMonthKey(key) {
  const y = Number(key.slice(0, 4)), m = Number(key.slice(5, 7));
  return m === 12 ? (y + 1) + '-01' : y + '-' + String(m + 1).padStart(2, '0');
}

function loadPrefs() {
  if (prefsFor === currentUserId) return;
  prefsFor = currentUserId;
  try { showEvents = localStorage.getItem('chronogram.events.' + currentUserId) !== '0'; } catch (e) { showEvents = true; }
}
const eventsActive = () => showEvents && !eventsUnavailable && boardUserId === currentUserId;

async function loadEvents() {
  const { data, error } = await supabase.from('events').select(EVENT_COLS)
    .gte('end_date', shiftDay(myToday(), -370))
    .order('start_date', { ascending: true })
    .limit(500);
  if (error) {
    console.warn('Events are unavailable (run the latest setup.sql):', error);
    eventsUnavailable = true;
    eventsList = [];
    syncBoardBar();
    return;
  }
  eventsUnavailable = false;
  eventsList = data;
  if (!collabLoaded) loadCollabs().then(() => { if (!viewBoard.hidden) renderBoardBody(); });
}

function syncBoardBar() {
  const show = boardUserId === currentUserId;
  boardBar.hidden = !show;
  boardBar.querySelectorAll('[data-mode]').forEach(function(b) {
    const on = b.dataset.mode === boardMode;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  eventsToggle.checked = showEvents && !eventsUnavailable;
  eventsToggle.disabled = eventsUnavailable;
  addEventBtn.hidden = !eventsActive();
  boardBarNote.hidden = !(show && eventsUnavailable);
  if (eventsUnavailable) boardBarNote.textContent = 'Events need the latest setup.sql to be run in Supabase first.';
}

boardBar.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', function() {
  if (boardMode === b.dataset.mode) return;
  boardMode = b.dataset.mode;
  go(boardsPath(), true);
}));
eventsToggle.addEventListener('change', function() {
  showEvents = eventsToggle.checked;
  try { localStorage.setItem('chronogram.events.' + currentUserId, showEvents ? '1' : '0'); } catch (e) { }
  syncBoardBar();
  showBoard(currentUserId, true);
});
addEventBtn.addEventListener('click', () => openEventForm(null, myToday()));

function fmtDay(date) {
  return new Date(date + 'T12:00:00Z').toLocaleDateString(undefined, { day: 'numeric', month: 'short', timeZone: 'UTC' });
}
function rangeLabel(ev) {
  if (ev.start_date === ev.end_date) return fmtDay(ev.start_date);
  const from = new Date(ev.start_date + 'T12:00:00Z'), to = new Date(ev.end_date + 'T12:00:00Z');
  try {
    return new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', timeZone: 'UTC' }).formatRange(from, to);
  } catch (e) {
    return fmtDay(ev.start_date) + ' – ' + fmtDay(ev.end_date);
  }
}
function boardNameOf(id) {
  const b = collabBoards.find(x => x.id === id);
  return b ? b.name : null;
}

function eventRow(ev) {
  const row = h('button', 'cal-event');
  row.type = 'button';
  const dot = h('i', 'evt-dot');
  dot.style.background = eventColor(ev);
  const text = h('span', 'evt-text');
  text.append(h('span', 'evt-when', rangeLabel(ev)), h('span', 'evt-title', ev.title));
  row.append(dot, text);
  if (ev.board_id) {
    const name = boardNameOf(ev.board_id);
    row.appendChild(h('span', 'evt-link', '↗ ' + (name || 'Moodboard')));
  }
  if (ev.owner_id !== currentUserId) row.appendChild(avatarEl(personOf(ev.owner_id), 'xs'));
  row.addEventListener('click', () => openEventForm(ev));
  return row;
}

function openCollabById(id) {
  [eventDialog, dayDialog].forEach(d => { if (d.open) d.close(); });
  collabOpenId = id;
  pendingCollabId = collabLoaded ? null : id;
  showView('collabs');
  renderCollabs();
  if (!collabLoaded) loadCollabs();
  else if (!collabBoard()) { collabOpenId = null; renderCollabs(); }
}

function openEventForm(ev, date) {
  editingEvent = ev || null;
  const canEdit = !ev || ev.owner_id === currentUserId;
  eventMessage.textContent = '';
  eventForm.reset();
  eventTitle.value = ev ? ev.title : '';
  eventStart.value = ev ? ev.start_date : (date || myToday());
  eventEnd.value = ev ? ev.end_date : eventStart.value;
  eventNotes.value = ev && ev.notes ? ev.notes : '';

  eventBoard.replaceChildren(new Option('No moodboard', ''));
  collabBoards.forEach(b => eventBoard.appendChild(new Option(b.name, b.id)));
  if (ev && ev.board_id && !collabBoards.some(b => b.id === ev.board_id)) eventBoard.appendChild(new Option('A collab moodboard', ev.board_id));
  eventBoard.value = ev && ev.board_id ? ev.board_id : '';
  if (!collabBoards.length && canEdit) eventBoard.title = 'Create a collab first to link one';

  [eventTitle, eventStart, eventEnd, eventBoard, eventNotes].forEach(el => { el.disabled = !canEdit; });
  eventSave.hidden = !canEdit;
  $('eventHeading').textContent = !ev ? 'New event' : canEdit ? 'Edit event' : 'Event';
  updateShareHint(canEdit);

  eventExtra.replaceChildren();
  if (ev && ev.board_id) {
    const open = h('button', 'btn', 'Open moodboard');
    open.type = 'button';
    open.addEventListener('click', () => go('/collabs/' + ev.board_id));
    eventExtra.appendChild(open);
  }
  if (ev && canEdit) {
    const del = h('button', 'btn', 'Delete');
    del.type = 'button';
    confirmTap(del, 'Tap again to delete', deleteEvent);
    eventExtra.appendChild(del);
  }
  if (dayDialog.open) dayDialog.close();
  eventDialog.showModal();
  if (canEdit && !ev) eventTitle.focus();
}

function updateShareHint(canEdit) {
  const ev = editingEvent;
  if (!canEdit) {
    eventShareHint.textContent = 'Added by ' + nameOf(personOf(ev.owner_id)) + ', and shared with this moodboard’s members.';
  } else if (eventBoard.value) {
    const name = boardNameOf(eventBoard.value) || 'that collab';
    eventShareHint.textContent = 'Everyone in “' + name + '” will see this on their calendar.';
  } else {
    eventShareHint.textContent = 'Only you can see this event.';
  }
}
eventBoard.addEventListener('change', () => updateShareHint(true));
eventStart.addEventListener('change', function() {
  if (!eventEnd.value || eventEnd.value < eventStart.value) eventEnd.value = eventStart.value;
});

eventForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  const title = eventTitle.value.trim();
  const start = eventStart.value, end = eventEnd.value || eventStart.value;
  if (!title) { eventMessage.textContent = 'Give the event a name.'; return; }
  if (!start) { eventMessage.textContent = 'Choose a start date.'; return; }
  if (end < start) { eventMessage.textContent = 'The end date can’t be before the start date.'; return; }
  const days = (Date.parse(end + 'T00:00:00Z') - Date.parse(start + 'T00:00:00Z')) / 86400000;
  if (days > 90) { eventMessage.textContent = 'Events can last up to 90 days.'; return; }

  const row = { title: title, start_date: start, end_date: end, notes: eventNotes.value.trim() || null, board_id: eventBoard.value || null };
  eventSave.disabled = true;
  eventMessage.textContent = '';
  const res = editingEvent
    ? await supabase.from('events').update(row).eq('id', editingEvent.id)
    : await supabase.from('events').insert([Object.assign({ owner_id: currentUserId }, row)]);
  eventSave.disabled = false;
  if (res.error) {
    console.error(res.error);
    eventMessage.textContent = 'Could not save: ' + explain(res.error);
    return;
  }
  eventDialog.close();
  showToast(editingEvent ? 'Event updated' : 'Event added');
  await refreshEvents();
});

async function deleteEvent() {
  if (!editingEvent) return;
  const { error } = await supabase.from('events').delete().eq('id', editingEvent.id);
  if (error) {
    console.error(error);
    eventMessage.textContent = 'Could not delete: ' + explain(error);
    return;
  }
  eventDialog.close();
  showToast('Event deleted');
  await refreshEvents();
}

async function refreshEvents() {
  await loadEvents();
  if (viewBoard.hidden) return;
  syncBoardBar();
  renderBoardBody();
}

$('eventClose').addEventListener('click', () => eventDialog.close());
eventDialog.addEventListener('click', e => { if (e.target === eventDialog) eventDialog.close(); });

function dayPostCard(post) {
  const isMine = post.user_id === currentUserId;
  const person = personOf(post.user_id);
  const card = h('article', 'day-post');
  const media = h('div', 'sheet-media');
  media.appendChild(mediaEmbed(post));
  card.appendChild(media);
  if (post.caption) {
    const cap = h('p', 'sheet-caption');
    renderCaption(post.caption, cap);
    card.appendChild(cap);
  }
  const who = h('span', 'who');
  who.append(
    h('b', null, (isMine ? 'You' : nameOf(person)) + ' · ' + prettyDate(post.post_date)),
    h('span', null, postedAt(post, isMine))
  );
  card.appendChild(h('div', 'sheet-author'));
  card.lastChild.append(avatarEl(person, 'sm'), who);
  const actions = h('div', 'day-actions');
  const orig = originalLink(post);
  if (orig) {
    const a = h('a', 'btn small', orig.text);
    a.href = orig.href;
    a.target = '_blank';
    a.rel = 'noopener';
    actions.appendChild(a);
  }
  const more = h('button', 'btn small', 'Replies');
  more.type = 'button';
  more.addEventListener('click', () => openPost(post));
  actions.appendChild(more);
  card.appendChild(actions);
  return card;
}

function openDay(date) {
  dayOpenDate = date;
  const everyone = boardMode === 'everyone';
  const evOn = eventsActive();
  const evs = evOn ? eventsList.filter(ev => ev.start_date <= date && date <= ev.end_date) : [];
  const posts = boardData.filter(p => p.post_date === date).sort((a, b) => a.created_at.localeCompare(b.created_at));

  dayHeading.textContent = new Date(date + 'T12:00:00Z').toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
  dayPromptEl.replaceChildren();
  const dp = promptLine(date);
  if (dp && posts.length) dayPromptEl.appendChild(dp);
  dayPromptEl.hidden = !dayPromptEl.childElementCount;
  dayEvents.replaceChildren();
  evs.forEach(ev => dayEvents.appendChild(eventRow(ev)));
  dayEvents.hidden = !evs.length;
  dayAddEvent.hidden = !evOn;
  dayPostsEl.replaceChildren();
  posts.forEach(p => dayPostsEl.appendChild(dayPostCard(p)));
  dayEmpty.hidden = posts.length > 0 || evs.length > 0;
  dayEmpty.textContent = everyone ? 'Nobody posted on this day.' : 'Nothing here yet.';
  dayDialog.showModal();
}
dayAddEvent.addEventListener('click', () => openEventForm(null, dayOpenDate));
$('dayClose').addEventListener('click', () => dayDialog.close());
dayDialog.addEventListener('click', e => { if (e.target === dayDialog) dayDialog.close(); });

function zoomOpen(srcImg, open) {
  if (!document.startViewTransition || REDUCED_MOTION || !srcImg || !srcImg.isConnected) { open(); return; }
  srcImg.style.viewTransitionName = 'post-zoom';
  postDialog.classList.add('zooming');
  let target = null;
  const vt = document.startViewTransition(function() {
    srcImg.style.viewTransitionName = '';
    open();
    target = postDialog.querySelector('.post-image');
    if (target) target.style.viewTransitionName = 'post-zoom';
  });
  vt.finished.then(cleanup, cleanup);
  function cleanup() {
    srcImg.style.viewTransitionName = '';
    if (target) target.style.viewTransitionName = '';
    postDialog.classList.remove('zooming');
  }
}

async function loadSeen(ids) {
  const need = ids.filter(id => !seenPosts.has(id));
  if (!need.length) return;
  const { data, error } = await supabase.from('post_views').select('post_id')
    .eq('viewer_id', currentUserId).in('post_id', need);
  if (error) {
    console.warn('Seen tracking unavailable (run social.sql):', error);
    return;
  }
  viewsReady = true;
  data.forEach(r => seenPosts.add(r.post_id));
}

function markSeen() {
  document.querySelectorAll('[data-pid]').forEach(function(el) {
    const post = dailyPosts.find(p => p.id === el.dataset.pid);
    const unseen = !!post && post.user_id !== currentUserId && viewsReady && !seenPosts.has(post.id);
    el.classList.toggle('unseen', unseen);
  });
  renderNudges();
}

async function recordView(post) {
  if (viewSent.has(post.id)) return;
  viewSent.add(post.id);
  seenPosts.add(post.id);
  markSeen();
  const { error } = await supabase.from('post_views')
    .upsert({ post_id: post.id, viewer_id: currentUserId }, { onConflict: 'post_id,viewer_id', ignoreDuplicates: true });
  if (error) {
    console.warn('Could not record that you saw this (run social.sql):', error);
    viewSent.delete(post.id);
  }
}

async function loadNudges() {
  if (!currentUserId) return;
  nudgeTs = Date.now();
  const uid = currentUserId;
  const since = new Date(Date.now() - FEED_HOURS * 3600 * 1000).toISOString();
  const { data, error } = await supabase.from('posts').select(POST_COLS)
    .gte('created_at', since)
    .order('created_at', { ascending: false })
    .limit(40);
  if (uid !== currentUserId || error) return;
  nudgePosts = data.filter(p => p.user_id !== uid);
  await loadSeen(nudgePosts.map(p => p.id));
  if (uid !== currentUserId) return;
  const fresh = nudgeKnown ? nudgePosts.filter(p => !nudgeKnown.has(p.id) && !seenPosts.has(p.id)) : [];
  nudgeKnown = new Set(nudgePosts.map(p => p.id));
  renderNudges();
  if (fresh.length && viewsReady) {
    const who = nameOf(personOf(fresh[0].user_id));
    showToast(fresh.length > 1 ? who + ' and ' + (fresh.length - 1) + ' more just posted' : who + ' just posted', 'bell');
  }
}

function renderNudges() {
  const unseen = viewsReady ? nudgePosts.filter(p => !seenPosts.has(p.id) && peopleById.has(p.user_id)) : [];
  const activity = notifications.filter(n => !n.read_at && n.type === 'reply' && (n.item_id || notifPosts.has(n.post_id)));
  if (!unseen.length && !activity.length) {
    nudgeCard.hidden = true;
    nudgeCard.replaceChildren();
    return;
  }
  nudgeCard.hidden = false;
  nudgeCard.replaceChildren();
  nudgeCard.appendChild(h('h2', 'nudge-title', 'New for you'));
  const list = h('div', 'nudge-list');

  activity.slice(0, 3).forEach(function(n) {
    const actor = personOf(n.actor_id);
    const row = h('button', 'nudge-row');
    row.type = 'button';
    const text = h('span', 'nudge-text');
    text.append(h('b', null, nameOf(actor)), document.createTextNode(' replied to your ' + (n.item_id ? 'collab item' : 'moment')));
    row.append(avatarEl(actor, 'xs'), text, h('span', 'nudge-time', ago(n.created_at)));
    row.addEventListener('click', () => openNotification(n));
    list.appendChild(row);
  });

  if (unseen.length && !mineToday && LOCK_UNTIL_YOU_POST) {
    const names = unseen.map(p => nameOf(personOf(p.user_id)));
    const uniq = Array.from(new Set(names));
    const row = h('div', 'nudge-row static');
    const stack = h('span', 'nudge-stack');
    Array.from(new Set(unseen.map(p => p.user_id))).slice(0, 3).forEach(id => stack.appendChild(avatarEl(personOf(id), 'xs')));
    const text = h('span', 'nudge-text');
    text.append(h('b', null, uniq.length === 1 ? uniq[0] : uniq.length === 2 ? uniq[0] + ' and ' + uniq[1] : uniq[0] + ' and ' + (uniq.length - 1) + ' others'),
      document.createTextNode(' posted today. Post yours to see ' + (unseen.length === 1 ? 'it.' : 'them.')));
    row.append(stack, text);
    list.appendChild(row);
  } else {
    unseen.slice(0, 4).forEach(function(p) {
      const person = personOf(p.user_id);
      const row = h('button', 'nudge-row unseen');
      row.type = 'button';
      const text = h('span', 'nudge-text');
      text.append(h('b', null, nameOf(person)), document.createTextNode(' posted a moment'));
      row.append(avatarEl(person, 'xs'), text, h('span', 'nudge-time', ago(p.created_at)), h('span', 'nudge-dot'));
      row.addEventListener('click', () => openPost(p));
      list.appendChild(row);
    });
    if (unseen.length > 4) list.appendChild(h('p', 'nudge-more', '+' + (unseen.length - 4) + ' more on today’s board below'));
  }
  nudgeCard.appendChild(list);
}

function buildSocial(target, canModerate, isItem) {
  dialogSocial.replaceChildren();
  social = null;
  dialogSocial.hidden = false;
  const seen = h('p', 'seen-row');
  seen.hidden = isItem || !canModerate;
  const list = h('div', 'reply-list');
  const form = h('form', 'reply-form');
  const input = document.createElement('input');
  input.type = 'text';
  input.maxLength = REPLY_MAX;
  input.placeholder = 'Write a short reply';
  input.autocomplete = 'off';
  input.setAttribute('aria-label', 'Reply');
  const send = h('button', 'btn small primary', 'Send');
  send.type = 'submit';
  form.append(input, send);
  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    const body = input.value.trim();
    if (!body || !social || social.post.id !== target.id) return;
    send.disabled = true;
    const row = { user_id: currentUserId, body: body };
    row[isItem ? 'item_id' : 'post_id'] = target.id;
    const { error } = await supabase.from('post_replies').insert(row);
    send.disabled = false;
    if (error) {
      console.error(error);
      showToast('Could not send your reply: ' + explain(error));
      return;
    }
    input.value = '';
    await reloadReplies(target.id);
  });
  dialogSocial.append(seen, list, form);
  social = { post: target, isItem: isItem, isMine: canModerate, replies: [], views: [], els: { seen: seen, list: list } };
  paintReplies();
  loadSocial(target, canModerate, isItem);
}

function replyCol() { return social && social.isItem ? 'item_id' : 'post_id'; }

async function loadSocial(target, canModerate, isItem) {
  const col = isItem ? 'item_id' : 'post_id';
  const calls = [
    supabase.from('post_replies').select('id, user_id, body, created_at').eq(col, target.id)
      .order('created_at', { ascending: true }).limit(100)
  ];
  if (!isItem && canModerate) {
    calls.push(supabase.from('post_views').select('viewer_id, seen_at').eq('post_id', target.id)
      .order('seen_at', { ascending: true }));
  }
  const res = await Promise.all(calls);
  if (!social || social.post.id !== target.id) return;
  if (res[0].error) {
    console.warn('Replies unavailable (run social.sql):', res[0].error);
    dialogSocial.hidden = true;
    social = null;
    return;
  }
  social.replies = res[0].data;
  social.views = res[1] && !res[1].error ? res[1].data : [];
  paintReplies();
  paintSeen();
}

async function reloadReplies(id) {
  const col = replyCol();
  const { data, error } = await supabase.from('post_replies').select('id, user_id, body, created_at')
    .eq(col, id).order('created_at', { ascending: true }).limit(100);
  if (error || !social || social.post.id !== id) return;
  social.replies = data;
  paintReplies();
}

function paintReplies() {
  if (!social) return;
  const list = social.els.list;
  list.replaceChildren();
  social.replies.forEach(function(r) {
    const person = personOf(r.user_id);
    const mine = r.user_id === currentUserId;
    const row = h('div', 'reply');
    const body = h('div', 'reply-body');
    const head = h('span', 'reply-head');
    head.append(h('b', null, mine ? 'You' : nameOf(person)), h('span', 'reply-time', ago(r.created_at)));
    body.append(head, h('span', 'reply-text', r.body));
    row.append(avatarEl(person, 'xs'), body);
    if (mine || social.isMine) {
      const del = h('button', 'reply-del', '×');
      del.type = 'button';
      del.setAttribute('aria-label', 'Delete reply');
      del.addEventListener('click', async function() {
        if (!social) return;
        const targetId = social.post.id;
        social.replies = social.replies.filter(x => x.id !== r.id);
        paintReplies();
        const { error } = await supabase.from('post_replies').delete().eq('id', r.id);
        if (error) {
          console.error(error);
          showToast('Could not delete that reply.');
          reloadReplies(targetId);
        }
      });
      row.appendChild(del);
    }
    list.appendChild(row);
  });
}

function paintSeen() {
  if (!social || social.isItem || !social.isMine) return;
  const el = social.els.seen;
  el.replaceChildren();
  const viewers = social.views.filter(v => v.viewer_id !== currentUserId);
  if (!viewers.length) {
    el.textContent = 'Nobody has seen this yet.';
    return;
  }
  const stack = h('span', 'seen-stack');
  viewers.slice(0, 6).forEach(v => stack.appendChild(avatarEl(personOf(v.viewer_id), 'xs')));
  const names = viewers.map(v => nameOf(personOf(v.viewer_id)));
  const shown = names.slice(0, 3).join(', ') + (names.length > 3 ? ' and ' + (names.length - 3) + ' more' : '');
  el.append(stack, h('span', null, 'Seen by ' + shown));
}

async function openItemById(boardId, itemId) {
  if (!collabLoaded) await loadCollabs();
  const board = collabBoards.find(b => b.id === boardId);
  const item = board && (collabItems.get(boardId) || []).find(i => i.id === itemId);
  if (!board || !item) { showToast('That item is no longer available.'); return; }
  openCollabById(boardId);
  openItem(item, board);
}

function openPost(post, srcImg) {
  if (srcImg && !postDialog.open) {
    zoomOpen(srcImg, () => openPost(post));
    return;
  }
  dialogRemove.hidden = true;
  const person = personOf(post.user_id);
  const isMine = post.user_id === currentUserId;
  dialogEmbed.replaceChildren(mediaEmbed(post));
  dialogTitle.textContent = '';
  dialogTitle.hidden = true;
  dialogCaption.replaceChildren();
  if (post.caption) renderCaption(post.caption, dialogCaption);
  dialogCaption.hidden = !post.caption;

  const who = h('span', 'who');
  who.append(
    h('b', null, (isMine ? 'You' : nameOf(person)) + ' · ' + prettyDate(post.post_date)),
    h('span', null, postedAt(post, isMine))
  );
  dialogAuthor.replaceChildren(avatarEl(person, 'sm'), who);

  const orig = originalLink(post);
  dialogLink.hidden = !orig;
  if (orig) {
    dialogLink.href = orig.href;
    dialogLink.textContent = orig.text;
  }
  dialogPromptEl.replaceChildren();
  const pl = promptLine(post.post_date);
  if (pl) dialogPromptEl.appendChild(pl);
  dialogPromptEl.hidden = !pl;
  buildSocial(post, isMine, false);
  if (!isMine) recordView(post);
  postDialog.showModal();
}
dialogClose.addEventListener('click', () => postDialog.close());
postDialog.addEventListener('click', function(event) {
  if (event.target === postDialog) postDialog.close();
});
postDialog.addEventListener('close', function() {
  dialogEmbed.replaceChildren();
  social = null;
});

function fillTzSelect() {
  if (profileTz.options.length) return;
  let list = [];
  try { list = Intl.supportedValuesOf('timeZone').slice(); } catch (e) { list = []; }
  if (list.indexOf('UTC') === -1) list.unshift('UTC');
  if (list.indexOf(deviceTz()) === -1) list.push(deviceTz());
  list.forEach(function(tz) {
    const opt = document.createElement('option');
    opt.value = tz;
    opt.textContent = tz.replace(/_/g, ' ');
    profileTz.appendChild(opt);
  });
}

function updateTzUi() {
  const auto = tzAuto.checked;
  profileTz.disabled = auto;
  if (auto) profileTz.value = deviceTz();
  const tz = profileTz.value;
  tzHint.textContent = (auto ? 'Using this device\u2019s time zone. ' : '') +
    'It\u2019s ' + formatTime(new Date(), tz) + ' there now (' + offsetLabel(tz) +
    '). Your day starts and ends at midnight in this time zone.';
}
profileTz.addEventListener('change', updateTzUi);
tzAuto.addEventListener('change', updateTzUi);

function tzIsManual() {
  try { return localStorage.getItem('blinks.tzManual') === '1'; } catch (e) { return false; }
}
function setTzManual(on) {
  try {
    if (on) localStorage.setItem('blinks.tzManual', '1');
    else localStorage.removeItem('blinks.tzManual');
  } catch (e) { }
}

let tzSyncTried = '';
async function syncTz() {
  const me = peopleById.get(currentUserId);
  if (!me) return false;
  if (me.tz && tzIsManual()) return false;
  const dev = deviceTz();
  if (me.tz === dev || tzSyncTried === dev) return false;
  tzSyncTried = dev;
  const up = await supabase.from('profiles').update({ tz: dev }).eq('id', currentUserId).select('tz');
  if (up.error || !up.data || !up.data[0]) return false;
  me.tz = up.data[0].tz;
  return true;
}

document.addEventListener('visibilitychange', async function() {
  if (document.visibilityState !== 'visible' || !currentUserId || appSection.hidden) return;
  if (await syncTz()) refresh();
});

function drawAvatarPreview() {
  avatarPreview.replaceChildren();
  const me = personOf(currentUserId);
  if (avatarBlob) {
    const box = h('span', 'avatar avatar-xl');
    const img = document.createElement('img');
    img.alt = '';
    img.src = avatarPreviewUrl;
    box.appendChild(img);
    avatarPreview.appendChild(box);
  } else if (avatarCleared) {
    avatarPreview.appendChild(avatarEl({ display_name: profileName.value || nameOf(me), username: me.username }, 'xl'));
  } else {
    avatarPreview.appendChild(avatarEl(me, 'xl'));
  }
  avatarRemove.hidden = !(avatarBlob || (!avatarCleared && me.avatar_path));
}

function fillBirthdaySelects() {
  if (birthMonth.options.length) return;
  birthMonth.appendChild(new Option('Month', ''));
  for (let m = 1; m <= 12; m++) {
    birthMonth.appendChild(new Option(
      new Date(Date.UTC(2001, m - 1, 1)).toLocaleDateString(undefined, { month: 'long', timeZone: 'UTC' }), String(m)));
  }
  birthDay.appendChild(new Option('Day', ''));
  for (let d = 1; d <= 31; d++) birthDay.appendChild(new Option(String(d), String(d)));
}

function openProfile() {
  const me = personOf(currentUserId);
  fillTzSelect();
  fillBirthdaySelects();
  birthMonth.value = me.birth_month ? String(me.birth_month) : '';
  birthDay.value = me.birth_day ? String(me.birth_day) : '';
  if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
  avatarPreviewUrl = null;
  avatarBlob = null;
  avatarCleared = false;
  avatarFile.value = '';
  try { themeSelect.value = localStorage.getItem('chronogram.theme') || 'auto'; } catch (e) { themeSelect.value = 'auto'; }
  profileName.value = me.display_name || me.username || '';
  profileHandle.value = me.username || '';
  locChoice = locOf(me) ? { name: me.location_name, lat: me.location_lat, lon: me.location_lon } : null;
  locDirty = false;
  locQuery.value = '';
  locResults.hidden = true;
  locResults.replaceChildren();
  renderLocCurrent();
  profileBio.value = me.bio || '';
  tzAuto.checked = !tzIsManual();
  profileTz.value = myTz();
  updateTzUi();
  profileMessage.textContent = '';
  drawAvatarPreview();
  profileDialog.showModal();
}

function openRecovery() {
  $('recNew').value = '';
  $('recNew2').value = '';
  $('recMsg').textContent = '';
  if (!recoveryDialog.open) recoveryDialog.showModal();
}

$('recoveryForm').addEventListener('submit', async function(event) {
  event.preventDefault();
  const a = $('recNew').value;
  const b = $('recNew2').value;
  const msg = $('recMsg');
  msg.className = 'error';
  if (a.length < 6) { msg.textContent = 'Use at least 6 characters.'; return; }
  if (a !== b) { msg.textContent = 'The two passwords don’t match.'; return; }
  $('recSave').disabled = true;
  const { error } = await supabase.auth.updateUser({ password: a });
  $('recSave').disabled = false;
  if (error) { msg.textContent = error.message; return; }
  recoveryDialog.close();
  showToast('Password updated. You’re all set.');
});

function openAccount() {
  profileDialog.close();
  supabase.auth.getSession().then(function(res) {
    const u = res.data && res.data.session && res.data.session.user;
    const cur = u && u.email ? u.email : '';
    const pending = u && u.new_email ? u.new_email : '';
    $('acctEmail').textContent = 'Signed in as ' + (cur || 'your account') + (pending ? '. Waiting for you to confirm ' + pending + '.' : '.');
  });
  $('showOnline').checked = sharingOnline();
  $('rewindToggle').checked = rewindEnabled();
  ['newEmail', 'pwNew', 'pwNew2', 'deleteConfirm'].forEach(id => { $(id).value = ''; });
  ['emailMsg', 'pwMsg', 'deleteMsg'].forEach(id => { $(id).textContent = ''; });
  accountDialog.showModal();
}

$('accountLink').addEventListener('click', openAccount);
$('profileAccountLink').addEventListener('click', openAccount);
$('accountClose').addEventListener('click', () => accountDialog.close());
accountDialog.addEventListener('click', e => { if (e.target === accountDialog) accountDialog.close(); });

$('worldZoomOut').addEventListener('click', () => { if (globe) globe.resetZoom(); });

$('rewindToggle').addEventListener('change', function() {
  try { localStorage.setItem('chronogram.rewind', $('rewindToggle').checked ? 'on' : 'off'); } catch (e) { }
  rewindDay = '';
  if ($('rewindToggle').checked) loadRewind();
  else rewindCard.hidden = true;
});

$('rewindClose').addEventListener('click', () => rewindDialog.close());
$('rewindPost').addEventListener('click', jumpToComposer);
rewindDialog.addEventListener('click', e => { if (e.target === rewindDialog) rewindDialog.close(); });

$('showOnline').addEventListener('change', function() {
  try { localStorage.setItem('chronogram.showOnline', $('showOnline').checked ? 'on' : 'off'); } catch (e) { }
  syncPresence();
});

$('emailForm').addEventListener('submit', async function(event) {
  event.preventDefault();
  const msg = $('emailMsg');
  const next = $('newEmail').value.trim();
  msg.className = 'hint';
  if (!next) return;
  $('emailSave').disabled = true;
  const { error } = await supabase.auth.updateUser({ email: next }, { emailRedirectTo: location.origin + location.pathname });
  $('emailSave').disabled = false;
  if (error) { msg.className = 'hint bad'; msg.textContent = error.message; return; }
  msg.className = 'hint good';
  msg.textContent = 'Check your inbox. Click the link we sent to confirm the change (you may need to confirm from your old address too).';
  $('newEmail').value = '';
});

$('deleteForm').addEventListener('submit', async function(event) {
  event.preventDefault();
  const msg = $('deleteMsg');
  msg.className = 'error';
  const typed = $('deleteConfirm').value.trim().replace(/^@/, '').toLowerCase();
  if (!typed || typed !== String(currentUsername || '').toLowerCase()) {
    msg.textContent = 'Type your username exactly to confirm.';
    return;
  }
  $('deleteSave').disabled = true;
  msg.className = 'hint';
  msg.textContent = 'Deleting…';
  const { data, error } = await supabase.functions.invoke('delete-account', { body: { confirm: typed } });
  $('deleteSave').disabled = false;
  if (error || !data || !data.ok) {
    console.error(error || data);
    msg.className = 'error';
    msg.textContent = (data && data.error) || 'Could not delete your account. Try again or email ' + CONTACT_EMAIL + '.';
    return;
  }
  accountDialog.close();
  try { await supabase.auth.signOut({ scope: 'local' }); } catch (e) { }
  try { ['chronogram.showOnline', 'chronogram.rewind', 'chronogram.theme'].forEach(k => localStorage.removeItem(k)); } catch (e) { }
  showToast('Your account has been deleted.');
});

$('pwForm').addEventListener('submit', async function(event) {
  event.preventDefault();
  const msg = $('pwMsg');
  const a = $('pwNew').value;
  msg.className = 'hint bad';
  if (a.length < 6) { msg.textContent = 'Use at least 6 characters.'; return; }
  if (a !== $('pwNew2').value) { msg.textContent = 'The two passwords don’t match.'; return; }
  $('pwSave').disabled = true;
  const { error } = await supabase.auth.updateUser({ password: a });
  $('pwSave').disabled = false;
  if (error) { msg.textContent = error.message; return; }
  msg.className = 'hint good';
  msg.textContent = 'Password changed.';
  $('pwNew').value = '';
  $('pwNew2').value = '';
});

avatarFile.addEventListener('change', async function() {
  profileMessage.textContent = '';
  const file = await resolvePicked(avatarFile, profileMessage);
  if (!file) return;
  if (!IMAGE_TYPES[file.type]) {
    avatarFile.value = '';
    profileMessage.textContent = 'Please choose ' + PICTURE_TYPES_TEXT + '.';
    return;
  }
  try {
    const blob = await makeAvatar(file);
    if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
    avatarBlob = blob;
    avatarCleared = false;
    avatarPreviewUrl = URL.createObjectURL(blob);
    drawAvatarPreview();
  } catch (e) {
    console.error(e);
    avatarFile.value = '';
    profileMessage.textContent = 'Your browser couldn’t read that picture. Try a JPG or PNG.';
  }
});

avatarRemove.addEventListener('click', function() {
  avatarBlob = null;
  avatarCleared = true;
  avatarFile.value = '';
  drawAvatarPreview();
});

profileName.addEventListener('input', function() {
  if (!avatarBlob && (avatarCleared || !personOf(currentUserId).avatar_path)) drawAvatarPreview();
});


const profileHandle = $('profileHandle');
const profileHandleHint = $('profileHandleHint');
const locQuery = $('locQuery');
const locGps = $('locGps');
const locResults = $('locResults');
const locClear = $('locClear');
const locCurrent = $('locCurrent');
let locChoice = null;
let locDirty = false;

function round1(n) { return Math.round(n * 10) / 10; }

function renderLocCurrent() {
  locCurrent.textContent = locChoice ? 'Your pin is in ' + locChoice.name + '.' : 'No city set, so your pin uses your time zone (' + cityOf(myTz()) + ').';
  locClear.hidden = !locChoice;
}

function chooseLocation(choice) {
  locChoice = choice;
  locDirty = true;
  locResults.hidden = true;
  locResults.replaceChildren();
  locQuery.value = '';
  profileMessage.textContent = '';
  renderLocCurrent();
}

locClear.addEventListener('click', function() { chooseLocation(null); });

let locTimer = 0;
let locSeq = 0;
locQuery.addEventListener('input', function() {
  clearTimeout(locTimer);
  const q = locQuery.value.trim();
  if (q.length < 2) { locResults.hidden = true; locResults.replaceChildren(); return; }
  const seq = ++locSeq;
  locTimer = setTimeout(async function() {
    try {
      const res = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=en&format=json&name=' + encodeURIComponent(q));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      if (seq !== locSeq) return;
      locResults.replaceChildren();
      const found = (json.results || []).filter(r => typeof r.latitude === 'number' && typeof r.longitude === 'number');
      if (!found.length) locResults.appendChild(h('p', 'hint', 'No matching places.'));
      found.forEach(function(r) {
        const label = [r.name, r.admin1, r.country].filter((x, i, a) => x && a.indexOf(x) === i).join(', ');
        const opt = h('button', 'loc-opt', label);
        opt.type = 'button';
        opt.setAttribute('role', 'option');
        opt.addEventListener('click', () => chooseLocation({ name: label.slice(0, 80), lat: round1(r.latitude), lon: round1(r.longitude) }));
        locResults.appendChild(opt);
      });
      locResults.hidden = false;
    } catch (e) {
      console.warn(e);
      if (seq !== locSeq) return;
      locResults.replaceChildren(h('p', 'hint', 'City search is unavailable right now.'));
      locResults.hidden = false;
    }
  }, 300);
});

locGps.addEventListener('click', function() {
  if (!navigator.geolocation) { profileMessage.textContent = 'This browser can’t share a location.'; return; }
  profileMessage.textContent = '';
  locGps.disabled = true;
  locGps.textContent = 'Locating…';
  const done = function() { locGps.disabled = false; locGps.textContent = 'Use my location'; };
  navigator.geolocation.getCurrentPosition(async function(pos) {
    const lat = round1(pos.coords.latitude);
    const lon = round1(pos.coords.longitude);
    try {
      const res = await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en&latitude=' + lat + '&longitude=' + lon);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json();
      const city = j.city || j.locality || j.principalSubdivision;
      if (!city) throw new Error('no city');
      const label = [city, j.principalSubdivision && j.principalSubdivision !== city ? j.principalSubdivision : null, j.countryName]
        .filter(Boolean).join(', ');
      chooseLocation({ name: label.slice(0, 80), lat: lat, lon: lon });
    } catch (e) {
      console.warn(e);
      profileMessage.textContent = 'Found you, but couldn’t look up the city name. Try searching for your city instead.';
    }
    done();
  }, function(err) {
    done();
    profileMessage.textContent = err && err.code === 1
      ? 'Location permission was blocked. You can search for your city instead.'
      : 'Couldn’t get your location. You can search for your city instead.';
  }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
});

function closeProfile() { profileDialog.close(); }
profileClose.addEventListener('click', closeProfile);
profileCancel.addEventListener('click', closeProfile);
profileDialog.addEventListener('click', function(event) {
  if (event.target === profileDialog) closeProfile();
});

profileForm.addEventListener('submit', async function(event) {
  event.preventDefault();
  profileMessage.textContent = '';

  const name = profileName.value.trim();
  const bio = profileBio.value.trim() || null;
  if (!name) {
    profileMessage.textContent = 'Please enter a display name.';
    return;
  }
  const bm = birthMonth.value ? Number(birthMonth.value) : null;
  const bd = birthDay.value ? Number(birthDay.value) : null;
  if ((bm === null) !== (bd === null)) {
    profileMessage.textContent = 'Please pick both a month and a day for your birthday, or clear both.';
    return;
  }
  if (bm !== null && bd > [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][bm - 1]) {
    profileMessage.textContent = 'That birthday date doesn’t exist. Check the day.';
    return;
  }

  const me = personOf(currentUserId);
  const chosenTz = tzAuto.checked ? deviceTz() : profileTz.value;
  let newPath = me.avatar_path || null;
  let uploadedPath = null;

  profileSave.disabled = true;
  profileSave.textContent = 'Saving...';

  if (avatarBlob) {
    const path = currentUserId + '/avatar-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, avatarBlob, { contentType: 'image/jpeg', cacheControl: '31536000' });
    if (uploadError) {
      console.error(uploadError);
      profileSave.disabled = false;
      profileSave.textContent = 'Save';
      profileMessage.textContent = 'The photo could not be uploaded: ' + explain(uploadError);
      return;
    }
    uploadedPath = path;
    newPath = path;
  } else if (avatarCleared) {
    newPath = null;
  }

  const changes = { display_name: name, bio: bio, avatar_path: newPath, tz: chosenTz };
  const details = {
    id: currentUserId,
    birth_month: bm,
    birth_day: bd,
    location_name: locChoice ? locChoice.name : null,
    location_lat: locChoice ? locChoice.lat : null,
    location_lon: locChoice ? locChoice.lon : null
  };
  const { data, error } = await supabase.from('profiles')
    .update(changes)
    .eq('id', currentUserId)
    .select('id');
  const detailRes = error || !data || data.length === 0 ? null : await supabase.from('profile_details').upsert([details]);

  profileSave.disabled = false;
  profileSave.textContent = 'Save';

  if (error || !data || data.length === 0 || (detailRes && detailRes.error)) {
    console.error(error || (detailRes && detailRes.error));
    if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
    const failure = error || (detailRes && detailRes.error);
    profileMessage.textContent = failure
      ? 'Could not save: ' + explain(failure)
      : 'Could not save. Have you run the latest setup.sql in Supabase?';
    return;
  }

  if (me.avatar_path && me.avatar_path !== newPath) {
    await supabase.storage.from(BUCKET).remove([me.avatar_path]);
  }

  setTzManual(!tzAuto.checked);
  tzSyncTried = '';
  currentDisplay = name;
  profileDialog.close();
  await refresh();
});
profileDialog.addEventListener('close', function() {
  if (avatarPreviewUrl) URL.revokeObjectURL(avatarPreviewUrl);
  avatarPreviewUrl = null;
  avatarBlob = null;
});

const friendsDialog = $('friendsDialog');
const friendsClose = $('friendsClose');
const friendQuery = $('friendQuery');
const friendResults = $('friendResults');
const friendsMessage = $('friendsMessage');
const friendRequests = $('friendRequests');
const friendList = $('friendList');
const friendLink = $('friendLink');
const friendLinkCopy = $('friendLinkCopy');
const fwAdd = $('fwAdd');
const fwBadge = $('fwBadge');
const friendsCta = $('friendsCta');
const friendsCtaBtn = $('friendsCtaBtn');

function incomingRequests() {
  return friendRows.filter(f => f.status === 'pending' && f.addressee_id === currentUserId);
}
function outgoingRequests() {
  return friendRows.filter(f => f.status === 'pending' && f.requester_id === currentUserId);
}
function friendOther(f) {
  return f.requester_id === currentUserId ? f.addressee_id : f.requester_id;
}

function renderFriendsCta() {
  const n = incomingRequests().length;
  fwBadge.textContent = String(n);
  fwBadge.hidden = n === 0;
  friendsCta.hidden = !friendsReady || people.length > 1;
  if (friendsDialog.open) renderFriendDialog();
}

function personRow(person, extra) {
  const row = h('div', 'friend-row');
  const who = h('span', 'friend-who');
  who.append(h('span', 'friend-name', nameOf(person)), h('span', 'friend-handle', handleOf(person)));
  row.append(avatarEl(person, 'sm'), who);
  if (extra) row.appendChild(extra);
  return row;
}

function friendBtn(label, cls, onClick) {
  const b = h('button', 'btn small' + (cls ? ' ' + cls : ''), label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

async function friendAction(promise, doneText) {
  friendsMessage.textContent = '';
  const res = await promise;
  if (res.error) {
    console.error(res.error);
    friendsMessage.textContent = 'Something went wrong: ' + explain(res.error);
    return null;
  }
  if (doneText) showToast(doneText);
  await refresh();
  if (friendQuery.value.trim().length >= 2) runFriendSearch();
  return res.data;
}

function renderFriendDialog() {
  friendRequests.replaceChildren();
  friendList.replaceChildren();

  const incoming = incomingRequests();
  const outgoing = outgoingRequests();
  if (incoming.length) {
    friendRequests.appendChild(h('h3', 'friend-sub', 'Requests for you'));
    incoming.forEach(function(f) {
      const p = personOf(f.requester_id);
      const actions = h('span', 'friend-actions');
      actions.append(
        friendBtn('Accept', 'primary', () => friendAction(supabase.rpc('respond_friend_request', { request: f.id, accept: true }), 'You and ' + nameOf(p) + ' are now friends')),
        friendBtn('Decline', '', () => friendAction(supabase.rpc('respond_friend_request', { request: f.id, accept: false })))
      );
      friendRequests.appendChild(personRow(p, actions));
    });
  }
  if (outgoing.length) {
    friendRequests.appendChild(h('h3', 'friend-sub', 'Waiting for a reply'));
    outgoing.forEach(function(f) {
      const p = personOf(f.addressee_id);
      friendRequests.appendChild(personRow(p, friendBtn('Cancel', '', () => friendAction(supabase.rpc('remove_friend', { other: p.id })))));
    });
  }

  const mine = people.filter(p => p.id !== currentUserId).sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
  friendList.appendChild(h('h3', 'friend-sub', mine.length ? 'Your friends · ' + mine.length : 'Your friends'));
  if (!mine.length) friendList.appendChild(h('p', 'hint', 'No friends yet. Search for a username above.'));
  mine.forEach(function(p) {
    const rm = h('button', 'btn small', 'Remove');
    rm.type = 'button';
    confirmTap(rm, 'Sure?', () => friendAction(supabase.rpc('remove_friend', { other: p.id }), 'Removed ' + nameOf(p)));
    friendList.appendChild(personRow(p, rm));
  });
}

let friendSearchSeq = 0;
async function runFriendSearch() {
  const q = friendQuery.value.trim().replace(/^@/, '').toLowerCase();
  friendResults.replaceChildren();
  if (q.length < 2) return;
  const seq = ++friendSearchSeq;
  const { data, error } = await supabase.rpc('search_profiles', { q: q });
  if (seq !== friendSearchSeq) return;
  if (error) {
    console.error(error);
    friendsMessage.textContent = 'Search failed: ' + explain(error);
    return;
  }
  friendsMessage.textContent = '';
  friendResults.replaceChildren();
  if (!data.length) {
    friendResults.appendChild(h('p', 'hint', 'No one with a username starting “' + q + '”.'));
    return;
  }
  data.forEach(function(r) {
    let action;
    if (r.relation === 'friend') action = h('span', 'friend-state', 'Friends');
    else if (r.relation === 'sent') action = h('span', 'friend-state', 'Requested');
    else if (r.relation === 'incoming') action = friendBtn('Accept', 'primary', () => friendAction(supabase.rpc('send_friend_request', { handle: r.username }), 'You and ' + nameOf(r) + ' are now friends'));
    else action = friendBtn('Add', 'primary', () => friendAction(supabase.rpc('send_friend_request', { handle: r.username }), 'Request sent to ' + nameOf(r)));
    friendResults.appendChild(personRow(r, action));
  });
}

let friendSearchTimer = 0;
friendQuery.addEventListener('input', function() {
  clearTimeout(friendSearchTimer);
  friendSearchTimer = setTimeout(runFriendSearch, 250);
});

function openFriends(prefill) {
  if (!currentUserId) return;
  friendsMessage.textContent = '';
  friendResults.replaceChildren();
  friendQuery.value = prefill ? String(prefill).replace(/^@/, '') : '';
  const me = personOf(currentUserId);
  friendLink.value = location.origin + location.pathname + '#/add/' + me.username;
  renderFriendDialog();
  if (!friendsDialog.open) friendsDialog.showModal();
  if (prefill) runFriendSearch();
}

friendsClose.addEventListener('click', () => friendsDialog.close());
friendsDialog.addEventListener('click', function(e) { if (e.target === friendsDialog) friendsDialog.close(); });
fwAdd.addEventListener('click', function() { setWidgetOpen(false); openFriends(); });
friendsCtaBtn.addEventListener('click', () => openFriends());
friendLink.addEventListener('focus', () => friendLink.select());
friendLinkCopy.addEventListener('click', async function() {
  try {
    await navigator.clipboard.writeText(friendLink.value);
    showToast('Link copied');
  } catch (e) {
    friendLink.select();
    showToast('Press copy on the selected link');
  }
});

(function motion() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const REVEAL = '.card, .daily-tile, .cal-month, .collab-card, .cm-item, .about-points section, .occ-row';
  const io = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('rv-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  let batch = 0, batchTimer = 0;
  function prepare(el) {
    if (el.dataset.rv) return;
    el.dataset.rv = '1';
    el.classList.add('rv');
    el.style.setProperty('--rv-delay', Math.min(batch++, 10) * 45 + 'ms');
    clearTimeout(batchTimer);
    batchTimer = setTimeout(() => { batch = 0; }, 120);
    io.observe(el);
    setTimeout(() => el.classList.add('rv-in'), 2500);
  }
  function scan(root) {
    if (root.nodeType !== 1) return;
    if (root.matches && root.matches(REVEAL)) prepare(root);
    root.querySelectorAll && root.querySelectorAll(REVEAL).forEach(prepare);
  }
  new MutationObserver(function(list) {
    list.forEach(m => m.addedNodes.forEach(scan));
  }).observe(document.body, { childList: true, subtree: true });
  scan(document.body);

  if (window.matchMedia('(hover: hover)').matches) {
    let current = null;
    document.addEventListener('pointermove', function(e) {
      const el = e.target.closest && e.target.closest('.daily-tile, .cm-item');
      if (current && current !== el) { current.style.removeProperty('--rx'); current.style.removeProperty('--ry'); current = null; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', ((x - 0.5) * 7).toFixed(2) + 'deg');
      el.style.setProperty('--rx', ((0.5 - y) * 7).toFixed(2) + 'deg');
      el.style.setProperty('--gx', (x * 100).toFixed(0) + '%');
      el.style.setProperty('--gy', (y * 100).toFixed(0) + '%');
      current = el;
    }, { passive: true });
    document.addEventListener('pointerleave', function() {
      if (current) { current.style.removeProperty('--rx'); current.style.removeProperty('--ry'); current = null; }
    });
  }
})();

legalFromHash();

(function sheetDrag() {
  let sheet = null;
  let dlg = null;
  let y0 = 0;
  let dy = 0;
  let dragging = false;
  let t0 = 0;
  const SKIP = 'input, textarea, select, button, iframe, video, canvas, [contenteditable]';

  document.addEventListener('touchstart', function(e) {
    sheet = null;
    if (window.innerWidth > 640 || e.touches.length !== 1) return;
    const sh = e.target.closest && e.target.closest('dialog .sheet');
    if (!sh || sh.scrollTop > 0) return;
    const grab = e.touches[0].clientY - sh.getBoundingClientRect().top < 26;
    if (e.target.closest(SKIP) && !grab) return;
    sheet = sh;
    dlg = sh.closest('dialog');
    y0 = e.touches[0].clientY;
    t0 = performance.now();
    dy = 0;
    dragging = false;
  }, { passive: true });

  document.addEventListener('touchmove', function(e) {
    if (!sheet) return;
    dy = e.touches[0].clientY - y0;
    if (!dragging) {
      if (dy < 10 || sheet.scrollTop > 0) return;
      dragging = true;
      sheet.style.transition = 'none';
      sheet.style.animation = 'none';
    }
    e.preventDefault();
    sheet.style.transform = 'translateY(' + Math.max(0, dy * 0.92) + 'px)';
  }, { passive: false });

  function end() {
    if (!sheet || !dragging) { sheet = null; return; }
    const sh = sheet;
    const d = dlg;
    const fast = dy / Math.max(1, performance.now() - t0) > 0.6;
    sheet = null;
    dragging = false;
    if (dy > 110 || (fast && dy > 70)) {
      sh.style.transition = REDUCED_MOTION ? 'none' : 'transform 0.22s ease-in';
      sh.style.transform = 'translateY(' + (window.innerHeight) + 'px)';
      setTimeout(function() {
        d.close();
        sh.style.transition = '';
        sh.style.transform = '';
        sh.style.animation = '';
      }, REDUCED_MOTION ? 0 : 200);
    } else {
      sh.style.transition = REDUCED_MOTION ? 'none' : 'transform 0.3s cubic-bezier(0.2, 0.9, 0.3, 1.2)';
      sh.style.transform = '';
      setTimeout(function() { sh.style.transition = ''; sh.style.animation = ''; }, 320);
    }
  }
  document.addEventListener('touchend', end);
  document.addEventListener('touchcancel', end);
})();
