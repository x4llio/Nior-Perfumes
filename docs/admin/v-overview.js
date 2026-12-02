/* نظرة عامة */
(function () {
  var E = A.esc;
  A.barChart = function (daily, key, label) {
    var W = 600, H = 190, pl = 6, pb = 22, pt = 8, n = daily.length, max = 0;
    daily.forEach(function (d) { if (+d[key] > max) max = +d[key] });
    if (!max) return '<p class="empty">لا توجد بيانات في هذه الفترة.</p>';
    var bw = (W - pl * 2) / n, out = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + E(label) + '" preserveAspectRatio="none">';
    out += '<line class="cgl" x1="0" x2="' + W + '" y1="' + (H - pb) + '" y2="' + (H - pb) + '"/>';
    var step = Math.ceil(n / 8);
    daily.forEach(function (d, i) {
      var h = (H - pb - pt) * (+d[key] / max), x = pl + i * bw;
      out += '<rect class="cbar" x="' + (x + bw * .15).toFixed(1) + '" y="' + (H - pb - h).toFixed(1) + '" width="' + (bw * .7).toFixed(1) + '" height="' + Math.max(h, +d[key] > 0 ? 2 : 0).toFixed(1) + '" rx="2"><title>' + E(d.d + ': ' + A.fmt(d[key])) + '</title></rect>';
      if (i % step === 0) out += '<text class="cax" x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + E(String(d.d).slice(5)) + '</text>';
    });
    return out + '</svg>';
  };
  A.views.overview = function () {
    var days = +A.q.days || 30; if ([7, 30, 90].indexOf(days) < 0) days = 30;
    return Promise.all([SB.rpc('admin_stats', { p_days: days }), SB.get('orders?select=id,order_number,name,total,status,created_at&order=created_at.desc&limit=6')]).then(function (r) {
      var s = r[0], recent = r[1];
      var tabs = '<div class="tabs" role="group" aria-label="الفترة">' + [7, 30, 90].map(function (d) { return '<a href="' + A.href('overview', null, { days: d }) + '"' + (d === days ? ' aria-current="true"' : '') + '>آخر ' + d + ' يومًا</a>' }).join('') + '</div>';
      var kpis = '<div class="cards4">'
        + '<a class="kpi' + (s.orders_pending ? ' warn' : '') + '" href="' + A.href('orders', null, { status: 'pending' }) + '"><div class="l">طلبات بانتظار التأكيد</div><div class="v">' + A.fmt(s.orders_pending) + '</div></a>'
        + '<div class="kpi"><div class="l">طلبات الفترة</div><div class="v">' + A.fmt(s.orders_period) + '</div></div>'
        + '<div class="kpi"><div class="l">قيمة طلبات الفترة (بدون الملغاة)</div><div class="v">' + A.money(s.revenue_period) + '</div></div>'
        + '<div class="kpi"><div class="l">قيمة الطلبات المسلّمة (الكل)</div><div class="v">' + A.money(s.revenue_delivered) + '</div></div>'
        + '<div class="kpi"><div class="l">العملاء</div><div class="v">' + A.fmt(s.customers) + '</div></div>'
        + '<div class="kpi"><div class="l">منتجات نشطة</div><div class="v">' + A.fmt(s.products) + '</div></div></div>';
      var tot = 0; A.STORDER.forEach(function (k) { tot += +(s.by_status[k] || 0) });
      var bars = A.STORDER.map(function (k) { var c = +(s.by_status[k] || 0); return '<div class="hb"><span>' + E(A.ST[k]) + '</span><span><i style="display:block;width:' + (tot ? Math.max(c ? 2 : 0, c / tot * 100) : 0).toFixed(1) + '%"></i></span><span class="n">' + c + '</span></div>' }).join('');
      var top = (s.top_products || []).length ? '<table><thead><tr><th>العطر</th><th>الكمية</th><th>القيمة</th></tr></thead><tbody>' + s.top_products.map(function (p) { return '<tr><td>' + E(p.name) + '<div class="sub">' + E(p.brand) + '</div></td><td class="n">' + p.qty + '</td><td class="n">' + A.money(p.revenue) + '</td></tr>' }).join('') + '</tbody></table>' : '<p class="empty">لا مبيعات في هذه الفترة.</p>';
      var low = (s.low_stock || []).length ? s.low_stock.slice(0, 8).map(function (l) { return '<div class="lowrow"><span>' + E(l.name) + ' · ' + l.size_ml + ' مل</span><b class="' + (l.stock === 0 ? 'bad' : '') + '">' + (l.stock === 0 ? 'نفد' : 'بقي ' + l.stock) + '</b></div>' }).join('') + '<p style="margin:10px 0 0"><a class="b sm" href="#/inventory?f=low">كل التنبيهات (' + s.low_stock.length + ')</a></p>' : '<p class="empty">لا تنبيهات مخزون. ✓</p>';
      var rec = recent.length ? '<table><thead><tr><th>الطلب</th><th>الزبون</th><th>المبلغ</th><th>الحالة</th><th>التاريخ</th></tr></thead><tbody>' + recent.map(function (o) { return '<tr class="clk" data-act="open-order" data-id="' + E(o.id) + '"><td class="n"><a href="' + A.href('orders', o.id) + '">' + E(o.order_number) + '</a></td><td>' + E(o.name) + '</td><td class="n">' + A.money(o.total) + '</td><td>' + A.chip(o.status) + '</td><td class="n">' + A.date(o.created_at) + '</td></tr>' }).join('') + '</tbody></table>' : '<p class="empty">لا توجد طلبات بعد.</p>';
      return {
        title: 'نظرة عامة', sub: 'أرقام حقيقية من قاعدة البيانات', actions: tabs,
        html: kpis + '<div class="grid2"><div class="panel"><h2>قيمة الطلبات اليومية (د.ل)</h2>' + A.barChart(s.daily, 'revenue', 'قيمة الطلبات اليومية') + '</div><div class="panel"><h2>الطلبات حسب الحالة</h2>' + bars + '</div></div>'
          + '<div class="grid2b"><div class="panel"><h2>الأكثر مبيعًا</h2>' + top + '</div><div class="panel"><h2>تنبيهات المخزون</h2>' + low + '</div></div>'
          + '<div class="panel"><h2>آخر الطلبات</h2><div class="tblw" style="border:0">' + rec + '</div></div>'
      };
    });
  };
  A.acts['open-order'] = function (el) { location.hash = A.href('orders', el.dataset.id) };
})();
