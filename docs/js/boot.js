/* يحمّل العطور والتصنيفات والإعدادات من Supabase ثم يشغّل الموقع. */
(function () {
  var SEL = 'products?select=slug,name,brand,description,is_niche,top_notes,mid_notes,base_notes,accords,images,bg,featured,sort_order,'
    + 'categories(name,sort_order),product_variants(size_ml,price,sale_price,stock,low_stock_threshold)&active=eq.true&order=sort_order.asc,name.asc';
  function clean(s) { return String(s == null ? '' : s).replace(/[<>"`]/g, '').trim() }
  function list(a) { return Array.isArray(a) ? a.map(clean).filter(Boolean) : [] }
  function img(u) {
    u = String(u || '');
    if (/^images\/[A-Za-z0-9_\-\/]+\.(jpg|jpeg|png|webp)$/.test(u)) return u;
    if (/^https:\/\/[^\s"'<>`]+$/.test(u)) return u;
    return '';
  }
  function num(v) { v = v == null ? 0 : +v; return v > 0 ? v : 0 }
  function toP(r) {
    var SIZES = [50, 75, 100, 125, 200], v = {};
    (r.product_variants || []).forEach(function (x) { v[x.size_ml] = x });
    function f(fn) { return SIZES.map(function (s) { return v[s] ? fn(v[s]) : null }) }
    var lp = f(function (x) { return num(x.price) }).map(num);
    var sp = f(function (x) { return num(x.sale_price) }).map(num);
    var imgs = list(r.images).map(img).filter(Boolean);
    var bg = /^#[0-9a-fA-F]{3,8}$/.test(r.bg || '') ? r.bg : '';
    return {
      has: SIZES.map(function (s) { return !!v[s] }),
      id: r.slug, n: clean(r.name), b: clean(r.brand), g: r.categories ? clean(r.categories.name) : '',
      nc: r.is_niche ? 1 : 0, d: clean(r.description),
      p: lp.map(function (x, i) { return x && sp[i] && sp[i] < x ? sp[i] : x }), lp: lp,
      st: f(function (x) { return x.stock == null ? null : +x.stock }),
      lw: f(function (x) { return x.low_stock_threshold == null ? 3 : +x.low_stock_threshold }),
      a: (Array.isArray(r.accords) ? r.accords : []).filter(function (t) { return Array.isArray(t) && typeof t[0] === 'string' && +t[1] > 0 }).map(function (t) { return [clean(t[0]), +t[1]] }),
      t: list(r.top_notes), m: list(r.mid_notes), s: list(r.base_notes), f: [], bg: bg,
      img: imgs[0] || 'favicon.svg', imgs: imgs, feat: !!r.featured
    };
  }
  function fetchAll() {
    return Promise.all([SB.get(SEL), SB.get('categories?select=name,sort_order&active=eq.true&order=sort_order.asc'), SB.get('store_settings?select=key,value')])
      .then(function (a) {
        var raw = {}; a[2].forEach(function (r) { raw[r.key] = r.value == null ? '' : String(r.value) });
        function fee(k) { return /^[0-9]+(\.[0-9]+)?$/.test(raw[k] || '') ? +raw[k] : null }
        return {
          cat: a[0].map(toP).filter(function (x) { return x.id && x.n && x.b }),
          st: { raw: raw, cats: a[1].map(function (c) { return clean(c.name) }), feeT: fee('delivery_fee_tripoli'), feeO: fee('delivery_fee_other'),
                whatsapp: raw.whatsapp, address: raw.address }
        };
      });
  }
  window.NOIR_FETCH = fetchAll;
  var host = document.getElementById('brands');
  function showErr() {
    host.innerHTML = '<p class="body-3 meta cerr" role="alert">تعذّر تحميل قائمة العطور الآن. تحقق من الإنترنت ثم <button type="button" class="lk" id="retrycat">أعد المحاولة</button>.</p>';
    document.getElementById('retrycat').onclick = go;
  }
  function go() {
    host.innerHTML = '<p class="body-3 meta cerr" role="status">جارٍ تحميل العطور…</p>';
    fetchAll().then(function (d) { host.innerHTML = ''; window.NOIR_START(d.cat, d.st) }, function (e) { console.error('catalog failed', e && e.message); showErr() });
  }
  if (!SB.ready) { showErr(); return }
  go();
})();
