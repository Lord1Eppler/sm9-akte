/**
 * „Suddenly a Murder“ – Zugänge und Spielstände.
 * Gehört als zweite Datei „Murder.gs“ in das Apps-Script-Projekt „Lernseiten“ (neben Code.gs).
 * Code.gs leitet Anfragen mit project: 'murder' hierher. Die Blätter „Murder …“ entstehen beim ersten Aufruf von selbst.
 * Gespeichert werden nur Kennungen (z. B. 9A-01), keine Namen. Passwörter liegen nur als Fingerabdruck (Hash) in der Tabelle.
 */
var PROJECTS = PROJECTS || {};
PROJECTS.murder = function (q) {
  var fn = Object.prototype.hasOwnProperty.call(MU_AKTIONEN, q.a) && MU_AKTIONEN[q.a];
  if (!fn) return { ok: false, err: 'aktion' };
  if (q.a.charAt(0) === 'a' && q.a !== 'aLogin') {
    if (!q.at || muCache().get('ma_' + q.at) !== 'admin') return { ok: false, err: 'abgemeldet' };
    muCache().put('ma_' + q.at, 'admin', MU_ADMIN_SEK);
  }
  return fn(q);
};

var MU_SITZUNG_SEK = 6 * 60 * 60;
var MU_ADMIN_SEK = 3 * 60 * 60;
var MU_MAX_FEHLER = 8;                     // danach 10 Minuten Sperre
var MU_ALPHABET = 'ACDEFHJKLMNPRTUVWXY34679';  // ohne verwechselbare Zeichen
var MU_TEIL = 40000;                       // eine Zelle fasst höchstens 50 000 Zeichen
var MU_TEILE = 8;
var MU_BLAETTER = {
  Klassen: ['id', 'name', 'angelegt'],
  Schueler: ['id', 'klasse', 'nr', 'stufe', 'salt', 'hash', 'einmalHash', 'mussAendern', 'angelegt', 'zuletzt'],
  Stand: ['id', 'n', 'aktualisiert', 'zusammenfassung', 't1', 't2', 't3', 't4', 't5', 't6', 't7', 't8']
};

var MU_AKTIONEN = {
  ping: function () { return { ok: true, murder: 1 }; },

  // ---------- Schülerinnen und Schüler ----------
  login: function (q) {
    var id = String(q.id || '').trim().toUpperCase();
    if (muGesperrt('p_' + id)) return { ok: false, err: 'gesperrt' };
    var p = muFind('Schueler', id), pw = String(q.pw || '');
    var einmal = p && p.einmalHash && muHash(pw.toUpperCase().replace(/\s/g, ''), p.salt) === p.einmalHash;
    var eigenes = p && p.hash && muHash(pw, p.salt) === p.hash;
    if (!einmal && !eigenes) { muFehler('p_' + id); return { ok: false, err: 'falsch' }; }
    muCache().remove('mf_p_' + id);
    var token = muToken('ms_', p.id, MU_SITZUNG_SEK);
    muSet('Schueler', p._row, { zuletzt: new Date().toISOString() });
    var st = muStand(p.id);
    return { ok: true, token: token, id: p.id, stufe: p.stufe || 'regel', mussAendern: !!einmal, spielstand: st ? st.spielstand : null };
  },

  setPw: function (q) {
    var id = muSitzung(q.token); if (!id) return { ok: false, err: 'abgemeldet' };
    var pw = String(q.pw || '');
    if (pw.length < 4 || pw.length > 40) return { ok: false, err: 'kurz' };
    var p = muFind('Schueler', id); if (!p) return { ok: false, err: 'abgemeldet' };
    var salt = Utilities.getUuid();
    muSet('Schueler', p._row, { salt: salt, hash: muHash(pw, salt), einmalHash: '', mussAendern: '' });
    return { ok: true };
  },

  sync: function (q) {
    var id = muSitzung(q.token); if (!id) return { ok: false, err: 'abgemeldet' };
    var p = muFind('Schueler', id); if (!p) return { ok: false, err: 'abgemeldet' };
    if (q.spielstand) {
      var s = JSON.stringify(q.spielstand), n = +q.spielstand.n || 0;
      if (s.length > MU_TEIL * MU_TEILE) return { ok: false, err: 'zugross' };
      var r = muLock(function () {
        var row = muRow('Stand', id);
        if (row && (+muSheet('Stand').getRange(row, 2).getValue() || 0) > n) return { ok: false, err: 'aelter' };
        var v = [id, String(n), new Date().toISOString(), '~' + JSON.stringify(q.zusammenfassung || {})];
        // „~“ davor, damit Google einen Textteil nie als Formel oder Zahl liest
        for (var i = 0; i < MU_TEILE; i++) { var t = s.substr(i * MU_TEIL, MU_TEIL); v.push(t ? '~' + t : ''); }
        if (row) muSheet('Stand').getRange(row, 1, 1, v.length).setValues([v]); else muSheet('Stand').appendRow(v);
        return null;
      });
      if (r) return r;
    }
    muSet('Schueler', p._row, { zuletzt: new Date().toISOString() });
    return { ok: true, stufe: p.stufe || 'regel' };
  },

  logout: function (q) { if (q.token) muCache().remove('ms_' + q.token); return { ok: true }; },

  // ---------- Lehrkraft ----------
  aLogin: function (q) {
    if (muGesperrt('admin')) return { ok: false, err: 'gesperrt' };
    var pr = PropertiesService.getScriptProperties(), salt = pr.getProperty('ADMIN_SALT'), h = pr.getProperty('ADMIN_HASH');
    if (!salt || !h) return { ok: false, err: 'keinpasswort' };
    if (hashPw(String(q.pw || ''), salt) !== h) { muFehler('admin'); return { ok: false, err: 'falsch' }; }  // hashPw steht in Code.gs
    muCache().remove('mf_admin');
    return { ok: true, at: muToken('ma_', 'admin', MU_ADMIN_SEK) };
  },

  aOverview: function () {
    var z = {}; muRows('Stand', 4).forEach(function (s) { z[s.id] = s; });
    return { ok: true,
      klassen: muRows('Klassen').map(function (k) { return { id: k.id, name: k.name }; }),
      schueler: muRows('Schueler').map(function (p) { var s = z[p.id];
        return { id: p.id, klasse: p.klasse, nr: +p.nr, stufe: p.stufe || 'regel', einmal: !!p.einmalHash, zuletzt: p.zuletzt || null, z: s ? muParse(s.zusammenfassung) : null }; }) };
  },

  aKlasse: function (q) {
    var name = String(q.name || '').trim().slice(0, 40), id = String(q.kuerzel || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    if (!name || !id) return { ok: false, err: 'angaben' };
    return muLock(function () {
      if (muRow('Klassen', id)) return { ok: false, err: 'vorhanden' };
      muSheet('Klassen').appendRow([id, name, new Date().toISOString()]);
      return { ok: true, id: id };
    });
  },

  // Löscht die Klasse mit allen Kennungen und Spielständen endgültig
  aKlasseWeg: function (q) {
    return muLock(function () {
      var row = muRow('Klassen', q.id); if (!row) return { ok: false, err: 'unbekannt' };
      muRows('Schueler').filter(function (p) { return p.klasse === q.id; }).map(function (p) { return p.id; }).forEach(muWeg);
      muSheet('Klassen').deleteRow(row);
      return { ok: true };
    });
  },

  aAdd: function (q) {
    var anzahl = Math.max(1, Math.min(40, parseInt(q.anzahl, 10) || 1));
    return muLock(function () {
      if (!muRow('Klassen', q.klasse)) return { ok: false, err: 'unbekannt' };
      var nrs = muRows('Schueler', 3).filter(function (p) { return p.klasse === q.klasse; }).map(function (p) { return +p.nr; });
      var nr = nrs.length ? Math.max.apply(null, nrs) + 1 : 1, neu = [];
      for (var i = 0; i < anzahl; i++, nr++) {
        var id = q.klasse + '-' + (nr < 10 ? '0' + nr : nr), otp = muEinmal(), salt = Utilities.getUuid();
        muSheet('Schueler').appendRow([id, q.klasse, String(nr), 'regel', salt, '', muHash(otp, salt), '1', new Date().toISOString(), '']);
        neu.push({ id: id, nr: nr, einmal: otp });
      }
      return { ok: true, neu: neu };
    });
  },

  // Neue Einmal-Passwörter, für ein Kind (id) oder mehrere (ids)
  aReset: function (q) {
    return muLock(function () {
      var neu = [];
      (q.ids || [q.id]).forEach(function (id) {
        var p = muFind('Schueler', id); if (!p) return;
        var otp = muEinmal(), salt = Utilities.getUuid();
        muSet('Schueler', p._row, { salt: salt, hash: '', einmalHash: muHash(otp, salt), mussAendern: '1' });
        muCache().remove('mf_p_' + p.id);
        neu.push({ id: p.id, nr: +p.nr, einmal: otp });
      });
      return neu.length ? { ok: true, neu: neu } : { ok: false, err: 'unbekannt' };
    });
  },

  aStufe: function (q) {
    if (['regel', 'foerder', 'av'].indexOf(q.stufe) < 0) return { ok: false, err: 'angaben' };
    var row = muRow('Schueler', q.id); if (!row) return { ok: false, err: 'unbekannt' };
    muSet('Schueler', row, { stufe: q.stufe });
    return { ok: true };
  },

  aState: function (q) { var st = muStand(q.id); return { ok: true, spielstand: st ? st.spielstand : null }; },

  aDelete: function (q) { return muLock(function () { muWeg(q.id); return { ok: true }; }); }
};

// ---------- Hilfsfunktionen (alle mit „mu“, damit nichts mit Code.gs zusammenstößt) ----------
function muCache() { return CacheService.getScriptCache(); }
function muToken(pre, wert, sek) { var t = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''); muCache().put(pre + t, wert, sek); return t; }
function muSitzung(token) { if (!token) return null; var id = muCache().get('ms_' + token); if (id) muCache().put('ms_' + token, id, MU_SITZUNG_SEK); return id; }
function muGesperrt(k) { return (+muCache().get('mf_' + k) || 0) >= MU_MAX_FEHLER; }
function muFehler(k) { muCache().put('mf_' + k, String((+muCache().get('mf_' + k) || 0) + 1), 600); }
function muEinmal() { var s = ''; for (var i = 0; i < 6; i++) s += MU_ALPHABET.charAt(Math.floor(Math.random() * MU_ALPHABET.length)); return s; }
function muHash(pw, salt) {
  var h = salt + '|' + pw;
  for (var i = 0; i < 200; i++) {
    h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h + '|' + salt, Utilities.Charset.UTF_8)
      .map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join('');
  }
  return h;
}
function muParse(s) { try { return JSON.parse(String(s).replace(/^~/, '')); } catch (e) { return null; } }
function muLock(fn) { var l = LockService.getScriptLock(); l.waitLock(20000); try { return fn(); } finally { SpreadsheetApp.flush(); l.releaseLock(); } }
function muSheet(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName('Murder ' + name);
  if (!sh) {
    sh = ss.insertSheet('Murder ' + name);
    sh.getRange(1, 1, sh.getMaxRows(), MU_BLAETTER[name].length).setNumberFormat('@');  // alles als Text, sonst wird aus „MAI-01“ ein Datum
    sh.appendRow(MU_BLAETTER[name]);
    sh.setFrozenRows(1);
  }
  return sh;
}
// Liest nur so viele Spalten wie nötig, damit die großen Spielstände nicht jedes Mal mitgeladen werden
function muRows(name, spalten) {
  var sh = muSheet(name), kopf = MU_BLAETTER[name], b = spalten || kopf.length, l = sh.getLastRow(); if (l < 2) return [];
  return sh.getRange(2, 1, l - 1, b).getValues().map(function (v, r) { var o = { _row: r + 2 }; for (var c = 0; c < b; c++) o[kopf[c]] = v[c]; return o; });
}
function muRow(name, id) {
  id = String(id || '').toUpperCase(); var r = muRows(name, 1);
  for (var i = 0; i < r.length; i++) if (String(r[i].id).toUpperCase() === id) return r[i]._row;
  return 0;
}
function muFind(name, id) {
  var row = muRow(name, id); if (!row) return null;
  var kopf = MU_BLAETTER[name], v = muSheet(name).getRange(row, 1, 1, kopf.length).getValues()[0], o = { _row: row };
  kopf.forEach(function (k, c) { o[k] = v[c]; });
  return o;
}
function muSet(name, row, obj) { Object.keys(obj).forEach(function (k) { muSheet(name).getRange(row, MU_BLAETTER[name].indexOf(k) + 1).setValue(obj[k]); }); }
function muStand(id) {
  var s = muFind('Stand', id); if (!s) return null;
  var t = ''; for (var i = 1; i <= MU_TEILE; i++) t += String(s['t' + i] || '').replace(/^~/, '');
  return { spielstand: muParse(t) };
}
function muWeg(id) { ['Schueler', 'Stand'].forEach(function (n) { var row = muRow(n, id); if (row) muSheet(n).deleteRow(row); }); }
