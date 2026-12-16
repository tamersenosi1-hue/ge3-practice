/* English with Dr. Tamer – GE3 progress sheet
   Paste this whole file into a Google Sheet: Extensions > Apps Script. Run setup() once, then
   Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone) and copy the Web app URL.
   - Every time a student practises, one row appears in the "Progress" tab.
   - The "Students" tab lists the students you create passes for, with how much they used the site.
   - A row is deleted automatically 7 days after the student's access period ends (checked every day).
   - The website settings (open period, cancelled codes, extended periods) are saved here from the Teacher page. */

var SHEET_ID = '';                              // leave empty when the script was opened from the sheet (Extensions > Apps Script)
var KEY = 0x5A3C96E1B7;                        // same secret as the website's pass codes
var AL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
var DAY = 86400000, OFF = 4 * 3600000, BASE = Date.UTC(2026, 0, 1);
var KEEP_DAYS = 7;                              // rows are deleted this many days after access ends
var TZ = 'Asia/Muscat';
var MAX_ROWS = 30000;
var PROG = ['Time', 'Student', 'Seat', 'Type', 'Activity / exam', 'Score', 'Percent', 'Minutes', 'Writing', 'Mode', 'Access ends', 'Auto-delete on', 'purgeMs'];
var STUD = ['Seat', 'Student', 'Group', 'Access from', 'Access until', 'Practices done', 'Last active', 'Average %', 'Status', 'purgeMs'];

/* ---------- pass code check (same maths as the website; plain numbers, no BigInt) ---------- */
var H20 = 1048576;
function xor_(a, b) { return ((Math.floor(a / H20) ^ Math.floor(b / H20)) >>> 0) * H20 + (((a % H20) ^ (b % H20)) >>> 0); }
function shr_(a, n) { return Math.floor(a / Math.pow(2, n)); }
function chk_(v) { return (xor_(xor_(v, shr_(v, 7)), shr_(v, 17)) * 40503) % 127; }
function startMs_(day) { return BASE + day * DAY - OFF; }
function parse_(txt) {
  var s = String(txt || '').toUpperCase().replace(/[^A-Z0-9]/g, ''), x = 0, i, k;
  if (s.length !== 8) { return null; }
  for (i = 0; i < 8; i++) { k = AL.indexOf(s[i]); if (k < 0) { return null; } x = x * 32 + k; }
  x = xor_(x, KEY); var c = x % 128, v = Math.floor(x / 128);
  if (c !== chk_(v) || v % 4 !== 1) { return null; }
  v = Math.floor(v / 4); var seat = v % 1024; v = Math.floor(v / 1024); var days = v % 512, st = Math.floor(v / 512);
  if (seat < 1 || days < 1 || days > 400) { return null; }
  return { code: s.slice(0, 4) + '-' + s.slice(4), seat: seat, startMs: startMs_(st), endMs: startMs_(st) + days * DAY - 1 };
}

/* ---------- settings kept in Script Properties ---------- */
function cfg_() {
  var o = {}; try { o = JSON.parse(PropertiesService.getScriptProperties().getProperty('cfg') || '{}'); } catch (e) { o = {}; }
  o.open = o.open || null; o.revoked = o.revoked || []; o.ext = o.ext || {}; return o;
}
function saveCfg_(o) {
  PropertiesService.getScriptProperties().setProperty('cfg', JSON.stringify(o));
  var sh = sheet_('Settings'), rows = [['Setting', 'Value']];
  rows.push(['Teacher key (type it once on the website: Teacher > Study passes > Progress sheet)', PropertiesService.getScriptProperties().getProperty('key')]);
  rows.push(['Open for everyone', o.open ? fmt_(o.open.from) + '  →  ' + fmt_(o.open.to) : 'Not open']);
  rows.push(['Cancelled codes', o.revoked.map(function (r) { return r.code + (r.nm ? ' (' + r.nm + ')' : ''); }).join(', ') || 'None']);
  rows.push(['Extended / changed periods', Object.keys(o.ext).length + ' code(s)']);
  rows.push(['Rows are deleted', KEEP_DAYS + ' days after the student\'s access ends']);
  sh.clear(); sh.getRange(1, 1, rows.length, 2).setValues(rows); sh.getRange(1, 1, 1, 2).setFontWeight('bold'); sh.setColumnWidth(1, 520); sh.setColumnWidth(2, 460);
}
function fmt_(ms) { return Utilities.formatDate(new Date(ms), TZ, 'd MMM yyyy HH:mm'); }
function day_(ms) { return Utilities.formatDate(new Date(ms), TZ, 'd MMM yyyy'); }
function ss_() { return SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive(); }
function sheet_(name) { var ss = ss_(), sh = ss.getSheetByName(name); if (!sh) { sh = ss.insertSheet(name); } return sh; }

/* ---------- one-time setup ---------- */
function setup() {
  var P = PropertiesService.getScriptProperties();
  if (!P.getProperty('key')) { P.setProperty('key', Utilities.getUuid().replace(/-/g, '').slice(0, 10).toUpperCase()); }
  var pg = sheet_('Progress'); if (pg.getLastRow() < 1) { pg.getRange(1, 1, 1, PROG.length).setValues([PROG]).setFontWeight('bold'); pg.setFrozenRows(1); pg.hideColumns(PROG.length); pg.setColumnWidth(5, 280); }
  var st = sheet_('Students'); if (st.getLastRow() < 1) { st.getRange(1, 1, 1, STUD.length).setValues([STUD]).setFontWeight('bold'); st.setFrozenRows(1); st.hideColumns(STUD.length); st.setColumnWidth(2, 200); }
  saveCfg_(cfg_());
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'purge') { ScriptApp.deleteTrigger(t); } });
  ScriptApp.newTrigger('purge').timeBased().everyDays(1).atHour(3).create();
  var sp = ss_().getSheetByName('Sheet1'); if (sp && ss_().getSheets().length > 1 && sp.getLastRow() === 0) { ss_().deleteSheet(sp); }
  Logger.log('Setup finished. Your teacher key is: ' + P.getProperty('key'));
}

/* ---------- web app ---------- */
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet(e) {
  var q = (e && e.parameter) || {}, a = q.a || 'cfg', c = cfg_(), keyOk = q.key && q.key === PropertiesService.getScriptProperties().getProperty('key');
  if (a === 'cfg') {
    var o = { ok: true, open: c.open, revoked: c.revoked.map(function (r) { return r.code; }), ext: c.ext };
    if (keyOk) { o.keyOk = true; o.sheet = ss_().getUrl(); o.keep = KEEP_DAYS; o.rows = Math.max(0, sheet_('Progress').getLastRow() - 1); }
    return out_(o);
  }
  if (!keyOk) { return out_({ ok: false, err: 'key' }); }
  var d = {}; try { d = JSON.parse(q.d || '{}'); } catch (e1) { d = {}; }
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (a === 'open') { c.open = d && d.from && d.to && d.from < d.to ? { from: +d.from, to: +d.to } : null; }
    else if (a === 'revoke') { if (d.code && !c.revoked.some(function (r) { return r.code === d.code; })) { c.revoked.push({ code: String(d.code).slice(0, 12), nm: String(d.nm || '').slice(0, 40) }); } }
    else if (a === 'unrevoke') { c.revoked = c.revoked.filter(function (r) { return r.code !== d.code; }); }
    else if (a === 'ext') { extend_(c, d); }
    else if (a === 'roster') { roster_(d.rows || [], c); }
    else if (a === 'purge') { var n = purge_(); saveCfg_(c); return out_({ ok: true, deleted: n }); }
    else if (a !== 'ping') { return out_({ ok: false, err: 'unknown' }); }
    saveCfg_(c);
  } finally { lock.releaseLock(); }
  return out_({ ok: true, open: c.open, revoked: c.revoked.map(function (r) { return r.code; }), ext: c.ext });
}

/* a student's practice result (sent by the website with no reply needed) */
function doPost(e) {
  var d = {}; try { d = JSON.parse(e.postData.contents); } catch (e1) { return out_({ ok: false }); }
  if (!d || d.a !== 'rep') { return out_({ ok: false }); }
  var cache = CacheService.getScriptCache(), id = String(d.id || '').slice(0, 40);
  if (id && cache.get('r' + id)) { return out_({ ok: true, dup: true }); }
  var c = cfg_(), now = Date.now(), p = d.c ? parse_(d.c) : null, end = 0, seat = '', until = 0;
  if (p) {
    if (c.revoked.some(function (r) { return r.code === p.code; })) { p = null; }
    else { var x = c.ext[p.code]; var s0 = x ? x.from : p.startMs, e0 = x ? x.to : p.endMs; if (now >= s0 - DAY && now <= e0 + DAY) { end = e0; seat = p.seat; } else { p = null; } }
  }
  if (!p) { var op = c.open; if (op && now >= op.from - DAY && now <= op.to + DAY) { end = op.to; seat = ''; } else { return out_({ ok: false, err: 'no access' }); } }
  var sh = sheet_('Progress'); if (sh.getLastRow() > MAX_ROWS) { purge_(); if (sh.getLastRow() > MAX_ROWS) { return out_({ ok: false, err: 'full' }); } }
  var purgeAt = end + KEEP_DAYS * DAY, t = function (v, n) { return String(v == null ? '' : v).replace(/[\r\n]+/g, ' ').slice(0, n); };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    sh.appendRow([new Date(now), t(d.nm, 40) || 'Student', seat, t(d.ty, 40), t(d.ti, 100), t(d.sc, 20), d.pc == null || isNaN(+d.pc) ? '' : Math.round(+d.pc), d.mi == null || isNaN(+d.mi) ? '' : Math.round(+d.mi * 10) / 10, t(d.wr, 60), t(d.md, 12), new Date(end), new Date(purgeAt), purgeAt]);
    sh.getRange(sh.getLastRow(), 1).setNumberFormat('d MMM yyyy HH:mm'); sh.getRange(sh.getLastRow(), 11, 1, 2).setNumberFormat('d MMM yyyy');
    if (id) { cache.put('r' + id, '1', 21600); }
  } finally { lock.releaseLock(); }
  return out_({ ok: true });
}

/* ---------- teacher actions ---------- */
function roster_(rows, c0) {
  var st = sheet_('Students'), have = {}, last = st.getLastRow();
  if (last > 1) { st.getRange(2, 1, last - 1, 1).getValues().forEach(function (r, i) { have[r[0]] = i + 2; }); }
  rows.forEach(function (r) {
    var p = parse_(r.c); if (!p) { return; }
    var c = c0 || cfg_(), x = c.ext[p.code], from = x ? x.from : p.startMs, to = x ? x.to : p.endMs, row = have[p.seat];
    if (!row) { row = st.getLastRow() + 1; have[p.seat] = row; }
    st.getRange(row, 1, 1, 5).setValues([[p.seat, String(r.n || '').slice(0, 40), String(r.l || '').slice(0, 40), new Date(from), new Date(to)]]);
    st.getRange(row, 4, 1, 2).setNumberFormat('d MMM yyyy');
    st.getRange(row, 6, 1, 4).setFormulas([['=COUNTIF(Progress!$C:$C,A' + row + ')', '=IFERROR(IF(F' + row + '=0,"",MAXIFS(Progress!$A:$A,Progress!$C:$C,A' + row + ')),"")', '=IFERROR(ROUND(AVERAGEIFS(Progress!$G:$G,Progress!$C:$C,A' + row + '),0),"")', '=IF(F' + row + '=0,"Not started yet","Active")']]);
    st.getRange(row, 7).setNumberFormat('d MMM yyyy HH:mm'); st.getRange(row, 10).setValue(to + KEEP_DAYS * DAY);
  });
}
function extend_(c, d) {
  var from = +d.from, to = +d.to; if (!(from && to && from < to)) { return; }
  (d.codes || []).forEach(function (code) {
    var p = parse_(code); if (!p) { return; }
    c.ext[p.code] = { from: from, to: to };
    var pg = sheet_('Progress'), n = pg.getLastRow();
    if (n > 1) { var v = pg.getRange(2, 3, n - 1, 1).getValues(), e1 = new Date(to), p1 = new Date(to + KEEP_DAYS * DAY); v.forEach(function (r, i) { if (r[0] === p.seat) { pg.getRange(i + 2, 11, 1, 3).setValues([[e1, p1, to + KEEP_DAYS * DAY]]); } }); }
  });
  roster_((d.codes || []).map(function (code) { var s = parse_(code); return { c: code, n: s ? rosterName_(s.seat) : '', l: s ? rosterGroup_(s.seat) : '' }; }), c);
}
function rosterName_(seat) { var st = sheet_('Students'), n = st.getLastRow(); if (n < 2) { return ''; } var v = st.getRange(2, 1, n - 1, 3).getValues(); for (var i = 0; i < v.length; i++) { if (v[i][0] === seat) { return v[i][1]; } } return ''; }
function rosterGroup_(seat) { var st = sheet_('Students'), n = st.getLastRow(); if (n < 2) { return ''; } var v = st.getRange(2, 1, n - 1, 3).getValues(); for (var i = 0; i < v.length; i++) { if (v[i][0] === seat) { return v[i][2]; } } return ''; }

/* ---------- automatic deletion (runs every day, also from the Teacher page) ---------- */
function purge() { var lock = LockService.getScriptLock(); lock.waitLock(30000); try { return purge_(); } finally { lock.releaseLock(); } }
function purge_() {
  var now = Date.now(), del = 0, names = [['Progress', 13], ['Students', 10]];
  names.forEach(function (x) {
    var sh = ss_().getSheetByName(x[0]); if (!sh) { return; }
    var n = sh.getLastRow(); if (n < 2) { return; }
    var v = sh.getRange(2, x[1], n - 1, 1).getValues();
    for (var i = v.length - 1; i >= 0; i--) { var pm = +v[i][0]; if (pm && pm < now) { sh.deleteRow(i + 2); del++; } }
  });
  return del;
}
