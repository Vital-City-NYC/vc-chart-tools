/* Vital City chart tools: "See the data behind this chart" and "Link to this chart".
   Loaded by one line in Ghost Admin > Settings > Code injection > Site footer.
   - Every chart (Flourish, and our own GitHub Pages embeds) gets its own address,
   like /<piece>/#chart-29912219. Opening that address scrolls to the chart.
   - "Link to this chart" copies that address.
   - "See the data behind this chart" (Flourish charts and Flourish stories) opens the chart's
   numbers in a table under the chart, with the original source and a CSV download.
   A story shows a table for each chart in it, leaving out slides that only build up
   to a later slide.
   - "Download the data" saves the same numbers as a CSV in one click. A story becomes one
   file, each chart under its title.
   - "Open full size" opens the chart on its own page.
   - An old hand-made "View Chart, Download Data" line under a chart is hidden and its links
   folded in: View Chart becomes "Open full size", Download Data becomes
   "Full data in Google Sheets" inside the data panel.
   - Our own GitHub Pages embeds get no buttons, unless the chart opts in by publishing
   chart-data.json next to its page (format below, at chartsFromFile). Only charts that
   look like Flourish charts opt in: not maps, explorers, calculators, diagrams or other
   tools, which have their own controls.
   When one opts in, a "full screen" link in its Ghost embed snippet is hidden, since
   "Open full size" replaces it.
   Staff shortcut: Option-click (Alt-click) "Link to this chart" to copy the source link.
   To turn it all off, delete that line. */
(function () {
  if (document.getElementById('vc-charttools-css')) return;
  var s = document.createElement('style');
  s.id = 'vc-charttools-css';
  s.textContent = ".vc-charttools{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:4px 20px;margin:4px 0 18px !important;padding:0;}\n.vc-charttools a.vc-tool{color:#666 !important;text-decoration:none !important;}\n.vc-charttools a.vc-tool:hover,.vc-charttools a.vc-tool:focus-visible{color:#111 !important;}\n.vc-charttools button,.vc-charttools a.vc-tool{font-family:halyard-text,\"Halyard Text\",Inter,system-ui,sans-serif;font-size:13px;line-height:1.2;font-weight:400;color:#666;display:inline-flex;align-items:center;gap:6px;padding:4px 0;margin:0;border:0;border-bottom:1px solid transparent;border-radius:0;background:none;cursor:pointer;text-transform:none;letter-spacing:0;}\n.vc-charttools button:hover,.vc-charttools button:focus-visible,.vc-charttools button[aria-expanded=\"true\"],.vc-charttools a.vc-tool:hover,.vc-charttools a.vc-tool:focus-visible{color:#111;border-bottom-color:#111;outline:none;}\n.vc-charttools svg{width:14px;height:14px;flex:none;}\n.vc-chartdata{flex:0 0 100%;width:100%;min-width:0;max-width:100%;box-sizing:border-box;margin:8px 0 0;border:1px solid #111;background:#fff;font-family:halyard-text,\"Halyard Text\",Inter,system-ui,sans-serif;font-size:14px;line-height:1.35;color:#111;text-align:left;}\n.vc-chartdata[hidden]{display:none;}\n.vc-chartdata__head{padding:12px 14px 10px;font-weight:600;}\n.vc-chartdata__head--many{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 20px;border-top:1px solid #111;}\n.vc-chartdata__head--many:first-child{border-top:0;}\n.vc-chartdata__head--many a{font-weight:600;font-size:13px;white-space:nowrap;color:#111 !important;text-decoration:underline !important;text-underline-offset:2px;}\n.vc-chartdata__sub{font-weight:400;font-size:13px;color:#666;margin-top:2px;}\n.vc-chartdata__sheet{padding:10px 14px 4px;font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:#666;}\n.vc-chartdata__scroll{max-height:420px;overflow:auto;-webkit-overflow-scrolling:touch;}\n.vc-chartdata table{display:table !important;border-collapse:collapse;width:100% !important;max-width:none !important;margin:0 !important;font-size:13px;font-variant-numeric:tabular-nums;}\n.vc-chartdata th,.vc-chartdata td{padding:6px 14px;border:0;border-top:1px solid #e3e3e3;text-align:left;vertical-align:top;white-space:nowrap;}\n.vc-chartdata th{position:sticky;top:0;background:#f4f4f4;font-weight:600;border-top:0;}\n.vc-chartdata td.n,.vc-chartdata th.n{text-align:right;}\n.vc-chartdata__foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 20px;padding:10px 14px 12px;border-top:1px solid #111;font-size:13px;color:#555;}\n.vc-chartdata__foot a{color:#111 !important;text-decoration:underline !important;text-underline-offset:2px;}\n.vc-chartdata__foot a[data-sheet],.vc-chartdata__foot a.vc-chartdata__sheetlink{white-space:nowrap;font-weight:600;}\n.vc-chartdata__msg a{color:#111 !important;text-decoration:underline !important;}\n.vc-chartdata__msg{padding:14px;color:#555;}\n.vc-chart-flash{animation:vc-chart-flash 2.6s ease-out 1;}\n@keyframes vc-chart-flash{0%,60%{box-shadow:0 0 0 4px #ff7c53;}100%{box-shadow:0 0 0 4px rgba(255,124,83,0);}}\n@media print{.vc-charttools{display:none !important;}}";
  document.head.appendChild(s);
})();
(function () {
  if (window.__vcChartTools) return;
  window.__vcChartTools = true;

  var LINK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/></svg>';
  var DATA_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16"/><path d="M3 10h18M3 15h18M9 4v16"/></svg>';
  var FULL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  var FULL_LABEL = 'Open full size';
  var LINK_LABEL = 'Link to this chart';
  var DATA_LABEL = 'See the data behind this chart';
  var DATA_HIDE = 'Hide the data';
  var DL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 21h16"/></svg>';
  var DL_LABEL = 'Download the data';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Flourish cells can hold light formatting (**bold**, HTML tags). Show plain text.
  function plain(s) {
    if (s == null) return '';
    return String(s).replace(/<[^>]*>/g, '').replace(/\*\*(.+?)\*\*/g, '$1').replace(/&nbsp;/g, ' ').trim()
      .replace(/^\*([^*]+)\*$/, '$1');   // a whole cell in *italics*; a lone footnote star stays
  }
  function isNum(s) { return /^[-+\u2212]?[$\u20ac\u00a3]?\d[\d,]*(\.\d+)?%?$/.test(s) || /^[-+\u2212]?\.\d+%?$/.test(s); }

  // The article's public address (the canonical link), so copied links never carry tracking junk.
  function pageUrl() {
    var c = document.querySelector('link[rel="canonical"]');
    var u = c && c.href ? c.href : location.origin + location.pathname;
    return u.split('#')[0];
  }

  // A stable name for each chart from its source, not its position on the page,
  // so links survive edits to the piece.
  function describe(el) {
    var src = el.classList.contains('flourish-embed') ? (el.getAttribute('data-src') || '') : (el.getAttribute('src') || '');
    var m = src.match(/(visualisation|story)\/(\d+)/);
    if (m) {
      return {
        id: (m[1] === 'story' ? 'story-' : 'chart-') + m[2],
        source: 'https://public.flourish.studio/' + m[1] + '/' + m[2] + '/',
        // A chart publishes its data as JSON. A story doesn't, but its embed page carries
        // the data of every chart in it.
        dataUrl: m[1] === 'visualisation'
          ? 'https://public.flourish.studio/visualisation/' + m[2] + '/visualisation.json'
          : 'https://flo.uri.sh/story/' + m[2] + '/embed',
        story: m[1] === 'story'
      };
    }
    m = src.match(/^https?:\/\/[^\/]*github\.io\/([^\/?#]+)\/?([^?#]*)/);
    if (m) {
      var file = (m[2] || '').replace(/(^|\/)index\.html?$/, '').replace(/\.html?$/, '')
        .replace(/[^a-z0-9]+/gi, '-').replace(/^-+|-+$/g, '').toLowerCase();
      var key = (/[?&]chart=([^&#]+)/.exec(src) || [])[1] || null;
      return {
        id: 'chart-' + m[1].toLowerCase() + (file ? '-' + file : '') + (key ? '-' + key.toLowerCase().replace(/[^a-z0-9]+/g, '-') : ''),
        source: src.replace(/([?&])embed=1(&|$)/, '$1').replace(/[?&]$/, ''),
        dataUrl: null,
        // An opted-in chart publishes chart-data.json in the same folder as its page.
        // Which entries are this chart's: &chart=<key> in the embed address, else the page's
        // file name (charts/all.html -> "all"), else every entry in the file.
        ours: src.split(/[?#]/)[0].replace(/[^\/]*$/, '') + 'chart-data.json',
        key: key || ((/([^\/?#]+)\.html?(?:[?#]|$)/.exec(src) || [])[1] || '').replace(/^index$/i, '') || null
      };
    }
    return null;
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, fallback);
    }
    return Promise.resolve(fallback());
    function fallback() {
      try {
        var t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', '');
        t.style.cssText = 'position:fixed;top:-1000px;opacity:0;';
        document.body.appendChild(t); t.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(t);
        return ok;
      } catch (e) { return false; }
    }
  }

  // Turn a Flourish visualisation.json into the tables a reader should see:
  // only the sheets and columns the chart actually uses, never map shapes.
  function tablesFrom(v) {
    var out = [];
    var data = v.data || {}, bind = v.bindings || {};
    Object.keys(data).forEach(function (name) {
      var rows = data[name];
      if (/geometry/i.test(name) || !rows || rows.length < 2) return;
      var cols = [];
      var b = bind[name] || {};
      Object.keys(b).forEach(function (k) {
        [].concat(b[k]).forEach(function (i) { if (typeof i === 'number' && cols.indexOf(i) < 0) cols.push(i); });
      });
      if (!cols.length) {
        if (Object.keys(bind).length) return;           // a sheet the chart doesn't use
        for (var i = 0; i < rows[0].length; i++) cols.push(i);
      }
      cols.sort(function (a, b) { return a - b; });
      cols = cols.filter(function (c) {
        var h = plain(rows[0][c]);
        if (/^geometry$/i.test(h)) return false;
        return !rows.some(function (r) { return r[c] && String(r[c]).length > 400; });
      });
      var t = rows.map(function (r) { return cols.map(function (c) { return plain(r[c]); }); })
        .filter(function (r, i) { return i === 0 || r.some(function (x) { return x !== ''; }); });
      if (cols.length && t.length > 1) out.push({ name: name, rows: t });
    });
    return out;
  }

  function sourcesFrom(v) {
    var l = (v.state && v.state.layout) || {}, out = [];
    ['', '_2', '_3', '_4'].forEach(function (s) {
      var n = plain(l['source_name' + s]), u = l['source_url' + s];
      if (n || u) out.push({ name: n || u, url: u });
    });
    return out;
  }

  function toCsv(rows) {
    return rows.map(function (r) {
      return r.map(function (x) { return /[",\n\r]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x; }).join(',');
    }).join('\r\n');
  }

  function slugify(s) {
    return (s || 'chart-data').toLowerCase().replace(/[\u2019']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70).replace(/-+$/, '');
  }

  function download(name, text) {
    var blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // The chart's own decimal setting, if it has one (Flourish calls it n_dec).
  function chartDecimals(state) {
    var found = null;
    (function walk(o, depth) {
      if (found !== null || !o || typeof o !== 'object' || depth > 6) return;
      Object.keys(o).forEach(function (k) {
        if (found !== null) return;
        if (k === 'n_dec' && typeof o[k] === 'number') found = o[k];
        else walk(o[k], depth + 1);
      });
    })(state, 0);
    return found;
  }

  // On screen only: round values stored with 3+ decimals (21.92982456 -> 21.9).
  // The CSV keeps every digit.
  function roundCell(s, nDec) {
    var m = /^([-+\u2212]?)(\d+\.\d{3,})(%?)$/.exec(s);
    if (!m) return s;
    var x = parseFloat(m[2]), out;
    if (nDec !== null) out = x.toFixed(Math.max(0, Math.min(6, nDec)));
    else if (x >= 1) out = x.toFixed(1);
    else out = String(parseFloat(x.toPrecision(3)));
    return m[1] + out + m[3];
  }

  // The staff spreadsheet carried over from the old "Download Data" link.
  function sheetLink(url, asButton) {
    var google = /docs\.google\.com\/spreadsheets/.test(url);
    var label = asButton ? (google ? 'Full data in Google Sheets' : 'Full data') : (google ? 'this Google Sheet' : 'this file');
    return '<a class="vc-chartdata__sheetlink" href="' + esc(url) + '" target="_blank" rel="noopener">' + label + '</a>';
  }

  // One chart's worth of what the panel shows, from a Flourish visualisation.json.
  function chartFrom(v) {
    return {
      title: plain(v.state && v.state.layout && v.state.layout.title),
      tables: tablesFrom(v),
      sources: sourcesFrom(v),
      nDec: chartDecimals(v.state)
    };
  }

  // Where the JSON value that starts at t[i] ends. Skips over strings, so brackets
  // inside text don't count.
  function jsonEnd(t, i) {
    var depth = 0, inStr = false;
    for (var j = i; j < t.length; j++) {
      var c = t.charAt(j);
      if (inStr) {
        if (c === '\\') j++;
        else if (c === '"') inStr = false;
      } else if (c === '"') inStr = true;
      else if (c === '[' || c === '{') depth++;
      else if (c === ']' || c === '}') { if (--depth === 0) return j + 1; }
    }
    return -1;
  }
  // Read the JSON value at t[i]. Flourish writes dates as new Date(ms), which isn't JSON,
  // so those become {"__vcdate": ms} first. Returns [value, index just past it].
  function readJson(t, i) {
    var e = jsonEnd(t, i);
    if (e < 0) throw new Error('bad data');
    return [JSON.parse(t.slice(i, e).replace(/new Date\((-?\d+)\)/g, '{"__vcdate":$1}')), e];
  }

  // Dates in a column are shown as plainly as the column allows: 2019, 2019-03 or 2019-03-14.
  function dateColumn(vals) {
    var ds = vals.filter(function (x) { return x && typeof x === 'object' && '__vcdate' in x; })
      .map(function (x) { return new Date(x.__vcdate); });
    var yearOnly = ds.every(function (d) { return d.getUTCMonth() === 0 && d.getUTCDate() === 1; });
    var monthOnly = ds.every(function (d) { return d.getUTCDate() === 1; });
    return function (x) {
      if (!x || typeof x !== 'object' || !('__vcdate' in x)) return x;
      var iso = new Date(x.__vcdate).toISOString();
      return yearOnly ? iso.slice(0, 4) : monthOnly ? iso.slice(0, 7) : iso.slice(0, 10);
    };
  }

  // A story's embed page has, for each chart in it, its settings and the rows the chart
  // draws (already reduced to the columns it uses). Turn those into tables.
  function storyCharts(t) {
    var order = [], meta = {}, data = {}, m, re;
    re = /"visualisation_id":(\d+)/g;
    while ((m = re.exec(t))) if (order.indexOf(m[1]) < 0) order.push(m[1]);
    re = /new Flourish\.Visualisation\((\d+),\s*\d+,\s*/g;
    while ((m = re.exec(t))) {
      try { meta[m[1]] = readJson(t, re.lastIndex)[0]; } catch (e) {}
    }
    // The data block reads {123: {"data": (function(array, column_names, ...){...})([rows], {names}, ...)}}.
    re = /(\d+): \{(?=")|"((?:[^"\\]|\\.)*)": \(function\(array, column_names[^)]*\)\{[^}]*\}\)\(/g;
    var cur = null;
    while ((m = re.exec(t))) {
      if (m[1]) { cur = m[1]; continue; }
      try {
        var rows = readJson(t, re.lastIndex);
        var k = t.indexOf('{', rows[1]);
        var names = readJson(t, k);
        (data[cur] = data[cur] || []).push({ name: m[2], rows: rows[0], names: names[0] });
        re.lastIndex = names[1];
      } catch (e) {}
    }
    return order.map(function (id) {
      var o = meta[id] || {};
      var s = (o.settings && o.settings[o.template_id]) || {};
      function setting(name) {
        var hit = null;
        Object.keys(s).forEach(function (key) {
          if (hit === null && (key === name || key === 'layout.' + name)) hit = s[key];
        });
        return hit;
      }
      var sources = [];
      ['', '_2', '_3', '_4'].forEach(function (x) {
        var n = plain(setting('source_name' + x) || ''), u = setting('source_url' + x) || '';
        if (n || u) sources.push({ name: n || u, url: u });
      });
      var nDec = null;
      Object.keys(s).forEach(function (key) {
        if (nDec === null && /(^|\.)n_dec$/.test(key) && typeof s[key] === 'number') nDec = s[key];
      });
      return {
        title: plain(setting('title') || ''),
        subtitle: plain(setting('subtitle') || ''),
        sources: sources,
        nDec: nDec,
        tables: (data[id] || []).map(boundTable).filter(Boolean)
      };
    }).filter(function (c) { return c.tables.length; });
  }

  // Rows like {label: "FY 09", value: ["27%", "10%"]} plus their column names
  // {label: "Year", value: ["Any diagnosis", "Serious"]} become a plain table.
  function boundTable(sheet) {
    if (/geometry/i.test(sheet.name) || !sheet.rows.length) return null;
    var cols = [];
    Object.keys(sheet.names).forEach(function (key) {
      if (/geometry/i.test(key)) return;
      var n = sheet.names[key];
      if (Array.isArray(n)) n.forEach(function (h, j) { cols.push({ head: h, get: function (r) { return (r[key] || [])[j]; } }); });
      else cols.push({ head: n, get: function (r) { return r[key]; } });
    });
    cols = cols.map(function (c) {
      var vals = sheet.rows.map(c.get), fmt = dateColumn(vals);
      return { head: plain(c.head == null ? '' : c.head).replace(/\s+/g, ' ').trim(), vals: vals.map(function (x) {
        x = fmt(x);
        return x == null || typeof x === 'object' ? '' : plain(String(x)).trim();
      }) };
    }).filter(function (c) {
      if (/^geometry$/i.test(c.head)) return false;
      if (c.vals.some(function (x) { return x.length > 400; })) return false;
      return c.vals.some(function (x) { return x !== ''; });
    });
    if (!cols.length) return null;
    var rows = [cols.map(function (c) { return c.head; })];
    for (var i = 0; i < sheet.rows.length; i++) {
      var r = cols.map(function (c) { return c.vals[i]; });
      if (r.some(function (x) { return x !== ''; })) rows.push(r);
    }
    return rows.length > 1 ? { name: sheet.name, rows: rows } : null;
  }

  // Stories often build a chart up over several slides, a year or a series at a time.
  // Leave out any table whose every row is already in another table of the story.
  function dropBuildUps(charts) {
    var all = [];
    charts.forEach(function (c) { c.tables.forEach(function (t) { all.push(t); }); });
    function covers(big, small) {
      // The first column is the row label (years, places); its heading often differs
      // from slide to slide ("Year" on one, blank on the next), so it always lines up.
      var map = small.rows[0].map(function (h, c) { return c === 0 ? 0 : big.rows[0].indexOf(h); });
      if (map.some(function (j) { return j < 0; })) return false;
      // A blank cell in the smaller table matches anything: slides that reveal a line
      // a year at a time leave the later years blank.
      var byFirst = {};
      big.rows.slice(1).forEach(function (r) { (byFirst[r[map[0]]] = byFirst[r[map[0]]] || []).push(r); });
      return small.rows.slice(1).every(function (r) {
        return (byFirst[r[0]] || []).some(function (b) {
          return r.every(function (x, c) { return x === '' || b[map[c]] === x; });
        });
      });
    }
    var gone = all.map(function (a, i) {
      return all.some(function (b, j) { return j !== i && covers(b, a) && (!covers(a, b) || j < i); });
    });
    charts.forEach(function (c) {
      c.tables = c.tables.filter(function (t) { return !gone[all.indexOf(t)]; });
    });
    return charts.filter(function (c) { return c.tables.length; });
  }

  function tableHtml(t, shown) {
    var body = t.rows.slice(1);
    var numeric = t.rows[0].map(function (_, c) {
      var vals = body.map(function (r) { return r[c]; }).filter(function (x) { return x !== ''; });
      return vals.length && vals.every(isNum);
    });
    var hasHead = t.rows[0].some(function (h) { return String(h).trim() !== ''; });
    return '<div class="vc-chartdata__scroll" tabindex="0"><table>' + (hasHead ? '<thead><tr>' +
      t.rows[0].map(function (h, c) { return '<th scope="col"' + (numeric[c] ? ' class="n"' : '') + '>' + esc(h) + '</th>'; }).join('') +
      '</tr></thead>' : '') + '<tbody>' +
      body.map(function (r) {
        return '<tr>' + r.map(function (x, c) { return '<td' + (numeric[c] ? ' class="n"' : '') + '>' + esc(numeric[c] ? shown(x) : x) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
  }

  // charts: one entry for a single chart, several for a story.
  // Fetch a chart's (or story's) data once; the table and the download button share it.
  // Our own charts' chart-data.json, in the shape the panel uses:
  //   { "charts": [ { "key": "yearly", "title": "...", "subtitle": "...", "decimals": 1,
  //                   "tables": [ { "name": "...", "rows": [["Year", "Homes"], [1920, 31000]] } ],
  //                   "sources": [ { "name": "...", "url": "..." } ] } ] }
  // The first row of each table is the header. "key", "subtitle" and "decimals" are optional.
  // "key" can be a list, for a chart that is embedded alone and also as part of a set.
  // With a key (see describe), only the entries that carry it; otherwise all of them.
  function chartsFromFile(v, key) {
    var list = (v && v.charts) || [];
    if (key) list = list.filter(function (c) { return [].concat(c.key).indexOf(key) >= 0; });
    return list.map(function (c) {
      return {
        title: plain(c.title || ''),
        subtitle: plain(c.subtitle || ''),
        nDec: typeof c.decimals === 'number' ? c.decimals : null,
        tables: (c.tables || []).map(function (t) {
          return { name: plain(t.name || ''), rows: (t.rows || []).map(function (r) {
            return r.map(function (x) { return x == null ? '' : String(x); });
          }) };
        }).filter(function (t) { return t.rows.length > 1; }),
        sources: (c.sources || []).filter(function (s) { return s && s.name; })
          .map(function (s) { return { name: plain(s.name), url: s.url || '' }; })
      };
    }).filter(function (c) { return c.tables.length; });
  }

  function loadCharts(info) {
    if (info.local) return Promise.resolve(info.local);
    if (!info.loading) {
      info.loading = fetch(info.dataUrl).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return info.story ? r.text() : r.json();
      }).then(function (v) {
        var charts = info.story ? storyCharts(v) : [chartFrom(v)];
        if (charts.length > 1) charts = dropBuildUps(charts);
        return charts.filter(function (c) { return c.tables.length; });
      });
      info.loading.then(null, function () { info.loading = null; });   // let a retry fetch again
    }
    return info.loading;
  }

  // Everything the chart shows, as one CSV: [file name, text], or null if there's nothing.
  // A single table is a plain CSV. Several (a story, or a chart with more than one sheet)
  // go in one file, each under its title, with a blank line between, plus the source.
  function csvFile(charts) {
    var parts = [];
    charts.forEach(function (ch) {
      ch.tables.forEach(function (t) {
        var label = ch.tables.length > 1 ? (ch.title ? ch.title + ' \u2013 ' : '') + t.name : ch.title;
        parts.push({ label: label, rows: t.rows });
      });
    });
    if (!parts.length) return null;
    var name = slugify(charts[0].title) + '.csv';
    if (parts.length === 1) return [name, toCsv(parts[0].rows)];
    var src = [], seen = {};
    charts.forEach(function (ch) {
      ch.sources.forEach(function (s) { if (!seen[s.name]) { seen[s.name] = 1; src.push(s.name); } });
    });
    var text = parts.map(function (p) {
      return (p.label ? toCsv([[p.label]]) + '\r\n' : '') + toCsv(p.rows);
    }).join('\r\n\r\n');
    if (src.length) text += '\r\n\r\n' + toCsv([['Source: ' + src.join('; ')]]);
    return [name, text];
  }

  function renderData(panel, charts, info) {
    charts = charts.filter(function (c) { return c.tables.length; });
    if (!charts.length) {
      panel.innerHTML = '<div class="vc-chartdata__msg">' + (info.sheet
        ? 'The full data for this chart is in ' + sheetLink(info.sheet) + '.'
        : 'The data for this chart isn\u2019t available.') + '</div>';
      return;
    }
    var many = charts.length > 1;
    var rounded = false;
    var files = [];        // one CSV per table: [file name, rows]
    var html = '';
    charts.forEach(function (ch) {
      function shown(x) {
        var r = roundCell(x, ch.nDec);
        if (r !== x) rounded = true;
        return r;
      }
      // Two charts in a story can share a title; the subtitle tells them apart.
      var twin = many && ch.subtitle && charts.some(function (o) { return o !== ch && o.title === ch.title && o.subtitle !== ch.subtitle; });
      var head = esc(ch.title) + (twin ? '<div class="vc-chartdata__sub">' + esc(ch.subtitle) + '</div>' : '');
      if (many) {
        html += '<div class="vc-chartdata__head vc-chartdata__head--many"><span>' + head + '</span>' +
          ch.tables.map(function (t) {
            files.push([slugify(ch.title || 'chart-data') + (ch.tables.length > 1 ? '-' + slugify(t.name) : '') + '.csv', t.rows]);
            return '<a href="#" data-sheet="' + (files.length - 1) + '">Download CSV' + (ch.tables.length > 1 ? ' (' + esc(t.name) + ')' : '') + '</a>';
          }).join(' &nbsp; ') + '</div>';
      } else if (ch.title) {
        html += '<div class="vc-chartdata__head">' + head + '</div>';
      }
      ch.tables.forEach(function (t) {
        if (ch.tables.length > 1) html += '<div class="vc-chartdata__sheet">' + esc(t.name) + '</div>';
        html += tableHtml(t, shown);
        if (!many) files.push([slugify(ch.title) + (ch.tables.length > 1 ? '-' + slugify(t.name) : '') + '.csv', t.rows]);
      });
    });
    var src = [], seen = {};
    charts.forEach(function (ch) {
      ch.sources.forEach(function (s) {
        var key = s.name + '\u0001' + s.url;
        if (!seen[key]) { seen[key] = 1; src.push(s); }
      });
    });
    html += '<div class="vc-chartdata__foot"><span>' +
      (src.length ? 'Source: ' + src.map(function (s) {
        return s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a>' : esc(s.name);
      }).join('; ') : '') +
      (rounded ? '<br>Some values are rounded here; the CSV has them in full.' : '') + '</span><span>' +
      (many ? '' : charts[0].tables.map(function (t, ti) {
        return '<a href="#" data-sheet="' + ti + '">Download CSV' + (charts[0].tables.length > 1 ? ' (' + esc(t.name) + ')' : '') + '</a>';
      }).join(' &nbsp; ')) +
      (info.sheet ? (many ? '' : ' &nbsp; ') + sheetLink(info.sheet, true) : '') + '</span></div>';
    panel.innerHTML = html;
    Array.prototype.forEach.call(panel.querySelectorAll('a[data-sheet]'), function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var f = files[+a.getAttribute('data-sheet')];
        download(f[0], toCsv(f[1]));
      });
    });
  }

  var used = {};
  var found = document.querySelectorAll('.flourish-embed[data-src], iframe[src*="flo.uri.sh/"], iframe[src*=".github.io/"]');
  Array.prototype.forEach.call(found, function (el) {
    // Flourish's own script puts an iframe inside .flourish-embed; that one is the same chart.
    if (el.tagName === 'IFRAME' && el.closest('.flourish-embed')) return;
    if (el.closest('header, footer, .vc-charttools')) return;
    var info = describe(el);
    if (!info) return;

    // Hang the address on the whole chart block, including our own embed wrappers.
    var block = el.tagName === 'IFRAME'
      ? (el.closest('figure, .kg-card, [class*="vc-embed-"]:not([class*="__"])') || el)
      : el;
    if (block.hasAttribute('data-vc-chart')) return;

    var id = info.id;
    if (used[id]) { used[id] += 1; id = id + '-' + used[id]; } else { used[id] = 1; }
    if (!block.id) block.id = id; else id = block.id;
    block.setAttribute('data-vc-chart', '');
    if (/flourish/.test(info.source)) { addTools(block, id, info); return; }

    // Our own embeds (GitHub Pages) get the address above, so links to /<piece>/#chart-...
    // land on them, but buttons only if the chart opts in with a chart-data.json.
    // Most of our tools carry their own buttons and have no such file.
    if (!info.ours) return;
    fetch(info.ours).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (v) {
      var charts = chartsFromFile(v, info.key);
      if (!charts.length) return;
      info.local = charts;
      info.dataUrl = info.ours;
      info.view = info.source;
      // The embed snippet's own "Open full screen" link: "Open full size" replaces it.
      Array.prototype.forEach.call(block.querySelectorAll('a[href*=".github.io/"]'), function (a) {
        var p = a.closest('p');
        var rest = p ? p.cloneNode(true) : null;
        if (rest) Array.prototype.forEach.call(rest.querySelectorAll('a'), function (x) { x.remove(); });
        if (p && /^[\s,.;:|\u00b7\u2022\u00a0\u2013\u2014-]*$/.test(rest.textContent)) p.style.setProperty('display', 'none', 'important');
        else a.style.setProperty('display', 'none', 'important');
      });
      addTools(block, id, info);
    }, function () {});
  });

  function addTools(block, id, info) {

    // Many pieces already have a hand-made line under the chart: "View Chart, Download Data"
    // (Flourish page + a staff Google Sheet) or just "View Chart". When that line holds nothing
    // but those links, hide it and fold its links into the buttons below, so readers see one row.
    // A line with any other text in it is left alone, and the buttons go after it.
    var oldLine = null, after = block;
    var next = block.nextElementSibling;
    if (next && next.tagName === 'P' && next.querySelector('a[href*="public.flourish"]')) {
      var leftover = next.cloneNode(true);
      Array.prototype.forEach.call(leftover.querySelectorAll('a'), function (a) { a.remove(); });
      if (/^[\s,.;:|\u00b7\u2022\u00a0\u2013\u2014-]*$/.test(leftover.textContent)) oldLine = next;
      else after = next;
    }
    if (oldLine) {
      Array.prototype.forEach.call(oldLine.querySelectorAll('a[href]'), function (a) {
        if (/public\.flourish\.studio/.test(a.href)) { if (!info.view) info.view = a.href; }
        else if (!info.sheet) info.sheet = a.href;
      });
    }
    if (!info.view && /flourish/.test(info.source)) info.view = info.source;
    // Charts open on Flourish's full-window page (?full), not the page with Flourish's own header.
    var vm = /public\.flourish\.studio\/visualisation\/(\d+)/.exec(info.view || '');
    if (vm) info.view = 'https://public.flourish.studio/visualisation/' + vm[1] + '/?full';

    var row = document.createElement('div');
    row.className = 'vc-charttools';

    if (info.dataUrl) {
      var panelId = id + '-data';
      var dataBtn = document.createElement('button');
      dataBtn.type = 'button';
      dataBtn.setAttribute('aria-expanded', 'false');
      dataBtn.setAttribute('aria-controls', panelId);
      dataBtn.innerHTML = DATA_ICON + '<span>' + DATA_LABEL + '</span>';
      var panel = document.createElement('div');
      panel.className = 'vc-chartdata';
      panel.id = panelId;
      panel.hidden = true;
      var loaded = false;
      dataBtn.addEventListener('click', function () {
        var open = panel.hidden;
        panel.hidden = !open;
        dataBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        dataBtn.querySelector('span').textContent = open ? DATA_HIDE : DATA_LABEL;
        if (!open || loaded) return;
        loaded = true;
        panel.innerHTML = '<div class="vc-chartdata__msg">Loading\u2026</div>';
        loadCharts(info).then(function (charts) {
          renderData(panel, charts, info);
        }, function () {
          loaded = false;
          panel.innerHTML = '<div class="vc-chartdata__msg">The data for this chart couldn\u2019t be loaded. Try again in a moment' +
            (info.sheet ? ', or open ' + sheetLink(info.sheet) : '') + '.</div>';
        });
      });
      row.appendChild(dataBtn);

      // One click to a CSV, without opening the table. If the data can't be had,
      // open the panel instead, which says why and offers the staff spreadsheet if there is one.
      var dlBtn = document.createElement('button');
      dlBtn.type = 'button';
      dlBtn.title = 'Save the numbers behind this chart as a CSV file (opens in Excel, Numbers or Google Sheets)';
      dlBtn.innerHTML = DL_ICON + '<span aria-live="polite">' + DL_LABEL + '</span>';
      var dlSpan = dlBtn.querySelector('span'), busy = false;
      dlBtn.addEventListener('click', function () {
        if (busy) return;
        busy = true;
        dlSpan.textContent = 'Preparing\u2026';
        function showPanel() { if (panel.hidden) dataBtn.click(); }
        loadCharts(info).then(function (charts) {
          busy = false;
          dlSpan.textContent = DL_LABEL;
          var file = csvFile(charts);
          if (file) download(file[0], file[1]); else showPanel();
        }, function () {
          busy = false;
          dlSpan.textContent = DL_LABEL;
          showPanel();
        });
      });
      row.appendChild(dlBtn);
    }

    if (info.view) {
      var full = document.createElement('a');
      full.className = 'vc-tool';
      full.href = info.view;
      full.target = '_blank';
      full.rel = 'noopener';
      full.innerHTML = FULL_ICON + '<span>' + FULL_LABEL + '</span>';
      row.appendChild(full);
    }

    var linkBtn = document.createElement('button');
    linkBtn.type = 'button';
    linkBtn.title = 'Copy a link that goes straight to this chart';
    linkBtn.innerHTML = LINK_ICON + '<span aria-live="polite">' + LINK_LABEL + '</span>';
    var span = linkBtn.querySelector('span');
    var timer;
    linkBtn.addEventListener('click', function (e) {
      var staff = e.altKey;
      var url = pageUrl() + '#' + id;
      var text = staff ? info.source : url;
      if (!staff) {
        try { history.replaceState(null, '', location.origin + location.pathname + location.search + '#' + id); } catch (err) {}
      }
      copy(text).then(function (ok) {
        span.textContent = ok ? (staff ? 'Source link copied' : 'Link copied') : 'Copy the link from the address bar';
        clearTimeout(timer);
        timer = setTimeout(function () { span.textContent = LINK_LABEL; }, 2200);
      });
    });
    row.appendChild(linkBtn);
    if (info.dataUrl) row.appendChild(panel);

    // Measure the space the page had before the next paragraph, then put the buttons in.
    var last = oldLine || after;
    // The next thing the reader sees. Skip what isn't laid out (a <script> after an embed,
    // hidden elements): those report a position of 0, which once added 10,000px of space.
    var follower = last.nextElementSibling;
    while (follower && (/^(SCRIPT|STYLE|TEMPLATE|LINK|META)$/.test(follower.tagName) || !follower.getClientRects().length)) {
      follower = follower.nextElementSibling;
    }
    var below = follower ? follower.getBoundingClientRect().top - last.getBoundingClientRect().bottom : 0;
    if (oldLine) {
      oldLine.style.setProperty('display', 'none', 'important');
      oldLine.setAttribute('data-vc-merged', '');
    }
    last.parentNode.insertBefore(row, last.nextSibling);
    tighten(after, row, follower, below);
  }

  // Pages put their own space under charts (a gap between items on /data/, a bottom margin
  // on older pieces). Measure what's really there and pull the buttons up close to the chart,
  // then keep the space before the next paragraph what it was before the buttons arrived.
  function tighten(above, row, follower, below) {
    if (!above.offsetParent && getComputedStyle(above).position !== 'fixed') return;   // not laid out
    function set(prop, delta) {
      var cur = parseFloat(getComputedStyle(row)[prop === 'margin-top' ? 'marginTop' : 'marginBottom']) || 0;
      row.style.setProperty(prop, (cur + delta) + 'px', 'important');
    }
    for (var k = 0; k < 2; k++) {
      var gap = row.getBoundingClientRect().top - above.getBoundingClientRect().bottom;
      if (Math.abs(gap - 6) > 1) set('margin-top', 6 - gap);
    }
    if (!follower || !follower.getClientRects().length) return;
    var want = Math.max(18, Math.min(200, below));
    for (var j = 0; j < 2; j++) {
      var now = follower.getBoundingClientRect().top - row.getBoundingClientRect().bottom;
      if (Math.abs(now - want) > 1) set('margin-bottom', want - now);
    }
  }

  // Opening a link to a chart: scroll to it, and keep it in place while the charts above it
  // finish loading and change height. Stop as soon as the reader scrolls on their own.
  // How much of the top of the screen is covered by bars that stay put (the site header,
  // the jump-link bar on /data/). Only full-width, short bars count, not sticky sidebars.
  var pinned = null;
  function findPinned() {
    pinned = [];
    var all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var p = getComputedStyle(all[i]).position;
      if (p === 'fixed' || p === 'sticky') pinned.push(all[i]);
    }
  }
  function headerOffset() {
    if (!pinned) findPinned();
    var bottom = 0;
    pinned.forEach(function (el) {
      var cs = getComputedStyle(el), r = el.getBoundingClientRect();
      if (cs.display === 'none' || cs.visibility === 'hidden' || r.height === 0) return;
      if (r.width < window.innerWidth * 0.5 || r.height > window.innerHeight * 0.3) return;
      var stuck = cs.position === 'fixed' || Math.abs(r.top - (parseFloat(cs.top) || 0)) < 2;
      if (stuck && r.top < window.innerHeight * 0.3 && r.bottom > bottom) bottom = r.bottom;
    });
    return bottom;
  }
  var watching = null;
  function goToHash() {
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    if (!id) return;
    var target = document.getElementById(id);
    if (!target || !target.hasAttribute('data-vc-chart')) return;
    if (watching) watching();
    var stopped = false;
    function jump(y) {
      // "instant" overrides the theme's smooth scrolling, which would otherwise restart
      // every time the page shifts and never arrive.
      try { window.scrollTo({ top: Math.max(0, y), left: 0, behavior: 'instant' }); }
      catch (e) { window.scrollTo(0, Math.max(0, y)); }
    }
    function place() {
      if (stopped) return;
      // Twice: sticky bars only stick once the page has scrolled, so measure them after.
      for (var k = 0; k < 2; k++) {
        jump(target.getBoundingClientRect().top + window.pageYOffset - headerOffset() - 20);
      }
    }
    var ro = window.ResizeObserver ? new ResizeObserver(place) : null;
    var events = ['wheel', 'touchstart', 'keydown', 'mousedown'];
    function stop() {
      stopped = true;
      if (ro) ro.disconnect();
      events.forEach(function (ev) { window.removeEventListener(ev, stop, true); });
      watching = null;
    }
    watching = stop;
    events.forEach(function (ev) { window.addEventListener(ev, stop, { capture: true, passive: true }); });
    place();
    if (ro) ro.observe(document.body);
    window.addEventListener('load', place, { once: true });
    setTimeout(stop, 10000);
    target.classList.remove('vc-chart-flash');
    void target.offsetWidth;
    target.classList.add('vc-chart-flash');
  }
  window.addEventListener('hashchange', goToHash);
  goToHash();
})();
