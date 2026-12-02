/* عميل Supabase خفيف (REST + Auth + Storage) بدون مكتبات. */
(function () {
  var C = window.NOIR_CONFIG || {};
  var URL = String(C.SUPABASE_URL || '').replace(/\/$/, ''), KEY = C.SUPABASE_KEY || '';
  var SKEY = 'noir-admin-session-v1';
  var SB = { url: URL, ready: !!(URL && KEY), useSession: false };

  function load() { try { var s = JSON.parse(localStorage.getItem(SKEY)); return s && s.access_token ? s : null } catch (e) { return null } }
  function save(s) { try { if (s) localStorage.setItem(SKEY, JSON.stringify(s)); else localStorage.removeItem(SKEY) } catch (e) {} }
  var S = null;
  function setSession(d) {
    if (!d || !d.access_token) { S = null; save(null); return null }
    S = { access_token: d.access_token, refresh_token: d.refresh_token,
          expires_at: d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600),
          user: d.user ? { id: d.user.id, email: d.user.email } : (S && S.user) || null };
    save(S); return S;
  }
  SB.session = function () { if (!S) S = load(); return S };
  SB.enableSession = function () { SB.useSession = true; S = load() };

  function err(res, body) {
    var e = new Error((body && (body.message || body.msg || body.error_description || body.error)) || ('HTTP ' + res.status));
    e.status = res.status; e.code = body && (body.code || body.error_code); e.body = body; return e;
  }
  function headers(extra, auth) {
    var h = { apikey: KEY };
    var tok = auth && S ? S.access_token : (KEY.indexOf('eyJ') === 0 ? KEY : null);
    if (tok) h.Authorization = 'Bearer ' + tok;
    for (var k in extra) h[k] = extra[k];
    return h;
  }
  var refreshing = null;
  function refresh() {
    if (!S || !S.refresh_token) return Promise.reject(new Error('no session'));
    if (!refreshing) refreshing = fetch(URL + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: S.refresh_token })
    }).then(function (r) { return r.json().then(function (b) { if (!r.ok) { setSession(null); throw err(r, b) } return setSession(b) }) })
      .then(function (x) { refreshing = null; return x }, function (e) { refreshing = null; throw e });
    return refreshing;
  }
  function parse(r) {
    if (r.status === 204) return Promise.resolve(null);
    return r.text().then(function (t) { var b = null; try { b = t ? JSON.parse(t) : null } catch (e) { b = { message: t } } if (!r.ok) throw err(r, b); return b });
  }
  /* request(method, path, {body, headers, raw}) */
  function request(method, path, o, retried) {
    o = o || {};
    var auth = SB.useSession && !!S;
    var go = function () {
      var h = headers(o.headers || {}, auth);
      if (o.body !== undefined && !o.raw) h['Content-Type'] = 'application/json';
      return fetch(URL + path, { method: method, headers: h, body: o.body === undefined ? undefined : (o.raw ? o.body : JSON.stringify(o.body)) });
    };
    var pre = auth && S.expires_at - 30 < Date.now() / 1000 ? refresh() : Promise.resolve();
    return pre.then(go).then(function (r) {
      if (r.status === 401 && auth && !retried) return refresh().then(function () { return request(method, path, o, true) });
      return parse(r);
    });
  }
  SB.request = request;
  SB.get = function (path) { return request('GET', '/rest/v1/' + path) };
  SB.insert = function (table, row, ret) { return request('POST', '/rest/v1/' + table, { body: row, headers: { Prefer: ret ? 'return=representation' : 'return=minimal' } }) };
  SB.upsert = function (table, row, conflict) { return request('POST', '/rest/v1/' + table + (conflict ? '?on_conflict=' + conflict : ''), { body: row, headers: { Prefer: 'resolution=merge-duplicates,return=representation' } }) };
  SB.patch = function (table, filter, row) { return request('PATCH', '/rest/v1/' + table + '?' + filter, { body: row, headers: { Prefer: 'return=representation' } }) };
  SB.del = function (table, filter) { return request('DELETE', '/rest/v1/' + table + '?' + filter, { headers: { Prefer: 'return=minimal' } }) };
  SB.rpc = function (fn, args) { return request('POST', '/rest/v1/rpc/' + fn, { body: args || {} }) };

  SB.signIn = function (email, password) {
    return fetch(URL + '/auth/v1/token?grant_type=password', {
      method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password })
    }).then(function (r) { return r.json().then(function (b) { if (!r.ok) throw err(r, b); return setSession(b) }) });
  };
  SB.updatePassword = function (password) {
    return request('PUT', '/auth/v1/user', { body: { password: password } });
  };
  SB.signOut = function () {
    var t = S && S.access_token; setSession(null);
    if (!t) return Promise.resolve();
    return fetch(URL + '/auth/v1/logout', { method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + t } }).catch(function () {});
  };

  /* Storage: bucket عام اسمه catalog */
  SB.publicUrl = function (path) { return URL + '/storage/v1/object/public/catalog/' + path.split('/').map(encodeURIComponent).join('/') };
  SB.upload = function (path, file) {
    return request('POST', '/storage/v1/object/catalog/' + path.split('/').map(encodeURIComponent).join('/'),
      { body: file, raw: true, headers: { 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'false', 'cache-control': '31536000' } })
      .then(function () { return SB.publicUrl(path) });
  };
  SB.removeFile = function (path) { return request('DELETE', '/storage/v1/object/catalog/' + path.split('/').map(encodeURIComponent).join('/')) };

  window.SB = SB;
})();
