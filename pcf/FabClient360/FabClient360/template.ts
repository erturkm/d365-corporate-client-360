// AUTO-GENERATED. Run `node scripts/gen-template.js` after editing template.html
export const TEMPLATE_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>ADNOC · Client 360 · FAB</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{
  --navy:#002347; --navy-deep:#001A33; --navy-mid:#003366;
  --red:#E4002B; --red-deep:#B40024;
  --gold:#0073B7; --gold-soft:#7BB8E0;
  --page:#F4F5F7; --surface:#FFFFFF;
  --text:#201F1E; --muted:#605E5C;
  --line:#E5E7EB; --line-soft:#EEF0F3;
  --success:#107C10; --success-bg:#E6F4EA;
  --warn-fg:#92400E; --warn-bg:#FEF3C7; --warn:#B87F1A;
  --danger:#A4262C; --danger-bg:#FDECEA;
  --sec-text:#002f6c; --sec-muted:rgba(0,47,108,.62);
  --sans:'Manrope',system-ui,-apple-system,Segoe UI,sans-serif;
  --serif:'Fraunces',Georgia,serif;
  --mono:'JetBrains Mono',ui-monospace,Menlo,monospace;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0;background:var(--page);color:var(--text);font-family:var(--sans);font-size:14px;line-height:1.45;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.wrap{max-width:1760px;margin:0 auto;padding:18px 32px 64px}

/* TOP TAB BAR */
.topbar{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);padding:2px 0 0;margin-bottom:6px;font-size:12px}
.brand{display:flex;align-items:center;gap:10px}
.brand .logo{width:28px;height:28px;border-radius:6px;background:linear-gradient(135deg,var(--navy),var(--navy-mid));display:grid;place-items:center;color:#fff;font-weight:800;font-family:var(--serif);font-size:14px}
.brand .b1{font-weight:800;letter-spacing:.04em;color:var(--navy)}
.brand .b2{color:var(--muted);font-size:12px}
.tabs{display:flex;gap:2px}
.tab{padding:5px 12px;border-radius:999px;font-weight:600;font-size:11.5px;color:var(--muted);border:1px solid transparent;cursor:pointer;letter-spacing:.01em;transition:.15s}
.tab:hover{color:var(--navy);background:#F2F6FA}
.tab.active{color:#fff;background:var(--navy);border-color:var(--navy)}

/* slick topbar */
.topbar.slick{display:flex;align-items:center;justify-content:space-between;border-bottom:none;padding:0;margin-bottom:6px;height:30px;background:transparent}
.topright{display:flex;align-items:center;gap:8px}
.live-pill{display:inline-flex;align-items:center;gap:5px;font-size:10px;color:var(--muted);letter-spacing:.08em;font-weight:600;text-transform:uppercase}
.collapse-btn{width:24px;height:24px;border-radius:6px;background:#F2F6FA;border:1px solid var(--line);color:var(--navy);cursor:pointer;font-size:12px;line-height:1;display:grid;place-items:center;transition:.15s}
.collapse-btn:hover{background:var(--navy);color:#fff;border-color:var(--navy);transform:translateY(-1px);box-shadow:0 3px 8px rgba(0,35,71,.18)}
.tab:hover{color:var(--navy)}
.topright{display:flex;align-items:center;gap:10px;color:var(--muted);font-size:12px}
.dot-live{width:8px;height:8px;border-radius:50%;background:var(--success);box-shadow:0 0 0 3px rgba(16,124,16,.18);display:inline-block;margin-right:6px;animation:pulse 1.8s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(16,124,16,.4)}70%{box-shadow:0 0 0 6px rgba(16,124,16,0)}100%{box-shadow:0 0 0 0 rgba(16,124,16,0)}}

/* metrics group: visually unify relationship + financial KPIs */
.metrics-group{background:linear-gradient(180deg,#F7F9FC,transparent 60%);border:1px solid var(--line-soft);border-radius:12px;padding:8px}
.metrics-group .grid{margin-top:0}
.metrics-group .grid + .grid{margin-top:6px}

/* HERO */
.hero{background:linear-gradient(120deg,var(--navy) 0%,var(--navy-mid) 100%);color:#fff;border-radius:10px;padding:8px 14px;box-shadow:0 6px 18px rgba(0,35,71,.12);position:relative;overflow:hidden}
.hero::after{content:"";position:absolute;right:-80px;top:-80px;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(200,168,75,.18),transparent 60%)}
.hero-row{display:flex;align-items:center;gap:14px;position:relative;z-index:1}
.hero-tile{width:34px;height:34px;border-radius:8px;background:linear-gradient(135deg,var(--gold),#004E80);display:grid;place-items:center;color:var(--navy-deep);font-family:var(--serif);font-weight:700;font-size:15px;flex:0 0 auto}
.hero-name{font-family:var(--serif);font-weight:700;font-size:20px;line-height:1.1;margin:0;letter-spacing:-.01em}
.pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.pill-gold{background:rgba(0,115,183,.18);color:var(--gold-soft);border:1px solid rgba(0,115,183,.5)}
.pill-gold-solid{background:var(--gold);color:var(--navy-deep)}
.pill-green{background:var(--success-bg);color:var(--success)}
.pill-amber{background:var(--warn-bg);color:var(--warn-fg)}
.pill-red{background:var(--danger-bg);color:var(--danger)}
.pill-navy{background:rgba(0,35,71,.08);color:var(--navy)}
.hero-sub{color:rgba(255,255,255,.78);font-size:11px;margin-top:2px;line-height:1.3}
.hero-sub .sep{opacity:.5;padding:0 6px}
.hero-strip{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-top:6px;border-top:1px solid rgba(255,255,255,.12);padding-top:5px;position:relative;z-index:1}
.hero-strip .cell{padding:0 10px;border-right:1px solid rgba(255,255,255,.1)}
.hero-strip .cell:first-child{padding-left:0}
.hero-strip .cell:last-child{border-right:none}
.hero-strip .lbl{font-size:8.5px;letter-spacing:.1em;color:var(--gold-soft);font-weight:700;text-transform:uppercase;margin-bottom:1px}
.hero-strip .val{font-family:var(--serif);font-size:14px;font-weight:600;color:#fff}
.hero-strip .sub{font-size:9.5px;color:rgba(255,255,255,.7);margin-top:1px}

/* hero chips & right tiles */
.hero-chip{display:inline-flex;align-items:center;padding:2px 8px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:10px;font-weight:600;letter-spacing:.02em}
.hero-tiles{display:flex;gap:8px;flex:0 0 auto;align-items:flex-start}
.hero-mini{background:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.18);border-radius:6px;padding:4px 8px;min-width:78px;backdrop-filter:blur(4px)}
.hero-mini .lbl{font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.72);font-weight:700}
.hero-mini .val{font-family:var(--serif);font-size:22px;font-weight:700;color:#fff;margin-top:2px;line-height:1.1}
.hero-mini .sub{font-size:10.5px;margin-top:4px;font-weight:600}

/* relationship KPI cards (with bottom progress bar) */
.rkpi{display:flex;flex-direction:column;gap:2px;padding:7px 10px}
.rkpi .top{display:flex;justify-content:space-between;align-items:baseline}
.rkpi .lbl{font-size:10.5px;letter-spacing:.16em;color:var(--muted);font-weight:700;text-transform:uppercase}
.rkpi .big{font-family:var(--serif);font-size:17px;font-weight:600;color:var(--navy);letter-spacing:-.01em;line-height:1;margin:0}
.rkpi .big .ccy{font-size:14px;color:var(--muted);font-family:var(--sans);font-weight:600;margin-right:4px;vertical-align:6px}
.rkpi .sub{color:var(--muted);font-size:10px;margin-bottom:4px}
.rkpi .progress{height:6px;border-radius:999px;background:var(--line-soft);overflow:hidden}
.rkpi .progress > i{display:block;height:100%;background:linear-gradient(90deg,var(--navy),var(--gold));border-radius:999px}

/* company snapshot */
.snap-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px dashed var(--line-soft);font-size:12.5px}
.snap-row:last-of-type{border-bottom:none}
.snap-row .k{color:var(--muted)}
.snap-row .v{color:var(--navy);font-weight:700}

/* product footprint tiles */
.prod-tile{background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px 14px;cursor:pointer;transition:transform .15s,box-shadow .15s}
.prod-tile:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(0,35,71,.08)}
.prod-tile .lbl{font-size:11px;font-weight:700;color:var(--navy);letter-spacing:.02em}
.prod-tile .big{font-family:var(--serif);font-size:22px;color:var(--navy);font-weight:600;margin:4px 0 2px}
.prod-tile .sub{font-size:11px;color:var(--muted);margin-bottom:8px}
.prod-tile .bar{height:5px}

/* key indicator rail */
.kir{padding:10px 0;border-bottom:1px dashed var(--line-soft)}
.kir:last-of-type{border-bottom:none}
.kir .lbl{font-size:10.5px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase}
.kir .row1{display:flex;justify-content:space-between;align-items:baseline;margin-top:2px}
.kir .v{font-family:var(--serif);font-size:20px;font-weight:700;color:var(--navy);line-height:1}
.kir .arrow{font-size:11px;font-weight:700}
.kir .sub{font-size:11px;color:var(--muted);margin-top:3px}
.kir.good .v{color:var(--success)}
.kir.amber .v{color:var(--warn-fg)}

/* notifications list */
.notif{display:flex;gap:10px;padding:10px 0;border-bottom:1px dashed var(--line-soft);align-items:flex-start}
.notif:last-of-type{border-bottom:none}
.notif .ico{width:28px;height:28px;border-radius:7px;display:grid;place-items:center;flex:0 0 auto;font-size:13px;color:#fff}
.notif .body .t{font-weight:700;color:var(--navy);font-size:12.5px}
.notif .body .s{font-size:11.5px;color:var(--muted);margin-top:2px}

/* authorised callers */
.caller{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px dashed var(--line-soft);font-size:12.5px}
.caller:last-of-type{border-bottom:none}
.caller .nm{color:var(--navy);font-weight:600}
.caller .ro{color:var(--muted);text-transform:uppercase;letter-spacing:.08em;font-size:10.5px;font-weight:700}

/* CARDS */
.grid{display:grid;gap:14px}
.g-4{grid-template-columns:repeat(4,1fr)}
.g-3{grid-template-columns:repeat(3,1fr)}
.g-2{grid-template-columns:repeat(2,1fr)}
.g-2-1{grid-template-columns:2fr 1fr}
.g-1-2{grid-template-columns:1fr 2fr}
.mt-14{margin-top:14px}
.mt-18{margin-top:18px}
.mt-22{margin-top:22px}

.card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 18px;box-shadow:0 1px 2px rgba(16,24,40,.04)}
.card h3.section{margin:0;display:flex;align-items:center;gap:10px}
.section-ico{width:26px;height:26px;border-radius:6px;background:rgba(0,35,71,.08);color:var(--navy);display:grid;place-items:center;font-size:13px;font-weight:800}
.section-title{font-size:12.5px;letter-spacing:.14em;color:var(--navy);font-weight:800;text-transform:uppercase}
.section-sub{font-style:italic;color:var(--muted);font-size:11.5px;margin-left:6px;font-weight:500}
.section-right{margin-left:auto;display:flex;gap:8px;align-items:center}

/* KPI cards */
.kpi{display:flex;flex-direction:column;gap:2px;padding:7px 10px}
.kpi .top{display:flex;align-items:center;justify-content:space-between}
.kpi .lbl{font-size:10.5px;letter-spacing:.16em;color:var(--muted);font-weight:700;text-transform:uppercase}
.kpi .trend{font-size:11px;font-weight:700}
.trend-up{color:var(--success)}
.trend-down{color:var(--danger)}
.kpi .big{font-family:var(--serif);font-size:17px;font-weight:600;color:var(--navy);letter-spacing:-.01em;line-height:1}
.kpi .big .ccy{font-size:14px;color:var(--muted);font-family:var(--sans);font-weight:600;margin-right:4px;vertical-align:6px}
.kpi .spark{height:34px;margin-top:6px}
.kpi .foot{color:var(--muted);font-size:10.5px;line-height:1.3}

/* generic key/value */
.kv{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px dashed var(--line-soft)}
.kv:last-child{border-bottom:none}
.kv .k{color:var(--muted);font-size:12.5px}
.kv .v{color:var(--text);font-weight:600;font-size:13px}
.kv .v.mono{font-family:var(--mono);font-size:12.5px}

/* progress bar */
.bar{height:8px;border-radius:999px;background:var(--line-soft);overflow:hidden}
.bar > i{display:block;height:100%;background:var(--navy);border-radius:999px}
.bar.gold > i{background:var(--gold)}
.bar.red > i{background:var(--red)}
.bar.green > i{background:var(--success)}

/* facility row */
.facility{display:grid;grid-template-columns:40px 1fr auto 100px auto auto 18px;gap:12px;align-items:center;padding:10px 6px;border-top:1px solid var(--line-soft);cursor:pointer;border-radius:6px;transition:background .15s}
.facility:hover{background:#FAFBFD}
.facility .miniutil{display:flex;flex-direction:column;gap:3px;min-width:90px}
.facility .miniutil .bar{height:4px;background:#EEF0F3;border-radius:3px;overflow:hidden}
.facility .miniutil .bar i{display:block;height:100%;background:linear-gradient(90deg,var(--navy),var(--gold));border-radius:3px}
.facility .miniutil .bar.red i{background:linear-gradient(90deg,var(--red),#ff5d7f)}
.facility .miniutil .label{font-size:10px;color:var(--muted);font-weight:600;letter-spacing:.04em}
.facility:first-of-type{border-top:none}
.tag{width:38px;height:38px;border-radius:8px;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;font-size:11px;letter-spacing:.06em}
.tag.tl{background:var(--navy)}
.tag.rcf{background:var(--navy-mid)}
.tag.lc{background:var(--gold);color:var(--navy-deep)}
.tag.lg{background:var(--gold-soft);color:var(--navy-deep)}
.tag.nbd{background:#1f3a93}
.tag.hsbc{background:#db0011}
.tag.scb{background:#0473ea}
.tag.citi{background:#003b70}
.tag.oth{background:#5b6878}
.fac-name{font-weight:700;color:var(--navy);font-size:13.5px}
.fac-sub{color:var(--muted);font-size:11.5px;margin-top:2px}
.tag-pill{font-size:10px;font-weight:700;letter-spacing:.1em;padding:3px 8px;border-radius:6px;text-transform:uppercase}
.tag-funded{background:var(--success-bg);color:var(--success)}
.tag-nonfunded{background:rgba(0,47,108,.08);color:var(--navy)}
.amt{font-family:var(--mono);font-weight:600;color:var(--navy);font-size:13.5px;text-align:right;min-width:90px}
.amt small{display:block;font-family:var(--sans);color:var(--muted);font-weight:500;font-size:11px;margin-top:2px}
.util{font-family:var(--serif);font-size:18px;font-weight:600;color:var(--navy);text-align:right;min-width:70px}
.chev{color:var(--muted);text-align:right}

/* news ticker */
.ticker{background:var(--navy-deep);color:#fff;border-radius:10px;display:flex;align-items:stretch;gap:0;overflow:hidden;font-size:12.5px;position:relative}
.ticker .brk{background:var(--red);color:#fff;padding:8px 14px;font-weight:800;letter-spacing:.1em;font-size:11px;flex:0 0 auto;display:flex;align-items:center;z-index:2;box-shadow:6px 0 10px rgba(0,0,0,.25);white-space:nowrap}
.ticker .scroll-wrap{flex:1;overflow:hidden;position:relative;display:flex;align-items:center}
.ticker .scroll-wrap::after{content:"";position:absolute;right:0;top:0;bottom:0;width:60px;background:linear-gradient(90deg,transparent,var(--navy-deep));pointer-events:none;z-index:1}
.ticker .scroll{display:inline-flex;gap:28px;padding:8px 14px;white-space:nowrap;animation:slide 38s linear infinite;will-change:transform}
.ticker:hover .scroll{animation-play-state:paused}
.ticker .scroll span{display:inline-flex;gap:8px;align-items:center}
.ticker .src{font-weight:800;letter-spacing:.08em;font-size:11px;padding:1px 6px;border-radius:4px}
.src-bbg{background:#ff8a00;color:#000}
.src-reu{background:#fa6400;color:#fff}
.src-snp{background:#cc0000;color:#fff}
.src-ft{background:#fff1e5;color:#0c3a6e}
.src-adx{background:#fff;color:var(--navy)}
@keyframes slide{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

/* Hero-embedded ticker (inside navy banner) */
.hero-ticker{display:flex;align-items:stretch;margin-top:6px;border-top:1px solid rgba(255,255,255,.12);padding-top:4px;position:relative;z-index:1;font-size:11px;color:#fff}
.hero-ticker .brk{background:var(--red);color:#fff;padding:6px 12px;font-weight:800;letter-spacing:.1em;font-size:10.5px;flex:0 0 auto;display:flex;align-items:center;border-radius:6px;box-shadow:6px 0 12px rgba(0,0,0,.25);white-space:nowrap;z-index:2}
.hero-ticker .scroll-wrap{flex:1;overflow:hidden;position:relative;display:flex;align-items:center;margin-left:12px}
.hero-ticker .scroll-wrap::after{content:"";position:absolute;right:0;top:0;bottom:0;width:60px;background:linear-gradient(90deg,transparent,var(--navy-mid));pointer-events:none;z-index:1}
.hero-ticker .scroll{display:inline-flex;gap:28px;white-space:nowrap;animation:slide 38s linear infinite;will-change:transform}
.hero-ticker:hover .scroll{animation-play-state:paused}
.hero-ticker .scroll span{display:inline-flex;gap:8px;align-items:center;color:rgba(255,255,255,.88)}

/* news item */
.news-list{display:flex;flex-direction:column}
.news-item{display:grid;grid-template-columns:1fr 4px;gap:14px;padding:12px 0;border-top:1px solid var(--line-soft)}
.news-item:first-of-type{border-top:none}
.news-meta{display:flex;gap:10px;align-items:center;color:var(--muted);font-size:11px;text-transform:uppercase;letter-spacing:.08em;font-weight:700;margin-bottom:4px}
.news-head{color:var(--navy);font-weight:700;font-size:14px;line-height:1.35}
.news-line{color:var(--muted);font-size:12.5px;margin-top:3px}
.news-bar{border-radius:3px}
.bar-green{background:var(--success)}
.bar-red{background:var(--red)}
.bar-gold{background:var(--gold)}
.bar-navy{background:var(--navy)}

/* donut */
.donut-wrap{display:flex;align-items:center;gap:18px}
.donut{position:relative;width:160px;height:160px;flex:0 0 auto}
.donut svg{transform:rotate(-90deg)}
.donut .center{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.donut .center .pct{font-family:var(--serif);font-size:22px;color:var(--navy);font-weight:700;line-height:1}
.donut .center .lbl{font-size:10px;letter-spacing:.14em;color:var(--muted);text-transform:uppercase;margin-top:4px;font-weight:700}
.legend{display:flex;flex-direction:column;gap:10px;flex:1}
.legend .row{display:flex;align-items:center;gap:10px;font-size:12.5px}
.legend .sw{width:10px;height:10px;border-radius:3px}
.legend .lab{flex:1;color:var(--text)}
.legend .num{font-family:var(--mono);color:var(--navy);font-weight:600;font-size:12.5px}

/* sentiment bar */
.sentiment{height:8px;border-radius:999px;background:linear-gradient(90deg,#e35d6a 0%,#f5c451 50%,#3aa55c 100%);position:relative;margin:8px 0 4px}
.sentiment::after{content:"";position:absolute;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid var(--navy);top:50%;transform:translate(-50%,-50%);left:92%}
.sentiment-row{display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.1em;font-weight:700}

/* deal parameters */
.params-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:12px}
.param{background:#FAFBFD;border:1px solid var(--line-soft);border-radius:10px;padding:12px 14px}
.param .lbl{font-size:10.5px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase}
.param .val{font-family:var(--serif);font-size:18px;color:var(--navy);font-weight:600;margin-top:4px}
.param input{width:100%;border:none;background:transparent;font:inherit;color:inherit;padding:0;outline:none}
.params-foot{display:flex;justify-content:space-between;align-items:center;margin-top:14px;padding-top:12px;border-top:1px dashed var(--line-soft);color:var(--muted);font-size:12.5px}
.btn{padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:#fff;color:var(--navy);font-weight:700;font-size:12px;cursor:pointer}
.btn.primary{background:var(--navy);color:#fff;border-color:var(--navy)}
.btn.primary:hover{background:var(--navy-mid)}

/* tab content */
.tabpane{display:none}
.tabpane.active{display:block}

/* narrative */
.narrative{background:#EEF6FC;border:1px dashed var(--gold);border-radius:10px;padding:12px 14px;color:#0a2a44;font-size:13px;line-height:1.5;margin-top:12px}
.narrative b{color:var(--navy)}

/* maturity rows */
.matur-row{display:grid;grid-template-columns:80px 1fr 120px 140px;gap:14px;align-items:center;padding:10px 0;border-top:1px solid var(--line-soft);font-size:12.5px}
.matur-row:first-of-type{border-top:none}
.matur-row .bucket{font-weight:700;color:var(--navy)}
.matur-row .v{font-family:var(--mono);text-align:right;color:var(--navy);font-weight:600}
.matur-row .pct{color:var(--muted);text-align:right;font-size:12px}

/* utilisation list */
.util-row{display:grid;grid-template-columns:60px 1fr 60px;gap:12px;align-items:center;padding:8px 0}
.util-row .name{font-weight:700;color:var(--navy);font-size:12px}
.util-row .pct{font-family:var(--mono);color:var(--navy);font-weight:700;font-size:13px;text-align:right}

/* events list */
.event-row{display:grid;grid-template-columns:90px 1fr auto;gap:14px;padding:10px 0;border-top:1px solid var(--line-soft);align-items:center;font-size:12.5px}
.event-row:first-of-type{border-top:none}
.event-row .when{font-weight:800;color:var(--navy);font-family:var(--mono);font-size:12px}
.event-row .what{color:var(--text)}
.event-row .amt{font-family:var(--mono);color:var(--navy);font-weight:700}

/* deposit row */
.dep-row{display:grid;grid-template-columns:1fr 110px 100px 100px 110px;gap:10px;align-items:center;padding:9px 6px;border-top:1px solid var(--line-soft);font-size:12.5px;border-radius:6px;transition:background .15s}
.dep-row:hover{background:#FAFBFD}
.dep-row:first-of-type{border-top:none;color:var(--muted);font-weight:700;font-size:10.5px;text-transform:uppercase;letter-spacing:.1em}
.dep-row.selected{background:#EEF6FC;border-radius:8px;padding-left:8px;padding-right:8px;border-top:1px solid var(--gold)}
.dep-row .acct{font-family:var(--mono);font-size:12px;color:var(--muted)}
.dep-name{font-weight:700;color:var(--navy)}
.dep-row .v{font-family:var(--mono);color:var(--navy);font-weight:600;text-align:right}

/* utility */
.row{display:flex;align-items:center;gap:10px}
.muted{color:var(--muted)}
.right{text-align:right}
.space{flex:1}
.divider{height:1px;background:var(--line-soft);margin:10px 0}
.mini-pill{font-size:10.5px;letter-spacing:.1em;padding:2px 8px;border-radius:999px;text-transform:uppercase;font-weight:700}
.flex{display:flex;gap:8px;align-items:center}
/* expandable details */
.facility, .dep-row:not(:first-of-type){transition:background .15s ease}
.facility:hover, .dep-row:not(:first-of-type):hover{background:#FAFBFD}
.facility .chev{transition:transform .2s ease;font-size:18px}
.facility.open .chev{transform:rotate(90deg);color:var(--navy)}
.details{display:none;background:#FAFBFD;border-left:3px solid var(--gold);border-radius:0 8px 8px 0;margin:4px 0 10px;padding:14px 16px;animation:fadeIn .25s ease}
.details.open{display:block}
.details-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.details .lbl{font-size:10px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase;margin-bottom:2px}
.details .val{font-family:var(--mono);font-size:12.5px;color:var(--navy);font-weight:600}
.details .note{margin-top:10px;font-size:12px;color:var(--muted);font-style:italic;border-top:1px dashed var(--line);padding-top:8px}
@keyframes fadeIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}

/* KPI interactivity */
.card.kpi{transition:transform .18s ease, box-shadow .18s ease;cursor:default}
.card.kpi:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,35,71,.10)}
.kpi .spark{position:relative;overflow:visible}
.kpi .spark polyline{transition:stroke-width .15s}
.kpi:hover .spark polyline{stroke-width:2.4}
.kpi .spark polygon{opacity:.18}
.spark-dot{opacity:0;pointer-events:none;transition:opacity .12s}
.kpi:hover .spark-dot{opacity:1}
.spark-tip{position:absolute;background:var(--navy);color:#fff;padding:3px 7px;border-radius:4px;font-family:var(--mono);font-size:10.5px;font-weight:600;pointer-events:none;opacity:0;transition:opacity .12s;white-space:nowrap;transform:translate(-50%,-110%)}
.kpi:hover .spark-tip{opacity:1}
</style>
</head>
<body>
<div class="wrap">

<!-- TOP BAR -->
<div class="topbar slick">
  <div class="tabs">
    <div class="tab active" data-tab="overview">360° Overview</div>
    <div class="tab" data-tab="facilities">Facilities</div>
    <div class="tab" data-tab="liabilities">Liabilities</div>
  </div>
  <div class="topright">
    <span class="live-pill"><span class="dot-live"></span>LIVE · 14:25 GST</span>
    <button class="collapse-btn" title="Collapse form header" onclick="collapseFormHeader(event)" aria-label="Collapse form header">▴</button>
  </div>
</div>

<!-- ===================== OVERVIEW TAB ===================== -->
<div class="tabpane active" id="tab-overview">

<!-- HERO -->
<div class="hero">
  <div class="hero-row">
    <div class="hero-tile">A</div>
    <div style="flex:1">
      <div class="row" style="gap:14px;flex-wrap:wrap">
        <h1 class="hero-name">ADNOC</h1>
        <span class="pill pill-gold">TIER-1 RELATIONSHIP</span>
      </div>
      <div class="hero-sub">
        <b style="color:#fff">Rand Al Rashidi</b> <span class="sep">·</span> Super CIF FAB-CIF-77432 <span class="sep">·</span> Energy / Petrochem <span class="sep">·</span> Abu Dhabi <span class="sep">·</span> UBO: UAE Gov 60.2% <span class="sep">·</span> Aa2 Moody's <span class="sep">·</span> Rev AED 142B
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:6px">
        <span class="hero-chip">Energy</span>
        <span class="hero-chip">UAE · Abu Dhabi</span>
        <span class="hero-chip">Strategic NBO</span>
        <span class="hero-chip" style="background:rgba(200,168,75,.22);color:#E6CE85;border-color:rgba(200,168,75,.5)">★ Sovereign Linkage</span>
      </div>
    </div>
    <div class="hero-tiles">
      <div class="hero-mini"><div class="lbl">RAROC</div><div class="val">22.4%</div><div class="sub" style="color:#7dd4a4">▲ above target</div></div>
      <div class="hero-mini"><div class="lbl">SOL Headroom</div><div class="val">AED 7.5B</div><div class="sub">47% util · group SOL</div></div>
      <div class="hero-mini"><div class="lbl">Net Profit · FY25</div><div class="val">AED 12.5B</div><div class="sub" style="color:#7dd4a4">▲ +6.8% · 8.8% margin</div></div>
      <div class="hero-mini"><div class="lbl">Cash &amp; Equiv.</div><div class="val">AED 185B</div><div class="sub" style="color:#7dd4a4">▲ +9.2% · 16× DS cover</div></div>
    </div>
  </div>

  <!-- HERO NEWS TICKER -->
  <div class="hero-ticker">
    <div class="brk">● LIVE</div>
    <div class="scroll-wrap">
      <div class="scroll">
        <span><span class="src src-bbg">BLOOMBERG</span>ADNOC +4.2% on CAPEX guidance upgrade to AED 150B</span>
        <span><span class="src src-reu">REUTERS</span>Brent -4.8% over 72h on softer demand prints</span>
        <span><span class="src src-snp">S&amp;P</span>S&amp;P revises Aldar outlook to positive · BBB maintained</span>
        <span><span class="src src-bbg">BLOOMBERG</span>MENA IG spreads widening ~4 bps/day · risk-off flows</span>
        <span><span class="src src-ft">FT</span>UAE banks Q1 net income +14% YoY · loan growth accelerates</span>
        <span><span class="src src-adx">ADX</span>Borouge up 2.1% on strong Q1 petrochem volumes</span>
        <span><span class="src src-bbg">BLOOMBERG</span>ADNOC +4.2% on CAPEX guidance upgrade to AED 150B</span>
        <span><span class="src src-reu">REUTERS</span>Brent -4.8% over 72h on softer demand prints</span>
        <span><span class="src src-snp">S&amp;P</span>S&amp;P revises Aldar outlook to positive · BBB maintained</span>
        <span><span class="src src-bbg">BLOOMBERG</span>MENA IG spreads widening ~4 bps/day · risk-off flows</span>
        <span><span class="src src-ft">FT</span>UAE banks Q1 net income +14% YoY · loan growth accelerates</span>
        <span><span class="src src-adx">ADX</span>Borouge up 2.1% on strong Q1 petrochem volumes</span>
      </div>
    </div>
  </div>
</div>

<!-- KEY METRICS GROUP -->
<div class="metrics-group mt-14">
<div class="grid g-4">
  <div class="card rkpi">
    <div class="top"><span class="lbl">Total Deposits</span><span class="trend trend-up">↗ +9.2%</span></div>
    <div class="big"><span class="ccy">AED</span>3.55<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="sub">CASA 41% · TD 36% · MM 16% · Escrow 7%</div>
    <div class="progress"><i style="width:71%"></i></div>
  </div>
  <div class="card rkpi">
    <div class="top"><span class="lbl">Total Limit</span><span class="trend muted">4 facilities</span></div>
    <div class="big"><span class="ccy">AED</span>8.5<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="sub">Funded AED 7.5B · NF AED 1.0B</div>
    <div class="progress"><i style="width:85%"></i></div>
  </div>
  <div class="card rkpi">
    <div class="top"><span class="lbl">Utilisation</span><span class="trend trend-up">↗ +4% QoQ</span></div>
    <div class="big">77.9<span style="font-size:18px;color:var(--muted)">%</span></div>
    <div class="sub">Healthy · trending up</div>
    <div class="progress"><i style="width:77.9%"></i></div>
  </div>
  <div class="card rkpi">
    <div class="top"><span class="lbl">Revenue Potential · FY</span><span class="trend trend-up">+AED 95M</span></div>
    <div class="big"><span class="ccy">AED</span>478<span style="font-size:18px;color:var(--muted)">M</span></div>
    <div class="sub">+ AED 95M cross-sell upside (ECM · Custody)</div>
    <div class="progress"><i style="width:62%"></i></div>
  </div>
</div>

<div class="grid g-4 mt-10">
  <div class="card kpi">
    <div class="top"><span class="lbl">Revenue · FY25</span><span class="trend trend-up">↗ +12.4%</span></div>
    <div class="big"><span class="ccy">AED</span>142<span style="font-size:18px;color:var(--muted)">B</span></div>
    <svg class="spark" viewBox="0 0 120 34" preserveAspectRatio="none"><polyline fill="none" stroke="#002347" stroke-width="2" points="0,26 12,24 24,22 36,19 48,21 60,17 72,15 84,11 96,9 108,7 120,5"/></svg>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">EBITDA</span><span class="trend trend-up">↗ +8.1%</span></div>
    <div class="big"><span class="ccy">AED</span>18.2<span style="font-size:18px;color:var(--muted)">B</span></div>
    <svg class="spark" viewBox="0 0 120 34" preserveAspectRatio="none"><polyline fill="none" stroke="#0073B7" stroke-width="2" points="0,24 12,22 24,23 36,20 48,18 60,16 72,17 84,14 96,12 108,11 120,8"/></svg>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">Net Debt</span><span class="trend trend-down">↘ -4.2%</span></div>
    <div class="big"><span class="ccy">AED</span>11.4<span style="font-size:18px;color:var(--muted)">B</span></div>
    <svg class="spark" viewBox="0 0 120 34" preserveAspectRatio="none"><polyline fill="none" stroke="#107C10" stroke-width="2" points="0,10 12,12 24,11 36,14 48,15 60,16 72,18 84,19 96,21 108,22 120,24"/></svg>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">Operating CF</span><span class="trend trend-up">↗ +15.0%</span></div>
    <div class="big"><span class="ccy">AED</span>22.4<span style="font-size:18px;color:var(--muted)">B</span></div>
    <svg class="spark" viewBox="0 0 120 34" preserveAspectRatio="none"><polyline fill="none" stroke="#002347" stroke-width="2" points="0,28 12,25 24,22 36,20 48,18 60,15 72,13 84,11 96,9 108,7 120,4"/></svg>
  </div>
</div>


</div><!-- /.metrics-group -->

<!-- 3-COL: SNAPSHOT | PRODUCT FOOTPRINT | KEY INDICATORS -->
<div style="display:grid;grid-template-columns:280px 1fr 250px;gap:14px;margin-top:14px;align-items:start">

  <!-- COMPANY SNAPSHOT -->
  <div class="card">
    <h3 class="section">
      <span class="section-ico">⌂</span>
      <span class="section-title">Company Snapshot</span>
    </h3>
    <div style="margin-top:10px">
      <div class="snap-row"><span class="k">Industry</span><span class="v">Energy · Petrochem</span></div>
      <div class="snap-row"><span class="k">Founded</span><span class="v">1971</span></div>
      <div class="snap-row"><span class="k">Employees</span><span class="v">55,000+</span></div>
      <div class="snap-row"><span class="k">HQ</span><span class="v">Abu Dhabi, UAE</span></div>
      <div class="snap-row"><span class="k">Listing</span><span class="v">ADX: ADNOC / BOROUGE</span></div>
      <div class="snap-row"><span class="k">CEO</span><span class="v">Sultan Al Jaber</span></div>
      <div class="snap-row"><span class="k">Group Structure</span><span class="v">14 subsidiaries</span></div>
      <div class="snap-row"><span class="k">Customer Since</span><span class="v">1996 · 30y</span></div>
    </div>
    <div class="flex" style="margin-top:12px"><button class="btn primary">View Deal</button><button class="btn">Group View</button></div>
  </div>

  <!-- PRODUCT FOOTPRINT -->
  <div class="card">
    <h3 class="section">
      <span class="section-ico">▦</span>
      <span class="section-title">Product Footprint</span>
      <span class="section-sub">live limits and utilisation across products</span>
    </h3>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px">
      <div class="prod-tile">
        <div class="lbl">Working Capital</div>
        <div class="big">AED 4.0B</div>
        <div class="sub">Limit 4.0B · 67% util</div>
        <div class="bar"><i style="width:67%"></i></div>
      </div>
      <div class="prod-tile">
        <div class="lbl">Term Loan</div>
        <div class="big">AED 3.5B</div>
        <div class="sub">Limit 3.5B · 100% util</div>
        <div class="bar red"><i style="width:100%"></i></div>
      </div>
      <div class="prod-tile">
        <div class="lbl">Trade Finance</div>
        <div class="big">AED 0.6B</div>
        <div class="sub">Limit 0.6B · 50% util</div>
        <div class="bar"><i style="width:50%"></i></div>
      </div>
      <div class="prod-tile">
        <div class="lbl">FX &amp; Hedging</div>
        <div class="big">AED 2.1B</div>
        <div class="sub">Notional · monthly avg</div>
        <div class="bar gold"><i style="width:78%"></i></div>
      </div>
      <div class="prod-tile">
        <div class="lbl">Cash Mgmt</div>
        <div class="big">AED 412M</div>
        <div class="sub">Avg monthly flows</div>
        <div class="bar"><i style="width:55%"></i></div>
      </div>
      <div class="prod-tile">
        <div class="lbl">Letter of Credit</div>
        <div class="big">AED 0.4B</div>
        <div class="sub">Outstanding · 14 LCs</div>
        <div class="bar"><i style="width:30%"></i></div>
      </div>
    </div>

    <!-- Wallet Share donut + Revenue Mix -->
    <div style="display:grid;grid-template-columns:200px 1fr;gap:18px;margin-top:18px;padding-top:14px;border-top:1px dashed var(--line-soft)">
      <div>
        <div class="lbl" style="font-size:10.5px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase;margin-bottom:6px">Wallet Share</div>
        <div class="donut" style="width:160px;height:160px">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="62" fill="none" stroke="#EEF0F3" stroke-width="18"/>
            <circle cx="80" cy="80" r="62" fill="none" stroke="#002347" stroke-width="18" stroke-dasharray="266.7 389.5"/>
          </svg>
          <div class="center"><div><div class="pct">68.5%</div><div class="lbl">of AED 12.4B wallet</div></div></div>
        </div>
        <div class="muted" style="font-size:11px;margin-top:6px;text-align:center">Target: 72% by FY end</div>
      </div>
      <div>
        <div class="lbl" style="font-size:10.5px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase;margin-bottom:6px">Revenue Mix</div>
        <div style="display:flex;height:14px;border-radius:7px;overflow:hidden;margin-bottom:8px">
          <div style="flex:46;background:var(--navy);color:#fff;font-size:10px;font-weight:700;text-align:center;line-height:14px">NII 46%</div>
          <div style="flex:32;background:var(--success);color:#fff;font-size:10px;font-weight:700;text-align:center;line-height:14px">Fees 32%</div>
          <div style="flex:22;background:var(--gold);color:#fff;font-size:10px;font-weight:700;text-align:center;line-height:14px">FX 22%</div>
        </div>
        <div style="display:flex;gap:14px;font-size:11px;color:var(--muted);margin-bottom:10px">
          <span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--navy);vertical-align:middle;margin-right:4px"></span>Net Interest</span>
          <span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--success);vertical-align:middle;margin-right:4px"></span>Fees</span>
          <span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:var(--gold);vertical-align:middle;margin-right:4px"></span>FX/Trading</span>
        </div>
        <div style="font-size:12px">
          <div class="row" style="justify-content:space-between;margin-bottom:4px"><span class="muted">Q1</span><div class="bar" style="flex:1;margin:0 10px"><i style="width:62%"></i></div><span class="amt" style="min-width:auto">AED 102M</span></div>
          <div class="row" style="justify-content:space-between;margin-bottom:4px"><span class="muted">Q2</span><div class="bar" style="flex:1;margin:0 10px"><i style="width:71%"></i></div><span class="amt" style="min-width:auto">AED 116M</span></div>
          <div class="row" style="justify-content:space-between;margin-bottom:4px"><span class="muted">Q3</span><div class="bar" style="flex:1;margin:0 10px"><i style="width:78%"></i></div><span class="amt" style="min-width:auto">AED 128M</span></div>
          <div class="row" style="justify-content:space-between"><span class="muted">Q4 (proj)</span><div class="bar gold" style="flex:1;margin:0 10px"><i style="width:82%"></i></div><span class="amt" style="min-width:auto">AED 132M</span></div>
        </div>
      </div>
    </div>
  </div>

  <!-- KEY INDICATORS -->
  <div class="card">
    <h3 class="section">
      <span class="section-ico">📈</span>
      <span class="section-title">Key Indicators</span>
    </h3>
    <div style="margin-top:8px">
      <div class="kir"><div class="lbl">Relationship Score</div><div class="row1"><span class="v">92<span style="font-size:13px;color:var(--muted)">/100</span></span><span class="arrow trend-up">▲</span></div><div class="sub">+6 QoQ</div></div>
      <div class="kir"><div class="lbl">Credit Rating</div><div class="row1"><span class="v">A-</span><span class="arrow" style="color:var(--gold)">●</span></div><div class="sub">Stable outlook · Aa2 Moody's</div></div>
      <div class="kir good"><div class="lbl">Days Past Due</div><div class="row1"><span class="v">0</span><span class="arrow trend-up">✓</span></div><div class="sub">Current · clean ledger</div></div>
      <div class="kir good"><div class="lbl">DSCR</div><div class="row1"><span class="v">2.10×</span><span class="arrow trend-up">▲</span></div><div class="sub">Above covenant 1.65×</div></div>
      <div class="kir amber"><div class="lbl">Receivables &gt; 90d</div><div class="row1"><span class="v">14%</span><span class="arrow" style="color:var(--warn-fg)">●</span></div><div class="sub">Limit 20% · watch</div></div>
      <div class="kir good"><div class="lbl">Leverage</div><div class="row1"><span class="v">0.62×</span><span class="arrow trend-down">▼</span></div><div class="sub">Well below covenant 2.75×</div></div>
      <div class="kir good"><div class="lbl">ESG Score</div><div class="row1"><span class="v">A</span><span class="arrow trend-up">▲</span></div><div class="sub">Green-finance leader</div></div>
    </div>
  </div>
</div>

<!-- NOTIFICATIONS + AUTHORISED CALLERS -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">🔔</span>
      <span class="section-title">Notifications</span>
      <span class="section-right"><span class="mini-pill pill-amber">4 ACTION</span></span>
    </h3>
    <div style="margin-top:8px">
      <div class="notif"><div class="ico" style="background:var(--navy)">📰</div><div class="body"><div class="t">LSEG: ADNOC CAPEX expansion announcement</div><div class="s">Today · AED 150B 5y CAPEX signal · supports Ruwais Phase 2</div></div></div>
      <div class="notif"><div class="ico" style="background:var(--gold)">📝</div><div class="body"><div class="t">Credit memo awaiting sign-off</div><div class="s">Due Thursday · drafted by RM Rand Al Rashidi</div></div></div>
      <div class="notif"><div class="ico" style="background:var(--success)">✓</div><div class="body"><div class="t">KYC refresh completed</div><div class="s">3 days ago · next review Q1 2027</div></div></div>
      <div class="notif"><div class="ico" style="background:var(--warn-fg)">⚠</div><div class="body"><div class="t">Receivables aging trending up</div><div class="s">14% &gt; 90 days (limit 20%) · monitor monthly</div></div></div>
    </div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">📒</span>
      <span class="section-title">Authorised Callers</span>
      <span class="section-sub">signatories &amp; key contacts</span>
    </h3>
    <div style="margin-top:8px">
      <div class="caller"><span class="nm">Sultan Al Jaber</span><span class="ro">Group CEO</span></div>
      <div class="caller"><span class="nm">Mohammad Al Rashidi</span><span class="ro">Group Treasurer</span></div>
      <div class="caller"><span class="nm">Khaled Al Mazrouei</span><span class="ro">CFO</span></div>
      <div class="caller"><span class="nm">Aisha Rahman</span><span class="ro">Head of Procurement</span></div>
      <div class="caller"><span class="nm">Omar Bin Haider</span><span class="ro">Head of Trade Ops</span></div>
      <div class="caller"><span class="nm">Reem Al Suwaidi</span><span class="ro">Treasury Manager</span></div>
    </div>
  </div>
</div>

<!-- TOP DEAL -->
<div class="card mt-14">
  <h3 class="section">
    <span class=section-ico</span>>
    <span class="section-title">Top Deal</span>
    <span class="section-sub">active        highest-priority origination</span>mandate 
    <span class="section-right">
</a>
      <span class="mini-pill pill-green"><span class="dot-live"></span>IN EXECUTION</span>
      <span class="mini-pill pill-navy">PF-RUWAIS-2026</span>
    </span>
  </h3>

  <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:18px;margin-top:14px;align-items:start">
    <div>
      <div style="font-family:var(--serif);font-size:24px;font-weight:700;color:var(--navy);letter-spacing:-.01em">Ruwais Phase        Green Ammonia</div>2 
      <div class="muted" style="font-size:13px;margin-top:4px">Senior Secured Project        ADNOC Refining &amp;        parent guarantee from ADNOC HoldCo</div>Petrochemicals Finance 

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:14px">
        <div><div class="lbl" style="font-size:10px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase">Ticket</div><div style="font-family:var(--serif);font-size:20px;color:var(--navy);font-weight:600;margin-top:2px">AED 4.7B</div></div>
        <div><div class="lbl" style="font-size:10px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase">Tenor</div><div style="font-family:var(--serif);font-size:20px;color:var(--navy);font-weight:600;margin-top:2px">7.0 yrs</div></div>
        <div><div class="lbl" style="font-size:10px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase">Pricing</div><div style="font-family:var(--serif);font-size:20px;color:var(--navy);font-weight:600;margin-top:2px">E+155</div></div>
        <div><div class="lbl" style="font-size:10px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase">Close</div><div style="font-family:var(--serif);font-size:20px;color:var(--navy);font-weight:600;margin-top:2px">Q3 2026</div></div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <span class="mini-pill pill-green" style="padding:5px 10px">GREEN LABELLED</span>
        <span class="mini-pill pill-navy" style="padding:5px 10px">SOLE + SYNDICATION</span>
        <span class="mini-pill pill-navy" style="padding:5px 10px">PARENT GUARANTEE</span>
        <span class="mini-pill pill-amber" style="padding:5px 10px">CREDIT COMMITTEE TODAY</span>
      </div>
    </div>

    <div style="background:linear-gradient(135deg,#FAFBFD,#F2F6FA);border:1px solid var(--line);border-radius:10px;padding:14px 16px">
      <div class="lbl" style="font-size:10.5px;letter-spacing:.16em;color:var(--navy);font-weight:800;text-transform:uppercase;margin-bottom:10px">Quick Economics</div>
      <div class="kv"><span class="k">Lifetime Revenue</span><span class="v">AED 478M</span></div>
      <div class="kv"><span class="k">ROE (FAB share)</span><span class="v" style="color:var(--success)">17.2%</span></div>
      <div class="kv"><span class="k">RAROC</span><span class="v" style="color:var(--success)">22.4%</span></div>
      <div class="kv"><span class="k">vs HSBC bid</span><span class="v" style="color:var(--success)">ahead by 15 bps</span></div>
    </div>
  </div>

  <div class="params-foot" style="margin-top:16px">
    <a href="#" style="color:var(--gold);font-weight:600;font-size:12px;text-decoration:none">View deal pipeline (4 more) →</a>
  </div>
</div>

<!-- DEBT COMPOSITION + RELATIONSHIP HEALTH -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">◷</span>
      <span class="section-title">Debt Composition</span>
      <span class="section-sub">borrower group · all lenders</span>
      <span class="section-right"><span class="mini-pill pill-navy">TOTAL 12.4B AED</span></span>
    </h3>
    <div class="donut-wrap" style="margin-top:14px">
      <div class="donut">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="62" fill="none" stroke="#EEF0F3" stroke-width="22"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#002347" stroke-width="22"
            stroke-dasharray="266.7 389.5" stroke-linecap="butt"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#0073B7" stroke-width="22"
            stroke-dasharray="122.7 389.5" stroke-dashoffset="-266.7" stroke-linecap="butt"/>
        </svg>
        <div class="center"><div><div class="pct">12.4B</div><div class="lbl">AED · TOTAL</div></div></div>
      </div>
      <div class="legend">
        <div class="row"><span class="sw" style="background:#002347"></span><span class="lab"><b>FAB</b></span><span class="num">AED 8.5B · 68.5%</span></div>
        <div class="row"><span class="sw" style="background:#0073B7"></span><span class="lab"><b>Others</b> <span class="muted">(12 lenders)</span></span><span class="num">AED 3.9B · 31.5%</span></div>
        <div class="divider"></div>
        <div class="row muted" style="font-size:11.5px">FAB is undisputed lead with 2.2× share of nearest competitor.</div>
      </div>
    </div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">♥</span>
      <span class="section-title">Relationship Health</span>
      <span class="section-sub">FAB coverage signals</span>
      <span class="section-right"><span class="mini-pill pill-green">STRONG</span></span>
    </h3>
    <div class="kv" style="margin-top:14px"><span class="k">Last Call</span><span class="v">Today · 14:21 GST <span class="muted" style="font-weight:500">· quarterly relationship review</span></span></div>
    <div class="kv"><span class="k">Key Contact</span><span class="v">Mohammad Al Rashidi <span class="muted" style="font-weight:500">· Group Treasurer</span></span></div>
    <div class="kv"><span class="k">Wallet Trend</span><span class="v"><span style="color:var(--success)">↗ +6.2% YoY</span> <span class="muted" style="font-weight:500">· gained 4pp share from HSBC</span></span></div>
    <div class="kv"><span class="k">Service Touchpoints · 30d</span><span class="v">12 calls · 4 meetings · 2 RM visits · 1 strategy review</span></div>
  </div>
</div>

<!-- BORROWER ENTITY + PORTFOLIO CONCENTRATION -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">⌂</span>
      <span class="section-title">Borrower Entity Breakdown</span>
      <span class="section-sub">parent · subs · JVs</span>
      <span class="section-right"><span class="mini-pill pill-green"><span class="dot-live"></span>LIVE</span></span>
    </h3>
    <div style="margin-top:12px">
      <div class="kv"><span class="k">Parent</span><span class="v">AED 5.2B <span class="muted" style="font-weight:500">· 61%</span></span></div>
      <div class="bar"><i style="width:61%"></i></div>
      <div class="kv" style="margin-top:10px"><span class="k">Subsidiaries</span><span class="v">AED 2.4B <span class="muted" style="font-weight:500">· 28%</span></span></div>
      <div class="bar gold"><i style="width:28%"></i></div>
      <div class="kv" style="margin-top:10px"><span class="k">JVs</span><span class="v">AED 0.9B <span class="muted" style="font-weight:500">· 11%</span></span></div>
      <div class="bar green"><i style="width:11%"></i></div>
    </div>
    <div class="divider" style="margin-top:14px"></div>
    <div class="lbl" style="font-size:10.5px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase;margin-bottom:8px">Top Subsidiary Exposure</div>
    <div class="kv"><span class="k">Borouge plc <span class="muted" style="font-weight:500">· Petrochem · ADX-listed</span></span><span class="v">AED 1.6B</span></div>
    <div class="kv"><span class="k">Fertiglobe plc <span class="muted" style="font-weight:500">· Fertilisers · ADX-listed</span></span><span class="v">AED 0.6B</span></div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">◐</span>
      <span class="section-title">Portfolio Concentration</span>
      <span class="section-sub">vs RM book &amp; sector limits</span>
      <span class="section-right"><span class="mini-pill pill-amber">25.1% · AMBER</span></span>
    </h3>
    <div style="margin-top:12px">
      <div class="kv"><span class="k">Total RM Portfolio</span><span class="v">AED 38.2B</span></div>
      <div class="kv"><span class="k">Exposure to ADNOC Group</span><span class="v">AED 9.6B <span class="muted" style="font-weight:500">· 25.1% of book</span></span></div>
      <div class="bar gold"><i style="width:84%"></i></div>
      <div class="muted" style="font-size:11.5px;margin-top:6px">limit 30% · current exposure 25.1% · headroom AED 1.9B</div>
    </div>
    <div class="divider" style="margin-top:14px"></div>
    <div class="lbl" style="font-size:10.5px;letter-spacing:.14em;color:var(--muted);font-weight:700;text-transform:uppercase;margin-bottom:8px">Sector — Energy</div>
    <div class="kv"><span class="k">Sector Utilisation</span><span class="v">22% <span class="muted" style="font-weight:500">· of book</span></span></div>
    <div class="bar"><i style="width:88%"></i></div>
    <div class="muted" style="font-size:11.5px;margin-top:6px">88% of sector limit · limit 25%</div>
  </div>
</div>

<!-- OVERNIGHT INTELLIGENCE -->
<div class="card mt-14">
  <h3 class="section">
    <span class="section-ico">⚡</span>
    <span class="section-title">Overnight Intelligence · ADNOC &amp; Sector</span>
    <span class="section-sub">MENA market desk · 14:15:30 GST</span>
    <span class="section-right">
      <span class="mini-pill pill-green"><span class="dot-live"></span>LIVE</span>
      <span class="mini-pill pill-navy">4 SIGNALS · 2 DIRECT · 2 SECTOR</span>
      <button class="btn">Refresh</button>
    </span>
  </h3>

  <div class="ticker" style="margin-top:14px">
    <div class="brk">● BREAKING</div>
    <div class="scroll-wrap">
    <div class="scroll">
      <span><span class="src src-reu">REUTERS</span>Brent -4.8% over 72h on softer demand prints</span>
      <span><span class="src src-snp">S&amp;P</span>S&amp;P revises Aldar outlook to positive · BBB maintained</span>
      <span><span class="src src-bbg">BLOOMBERG</span>MENA IG spreads widening ~4 bps/day · risk-off flows</span>
      <span><span class="src src-bbg">BLOOMBERG</span>ADNOC +4.2% on CAPEX guidance upgrade to AED 150B</span>
      <span><span class="src src-reu">REUTERS</span>Brent -4.8% over 72h on softer demand prints</span>
      <span><span class="src src-snp">S&amp;P</span>S&amp;P revises Aldar outlook to positive · BBB maintained</span>
      <span><span class="src src-bbg">BLOOMBERG</span>MENA IG spreads widening ~4 bps/day · risk-off flows</span>
      <span><span class="src src-bbg">BLOOMBERG</span>ADNOC +4.2% on CAPEX guidance upgrade to AED 150B</span>
    </div>
    </div>
  </div>

  <div class="lbl" style="font-size:10.5px;letter-spacing:.16em;color:var(--navy);font-weight:800;text-transform:uppercase;margin-top:18px">Customer &amp; Group</div>
  <div class="news-list">
    <div class="news-item">
      <div>
        <div class="news-meta"><span class="src src-bbg">BLOOMBERG</span><span>Market</span><span>· 12 min ago</span></div>
        <div class="news-head">ADNOC +4.2% on CAPEX guidance upgrade to AED 150B</div>
        <div class="news-line">Strengthens parent guarantee narrative · supports A- rating · CAPEX uplift covers Ruwais Phase 2 funding need</div>
      </div>
      <div class="news-bar bar-green"></div>
    </div>
    <div class="news-item">
      <div>
        <div class="news-meta"><span class="src src-reu">REUTERS</span><span>Commodity</span><span>· 47 min ago</span></div>
        <div class="news-head">Brent -4.8% over 72h on softer demand prints</div>
        <div class="news-line">Tariff-linked revenue sensitivity · supportive for refining margins · monitor for FY26 EBITDA guidance update</div>
      </div>
      <div class="news-bar bar-red"></div>
    </div>
  </div>

  <div class="lbl" style="font-size:10.5px;letter-spacing:.16em;color:var(--navy);font-weight:800;text-transform:uppercase;margin-top:18px">Sector &amp; Macro</div>
  <div class="news-list">
    <div class="news-item">
      <div>
        <div class="news-meta"><span class="src src-snp">S&amp;P</span><span>Rating</span><span>· 2h 14m ago</span></div>
        <div class="news-head">S&amp;P revises Aldar outlook to positive · BBB maintained</div>
        <div class="news-line">UAE corporate sector tone constructive · supportive backdrop for Ruwais syndication window</div>
      </div>
      <div class="news-bar bar-green"></div>
    </div>
    <div class="news-item">
      <div>
        <div class="news-meta"><span class="src src-bbg">BLOOMBERG</span><span>Credit</span><span>· 1h 29m ago</span></div>
        <div class="news-head">MENA IG spreads widening ~4 bps/day · risk-off flows</div>
        <div class="news-line">Pricing tension on new originations · evaluate locking spread before next Fed window</div>
      </div>
      <div class="news-bar bar-gold"></div>
    </div>
  </div>

  <div class="params-foot" style="margin-top:14px">
    <div class="muted">Ingest: <b style="color:var(--navy)">BLOOMBERG · REUTERS · S&amp;P · FT · ADX</b> · Fetched just now · MENA-DESK-7115</div>
    <a href="#" onclick="document.querySelector('.section-title').scrollIntoView({behavior:'smooth'});return false;" style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:rgba(0,115,183,.08);color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">🔗 2 signals linked to Top Deal</a>
  </div>
</div>

<!-- CROSS-SELL FOOTPRINT + COVERAGE TEAM -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">▦</span>
      <span class="section-title">Cross-Sell Footprint</span>
      <span class="section-sub">products in use · opportunities</span>
      <span class="section-right"><span class="mini-pill pill-green">5 of 7 LIVE</span></span>
    </h3>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
      <span class="mini-pill pill-green" style="padding:6px 12px">✓ Cash Management</span>
      <span class="mini-pill pill-green" style="padding:6px 12px">✓ Trade Finance</span>
      <span class="mini-pill pill-green" style="padding:6px 12px">✓ FX &amp; Hedging</span>
      <span class="mini-pill pill-green" style="padding:6px 12px">✓ DCM</span>
      <span class="mini-pill pill-green" style="padding:6px 12px">✓ Islamic Banking</span>
      <span class="mini-pill" style="padding:6px 12px;background:rgba(0,115,183,.1);color:var(--gold);border:1px dashed var(--gold)">○ ECM · opportunity</span>
      <span class="mini-pill" style="padding:6px 12px;background:rgba(0,115,183,.1);color:var(--gold);border:1px dashed var(--gold)">○ Custody · opportunity</span>
    </div>
    <div class="muted" style="font-size:12px;margin-top:12px;font-style:italic">2 untapped product lines · est. AED 240M annual revenue uplift if won</div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">♛</span>
      <span class="section-title">Coverage Team</span>
      <span class="section-sub">FAB relationship pod</span>
    </h3>
    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:14px">
      <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--navy),var(--navy-mid));color:#fff;display:grid;place-items:center;font-weight:700">RA</div>
        <div><div style="font-weight:700;color:var(--navy);font-size:13px">Rand Al Rashidi</div><div class="muted" style="font-size:11px">Senior RM · Lead</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
        <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--gold),#004E80);color:#fff;display:grid;place-items:center;font-weight:700">SK</div>
        <div><div style="font-weight:700;color:var(--navy);font-size:13px">Sara Khan</div><div class="muted" style="font-size:11px">Credit Risk Analyst</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
        <div style="width:36px;height:36px;border-radius:50%;background:#5b6878;color:#fff;display:grid;place-items:center;font-weight:700">OM</div>
        <div><div style="font-weight:700;color:var(--navy);font-size:13px">Omar Mansoori</div><div class="muted" style="font-size:11px">Product · Trade Finance</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
        <div style="width:36px;height:36px;border-radius:50%;background:#5b6878;color:#fff;display:grid;place-items:center;font-weight:700">FH</div>
        <div><div style="font-weight:700;color:var(--navy);font-size:13px">Fatima Hashemi</div><div class="muted" style="font-size:11px">Product · DCM</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
        <div style="width:36px;height:36px;border-radius:50%;background:#5b6878;color:#fff;display:grid;place-items:center;font-weight:700">YA</div>
        <div><div style="font-weight:700;color:var(--navy);font-size:13px">Yousef Al Awadhi</div><div class="muted" style="font-size:11px">Treasury &amp; FX</div></div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;padding:10px;border:1px solid var(--line-soft);border-radius:8px">
        <div style="width:36px;height:36px;border-radius:50%;background:#5b6878;color:#fff;display:grid;place-items:center;font-weight:700">LB</div>
        <div><div style="font-weight:700;color:var(--navy);font-size:13px">Layla Bourhan</div><div class="muted" style="font-size:11px">Coverage Analyst</div></div>
      </div>
    </div>
  </div>
</div>

<!-- BOTTOM 6-FIELD SUMMARY removed: all fields duplicated above -->

</div><!-- /#tab-overview -->

<!-- ===================== FACILITIES TAB ===================== -->
<div class="tabpane" id="tab-facilities">

<!-- 4 KPI CARDS -->
<div class="metrics-group">
<div class="grid g-4">
  <div class="card kpi">
    <div class="top"><span class="lbl">Total FAB Limit</span></div>
    <div class="big"><span class="ccy">AED</span>8.5<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">2 funded · 2 non-funded</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">FAB Utilised</span><span class="trend muted">77.9%</span></div>
    <div class="big"><span class="ccy">AED</span>6.62<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">funded 6.20B · non-funded 0.42B</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">FAB Headroom</span><span class="trend trend-up">22.1%</span></div>
    <div class="big" style="color:var(--success)"><span class="ccy">AED</span>1.88<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">undrawn capacity across 4 facilities</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">FAB Wallet Share</span><span class="mini-pill pill-green">LEAD</span></div>
    <div class="big">68.5<span style="font-size:18px;color:var(--muted)">%</span></div>
    <div class="foot">vs 12 other lenders · AED 3.9B</div>
  </div>
</div>
</div><!-- /.metrics-group -->

<!-- WALLET SHARE + MATURITY -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">◔</span>
      <span class="section-title">FAB Wallet Share</span>
      <span class="section-sub">across borrower's lender panel</span>
      <span class="section-right"><span class="mini-pill pill-green">68.5% LEAD</span></span>
    </h3>
    <div class="donut-wrap" style="margin-top:14px">
      <div class="donut">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="62" fill="none" stroke="#EEF0F3" stroke-width="22"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#002347" stroke-width="22" stroke-dasharray="266.7 389.5"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#0073B7" stroke-width="22" stroke-dasharray="122.7 389.5" stroke-dashoffset="-266.7"/>
        </svg>
        <div class="center"><div><div class="pct">68.5%</div><div class="lbl">FAB SHARE</div></div></div>
      </div>
      <div class="legend">
        <div class="row"><span class="sw" style="background:#002347"></span><span class="lab"><b>FAB</b></span><span class="num">AED 8.5B · 68.5%</span></div>
        <div class="row"><span class="sw" style="background:#0073B7"></span><span class="lab"><b>Other 12 lenders</b></span><span class="num">AED 3.9B · 31.5%</span></div>
      </div>
    </div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">▤</span>
      <span class="section-title">Maturity Profile</span>
      <span class="section-sub">FAB facilities · tenor buckets</span>
      <span class="section-right"><span class="mini-pill pill-navy">WAL 4.2y</span></span>
    </h3>
    <div style="margin-top:10px">
      <div class="matur-row"><span class="bucket">&lt;1 year</span><div class="bar"><i style="width:12%"></i></div><span class="v">AED 1.0B</span><span class="muted">LC + LG revolvers</span></div>
      <div class="matur-row"><span class="bucket">1 – 3 yr</span><div class="bar"><i style="width:7%"></i></div><span class="v">AED 0.6B</span><span class="muted">LC trade tranche</span></div>
      <div class="matur-row"><span class="bucket">3 – 5 yr</span><div class="bar"><i style="width:47%"></i></div><span class="v">AED 4.0B</span><span class="muted">RCF rollovers</span></div>
      <div class="matur-row"><span class="bucket">5 – 7 yr</span><div class="bar"><i style="width:35%"></i></div><span class="v">AED 3.0B</span><span class="muted">TL Phase 1 · Ruwais</span></div>
      <div class="matur-row"><span class="bucket">&gt;7 yr</span><div class="bar"><i style="width:0%"></i></div><span class="v">AED 0.0B</span><span class="muted">No long-tenor debt</span></div>
    </div>
  </div>
</div>

<!-- FACILITIES WITH FAB -->
<div class="card mt-14">
  <h3 class="section">
    <span class="section-ico">▦</span>
    <span class="section-title">Facilities with FAB</span>
    <span class="section-sub">4 active facilities</span>
    <span class="section-right"><span class="mini-pill pill-green">AED 8.5B</span></span>
  </h3>
  <div style="margin-top:10px">
    <div class="facility">
      <div class="tag tl">TL</div>
      <div><div class="fac-name">Term Loan · Project Finance</div><div class="fac-sub">Ruwais Phase 1 · 78m · EIBOR+185bps · matures Mar 2030</div></div>
      <span class="tag-pill tag-funded">FUNDED</span>
      <div class="miniutil"><div class="bar red"><i style="width:100%"></i></div><div class="label">100% util</div></div>
      <div class="amt">AED 3.5B<small>Drawn AED 3.50B</small></div>
      <div class="util">100.0%</div>
      <div class="chev">›</div>
    </div>
    <div class="facility">
      <div class="tag rcf">RCF</div>
      <div><div class="fac-name">Revolving Credit Facility</div><div class="fac-sub">Working Capital · 36m renewable · EIBOR+120bps · next reset Q3 2026</div></div>
      <span class="tag-pill tag-funded">FUNDED</span>
      <div class="miniutil"><div class="bar"><i style="width:67.5%"></i></div><div class="label">67.5% util</div></div>
      <div class="amt">AED 4.0B<small>Drawn AED 2.70B</small></div>
      <div class="util">67.5%</div>
      <div class="chev">›</div>
    </div>
    <div class="facility">
      <div class="tag lc">LC</div>
      <div><div class="fac-name">Letters of Credit</div><div class="fac-sub">Trade Finance · 12m revolving · 0.75% issuance fee · sight + usance</div></div>
      <span class="tag-pill tag-nonfunded">NON-FUNDED</span>
      <div class="miniutil"><div class="bar"><i style="width:50%"></i></div><div class="label">50% util</div></div>
      <div class="amt">AED 0.6B<small>Issued AED 0.30B</small></div>
      <div class="util">50.0%</div>
      <div class="chev">›</div>
    </div>
    <div class="facility">
      <div class="tag lg">LG</div>
      <div><div class="fac-name">Letters of Guarantee</div><div class="fac-sub">Performance / Advance Payment · 12-24m · 0.50-0.85% commission</div></div>
      <span class="tag-pill tag-nonfunded">NON-FUNDED</span>
      <div class="miniutil"><div class="bar"><i style="width:30%"></i></div><div class="label">30% util</div></div>
      <div class="amt">AED 0.4B<small>Issued AED 0.12B</small></div>
      <div class="util">30.0%</div>
      <div class="chev">›</div>
    </div>
  </div>
</div>

<!-- UTILISATION + OTHER BANKS -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">▮</span>
      <span class="section-title">Utilisation Detail</span>
      <span class="section-sub">per facility</span>
      <span class="section-right"><span class="mini-pill pill-amber">77.9% COMBINED</span></span>
    </h3>
    <div style="margin-top:10px">
      <div class="util-row"><span class="name">TL</span><div class="bar red"><i style="width:100%"></i></div><span class="pct">100%</span></div>
      <div class="util-row"><span class="name">RCF</span><div class="bar"><i style="width:67.5%"></i></div><span class="pct">67.5%</span></div>
      <div class="util-row"><span class="name">LC</span><div class="bar"><i style="width:50%"></i></div><span class="pct">50%</span></div>
      <div class="util-row"><span class="name">LG</span><div class="bar"><i style="width:30%"></i></div><span class="pct">30%</span></div>
    </div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">⌗</span>
      <span class="section-title">Other Banks</span>
      <span class="section-sub">12 lenders · borrower group</span>
      <span class="section-right"><span class="mini-pill pill-navy">AED 3.9B</span></span>
    </h3>
    <div style="margin-top:10px">
      <div class="facility" style="grid-template-columns:40px 1fr auto auto 18px">
        <div class="tag nbd">NBD</div>
        <div><div class="fac-name">Emirates NBD</div><div class="fac-sub">Term Loan</div></div>
        <div class="amt">AED 1.20B<small>drawn AED 0.95B</small></div>
        <div class="util">30.8%</div><div class="chev">›</div>
      </div>
      <div class="facility" style="grid-template-columns:40px 1fr auto auto 18px">
        <div class="tag hsbc">HSBC</div>
        <div><div class="fac-name">HSBC Middle East</div><div class="fac-sub">Revolving Credit</div></div>
        <div class="amt">AED 0.85B<small>drawn AED 0.62B</small></div>
        <div class="util">21.8%</div><div class="chev">›</div>
      </div>
      <div class="facility" style="grid-template-columns:40px 1fr auto auto 18px">
        <div class="tag scb">SCB</div>
        <div><div class="fac-name">Standard Chartered</div><div class="fac-sub">Term Loan</div></div>
        <div class="amt">AED 0.75B<small>drawn AED 0.55B</small></div>
        <div class="util">19.2%</div><div class="chev">›</div>
      </div>
      <div class="facility" style="grid-template-columns:40px 1fr auto auto 18px">
        <div class="tag citi">Citi</div>
        <div><div class="fac-name">Citi</div><div class="fac-sub">Trade Finance</div></div>
        <div class="amt">AED 0.55B<small>drawn AED 0.40B</small></div>
        <div class="util">14.1%</div><div class="chev">›</div>
      </div>
      <div class="facility" style="grid-template-columns:40px 1fr auto auto 18px">
        <div class="tag oth">OTH</div>
        <div><div class="fac-name">9 other lenders</div><div class="fac-sub">Mixed</div></div>
        <div class="amt">AED 0.55B<small>drawn AED 0.38B</small></div>
        <div class="util">14.1%</div><div class="chev">›</div>
      </div>
    </div>
  </div>
</div>

</div><!-- /#tab-facilities -->

<!-- ===================== LIABILITIES TAB ===================== -->
<div class="tabpane" id="tab-liabilities">

<!-- 3 SUMMARY CARDS -->
<div class="metrics-group">
<div class="grid g-3">
  <div class="card kpi">
    <div class="top"><span class="lbl">Total Liabilities</span></div>
    <div class="big"><span class="ccy">AED</span>12.4<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">12 lenders · senior + sub · all currencies</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">FAB Share</span><span class="mini-pill pill-green">68.5%</span></div>
    <div class="big"><span class="ccy">AED</span>8.5<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">68.5% of borrower's external debt</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">Leverage · Coverage</span></div>
    <div class="row" style="gap:18px;align-items:baseline">
      <div><div class="big">2.10<span style="font-size:18px;color:var(--muted)">×</span></div><div class="foot">DSCR · vs 1.65× floor</div></div>
      <div><div class="big">0.62<span style="font-size:18px;color:var(--muted)">×</span></div><div class="foot">Net Debt / EBITDA · vs 2.75× max</div></div>
    </div>
  </div>
</div>
</div><!-- /.metrics-group -->

<!-- LIABILITIES BY CLASS -->
<div class="card mt-14">
  <h3 class="section">
    <span class="section-ico">▣</span>
    <span class="section-title">Liabilities by Class</span>
    <span class="section-sub">senior secured · revolving · trade · sub</span>
    <span class="section-right"><span class="mini-pill pill-navy">AED 12.4B</span></span>
  </h3>
  <div style="margin-top:12px">
    <div class="matur-row"><span class="bucket" style="width:auto">Senior Secured Term Debt</span><div class="bar"><i style="width:58%"></i></div><span class="v">AED 7.20B</span><span class="muted">58.1%</span></div>
    <div class="muted" style="font-size:11.5px;margin-left:0">TL 3.5B (FAB) + 3.7B (other lenders)</div>
    <div class="matur-row"><span class="bucket" style="width:auto">Revolving Credit Facility</span><div class="bar"><i style="width:27%"></i></div><span class="v">AED 3.40B</span><span class="muted">27.4%</span></div>
    <div class="muted" style="font-size:11.5px">AED 4.0B limit · 85% drawn (FAB) + 0.0B other</div>
    <div class="matur-row"><span class="bucket" style="width:auto">Trade Finance (LC + LG)</span><div class="bar gold"><i style="width:3.4%"></i></div><span class="v">AED 0.42B</span><span class="muted">3.4%</span></div>
    <div class="muted" style="font-size:11.5px">AED 1.0B limit · 42% util · short-cycle</div>
    <div class="matur-row"><span class="bucket" style="width:auto">Subordinated · Sponsor</span><div class="bar gold"><i style="width:11%"></i></div><span class="v">AED 1.38B</span><span class="muted">11.1%</span></div>
    <div class="muted" style="font-size:11.5px">Inter-co loan from ADNOC HoldCo · ranks behind senior</div>
  </div>
</div>

<!-- MATURITY + CURRENCY -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">▤</span>
      <span class="section-title">Maturity Profile</span>
      <span class="section-sub">distribution across tenor buckets</span>
    </h3>
    <div style="margin-top:10px">
      <div class="matur-row"><span class="bucket">&lt;1 year</span><div class="bar"><i style="width:34%"></i></div><span class="v">AED 4.2B</span><span class="pct">33.9%</span></div>
      <div class="matur-row"><span class="bucket">1 – 3 yr</span><div class="bar"><i style="width:25%"></i></div><span class="v">AED 3.1B</span><span class="pct">25.0%</span></div>
      <div class="matur-row"><span class="bucket">3 – 5 yr</span><div class="bar"><i style="width:21%"></i></div><span class="v">AED 2.6B</span><span class="pct">21.0%</span></div>
      <div class="matur-row"><span class="bucket">5 – 7 yr</span><div class="bar"><i style="width:14.5%"></i></div><span class="v">AED 1.8B</span><span class="pct">14.5%</span></div>
      <div class="matur-row"><span class="bucket">&gt;7 yr</span><div class="bar"><i style="width:5.6%"></i></div><span class="v">AED 0.7B</span><span class="pct">5.6%</span></div>
    </div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">¤</span>
      <span class="section-title">Currency Mix</span>
      <span class="section-sub">AED-dominant · USD trade tranche</span>
    </h3>
    <div style="margin-top:14px">
      <div class="row" style="justify-content:space-between"><span><b>AED</b></span><span class="num" style="font-family:var(--mono);color:var(--navy);font-weight:700">79.0%</span></div>
      <div class="bar gold"><i style="width:79%"></i></div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><span><b>USD</b></span><span class="num" style="font-family:var(--mono);color:var(--navy);font-weight:700">18.5%</span></div>
      <div class="bar"><i style="width:18.5%"></i></div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><span><b>EUR</b></span><span class="num" style="font-family:var(--mono);color:var(--navy);font-weight:700">2.5%</span></div>
      <div class="bar"><i style="width:2.5%"></i></div>
      <div class="divider"></div>
      <div class="muted" style="font-size:12px">FX exposure · Hedged via swap to AED · effective duration 4.2y · net carry <b style="color:var(--success)">+18bps</b></div>
    </div>
  </div>
</div>

<!-- UPCOMING MATURITIES -->
<div class="card mt-14">
  <h3 class="section">
    <span class="section-ico">⏱</span>
    <span class="section-title">Upcoming Maturities &amp; Resets</span>
    <span class="section-sub">next 4 events · monitored by FAB Treasury</span>
  </h3>
  <div style="margin-top:10px">
    <div class="event-row"><span class="when">Q3 2026</span><span class="what">RCF interest reset · margin step</span><span class="amt">AED 0.05B</span></div>
    <div class="event-row"><span class="when">Mar 2027</span><span class="what">LC tranche refinancing window opens</span><span class="amt">AED 0.30B</span></div>
    <div class="event-row"><span class="when">Sep 2028</span><span class="what">Term Loan amortisation begins · 5y grace</span><span class="amt">AED 0.45B</span></div>
    <div class="event-row"><span class="when">Mar 2030</span><span class="what">Term Loan bullet maturity</span><span class="amt">AED 3.50B</span></div>
  </div>
</div>

<!-- 4 DEPOSIT KPIs -->
<div class="metrics-group mt-14">
<div class="grid g-4">
  <div class="card kpi">
    <div class="top"><span class="lbl">Total FAB Deposits</span></div>
    <div class="big"><span class="ccy">AED</span>3.55<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">6 accounts · multi-tenor</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">FAB AUM</span></div>
    <div class="big"><span class="ccy">AED</span>4.45<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">inc. escrow + sweeps</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">Other Banks</span></div>
    <div class="big"><span class="ccy">AED</span>2.83<span style="font-size:18px;color:var(--muted)">B</span></div>
    <div class="foot">3 deposit relationships</div>
  </div>
  <div class="card kpi">
    <div class="top"><span class="lbl">FAB Wallet Share</span><span class="mini-pill pill-green">71%</span></div>
    <div class="big">71<span style="font-size:18px;color:var(--muted)">%</span></div>
    <div class="foot">of corporate deposits</div>
  </div>
</div>
</div><!-- /.metrics-group -->

<!-- TENOR MIX + CURRENCY SPLIT -->
<div class="grid g-2 mt-14">
  <div class="card">
    <h3 class="section">
      <span class="section-ico">◔</span>
      <span class="section-title">Tenor Mix</span>
      <span class="section-sub">deposit ladder</span>
    </h3>
    <div class="donut-wrap" style="margin-top:14px">
      <div class="donut">
        <svg width="160" height="160" viewBox="0 0 160 160">
          <circle cx="80" cy="80" r="62" fill="none" stroke="#EEF0F3" stroke-width="22"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#002347" stroke-width="22" stroke-dasharray="159.7 389.5"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#0073B7" stroke-width="22" stroke-dasharray="140.2 389.5" stroke-dashoffset="-159.7"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#107C10" stroke-width="22" stroke-dasharray="27.3 389.5" stroke-dashoffset="-299.9"/>
          <circle cx="80" cy="80" r="62" fill="none" stroke="#5b6878" stroke-width="22" stroke-dasharray="62.3 389.5" stroke-dashoffset="-327.2"/>
        </svg>
        <div class="center"><div><div class="pct">3.55B</div><div class="lbl">AED · FAB</div></div></div>
      </div>
      <div class="legend">
        <div class="row"><span class="sw" style="background:#002347"></span><span class="lab"><b>On call</b></span><span class="num">41%</span></div>
        <div class="row"><span class="sw" style="background:#0073B7"></span><span class="lab"><b>Term</b></span><span class="num">36%</span></div>
        <div class="row"><span class="sw" style="background:#107C10"></span><span class="lab"><b>Escrow</b></span><span class="num">7%</span></div>
        <div class="row"><span class="sw" style="background:#5b6878"></span><span class="lab"><b>Money Market</b></span><span class="num">16%</span></div>
      </div>
    </div>
  </div>

  <div class="card">
    <h3 class="section">
      <span class="section-ico">¤</span>
      <span class="section-title">Currency Split</span>
      <span class="section-sub">across deposit base</span>
    </h3>
    <div style="margin-top:14px">
      <div class="row" style="justify-content:space-between"><span><b>AED</b> <span class="muted">73%</span></span><span class="num" style="font-family:var(--mono);color:var(--navy);font-weight:700">AED 2.96B</span></div>
      <div class="bar gold"><i style="width:73%"></i></div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><span><b>FX</b> <span class="muted">~22%</span></span><span class="num" style="font-family:var(--mono);color:var(--navy);font-weight:700">AED 881M</span></div>
      <div class="bar"><i style="width:22%"></i></div>
      <div class="row" style="justify-content:space-between;margin-top:10px"><span><b>Other</b> <span class="muted">5%</span></span><span class="num" style="font-family:var(--mono);color:var(--navy);font-weight:700">AED 200M</span></div>
      <div class="bar green"><i style="width:5%"></i></div>
    </div>
  </div>
</div>

<!-- DEPOSITS WITH FAB -->
<div class="card mt-14">
  <h3 class="section">
    <span class="section-ico">▦</span>
    <span class="section-title">Deposits &amp; Liabilities with FAB</span>
    <span class="section-sub">6 accounts</span>
    <span class="section-right"><span class="mini-pill pill-green">AED 3.55B</span></span>
  </h3>
  <div style="margin-top:8px">
    <div class="dep-row"><span>Account</span><span class="right">Average</span><span class="right">EOP</span><span class="right">Rate</span><span class="right">Tenor / Mat</span></div>
    <div class="dep-row">
      <div><div class="dep-name">AED Current</div><div class="acct">1011-0289-3300</div></div>
      <span class="v">AED 320M</span><span class="v">AED 412M</span><span class="v">0.00%</span><span class="v">On call</span>
    </div>
    <div class="dep-row">
      <div><div class="dep-name">FX Operating</div><div class="acct">7700-1182-0011</div></div>
      <span class="v">AED 312M</span><span class="v">AED 338M</span><span class="v">0.00%</span><span class="v">On call</span>
    </div>
    <div class="dep-row">
      <div><div class="dep-name">Call Deposit AED</div><div class="acct">— · sweep</div></div>
      <span class="v">AED 1.20B</span><span class="v">AED 1.20B</span><span class="v">EIBOR-25bps</span><span class="v">On call</span>
    </div>
    <div class="dep-row">
      <div><div class="dep-name">Term Deposit 6M</div><div class="acct">EIBOR+5bps</div></div>
      <span class="v">AED 800M</span><span class="v">AED 800M</span><span class="v">4.55%</span><span class="v">12 Aug 2026</span>
    </div>
    <div class="dep-row">
      <div><div class="dep-name">Murabaha 12M</div><div class="acct">Islamic</div></div>
      <span class="v">AED 500M</span><span class="v">AED 500M</span><span class="v">4.85%</span><span class="v">04 Nov 2026</span>
    </div>
    <div class="dep-row">
      <div><div class="dep-name">Project Escrow · Ruwais Phase 2</div><div class="acct" title="Covenant min AED 200M · current AED 240M · 17% buffer">covenant min 200M · 17% buffer <span class="mini-pill pill-amber" style="margin-left:6px" title="Covenant min AED 200M · current AED 240M · 17% buffer">AMBER</span></div></div>
      <span class="v">AED 240M</span><span class="v">AED 240M</span><span class="v">4.10%</span><span class="v">project-linked</span>
    </div>
  </div>
</div>

<!-- OTHER BANKS DEPOSITS -->
<div class="card mt-14">
  <h3 class="section">
    <span class="section-ico">⌗</span>
    <span class="section-title">Deposits with Other Banks</span>
    <span class="section-sub">3 relationships</span>
    <span class="section-right"><span class="mini-pill pill-navy">AED 2.83B</span></span>
  </h3>
  <div style="margin-top:8px">
    <div class="dep-row"><span>Bank · Type</span><span class="right">Balance</span><span class="right">Rate</span><span class="right">Tenor</span><span class="right"></span></div>
    <div class="dep-row">
      <div><div class="dep-name">Emirates NBD</div><div class="acct">Term Deposit</div></div>
      <span class="v">AED 1.5B</span><span class="v">~4.45%</span><span class="v">~5 months</span><span class="v"></span>
    </div>
    <div class="dep-row selected">
      <div><div class="dep-name">HSBC</div><div class="acct">Money Market</div></div>
      <span class="v">AED 735M</span><span class="v">SOFR+2bps</span><span class="v">O/N + 7D</span><span class="v"></span>
    </div>
    <div class="dep-row">
      <div><div class="dep-name">Commercial Bank of Dubai</div><div class="acct">Call Deposit</div></div>
      <span class="v">AED 600M</span><span class="v">EIBOR-30bps</span><span class="v">On call</span><span class="v"></span>
    </div>
  </div>
</div>

</div><!-- /#tab-liabilities -->

</div><!-- /wrap -->

<script>
// Collapse the host model-driven form header (supported Xrm API). Falls back
// gracefully when this page is opened outside of D365.
function collapseFormHeader(ev){
  if(ev) ev.preventDefault();
  var collapsed = false;
  try{
    // Walk parent frames looking for a form context
    var ctx = null;
    var frames = [window.parent, window.top];
    for(var i=0;i<frames.length && !ctx;i++){
      try{
        var fw = frames[i];
        if(fw && fw.Xrm){
          if(fw.Xrm.Page && fw.Xrm.Page.ui && fw.Xrm.Page.ui.headerSection){
            ctx = fw.Xrm.Page; // legacy supported
          } else if(fw.Xrm.Utility && typeof fw.Xrm.Utility.getPageContext === 'function'){
            // try formContext via current page (UCI)
            try{ ctx = fw.Xrm.Page; }catch(e){}
          }
        }
      }catch(e){}
    }
    if(ctx && ctx.ui && ctx.ui.headerSection){
      // Supported API: hide body, command bar, tab navigator of header section
      ctx.ui.headerSection.setBodyVisible(false);
      ctx.ui.headerSection.setCommandBarVisible(false);
      ctx.ui.headerSection.setTabNavigatorVisible(false);
      collapsed = true;
    }
  }catch(err){ console.warn('collapseFormHeader failed:',err); }

  var btn = ev && ev.currentTarget;
  if(btn){
    btn.textContent = collapsed ? '▾' : '▴';
    btn.title = collapsed ? 'Form header collapsed (click to attempt restore)' : 'Form header API not available (not hosted in D365)';
    if(!collapsed){
      btn.style.background = 'rgba(228,0,43,.4)';
      setTimeout(function(){ btn.style.background=''; }, 1200);
    } else {
      btn.onclick = function(e){
        e.preventDefault();
        try{
          var fw = window.parent || window.top;
          if(fw && fw.Xrm && fw.Xrm.Page && fw.Xrm.Page.ui && fw.Xrm.Page.ui.headerSection){
            fw.Xrm.Page.ui.headerSection.setBodyVisible(true);
            fw.Xrm.Page.ui.headerSection.setCommandBarVisible(true);
            fw.Xrm.Page.ui.headerSection.setTabNavigatorVisible(true);
          }
        }catch(e){}
        btn.textContent='▴';
        btn.onclick=function(ev){ collapseFormHeader(ev); };
      };
    }
  }
}
</script>
<script>
// Tab switching
document.querySelectorAll('.tab').forEach(t=>{
  t.addEventListener('click',()=>{
    document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));
    document.querySelectorAll('.tabpane').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    document.getElementById('tab-'+t.dataset.tab).classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
  });
});

// Expandable facility rows
const facilityDetails = {
  'Term Loan · Project Finance': {
    rate:'EIBOR + 145 bps',
    margin:'1.45%',
    security:'Senior secured · pledge over Ruwais Phase 1 assets',
    covenants:'DSCR ≥ 1.20× · Net Debt/EBITDA ≤ 2.75×',
    nextEvent:'Sep 2028 · amortisation starts',
    counterparty:'ADNOC Refining & Petrochemicals',
    note:'5-year grace · bullet maturity Mar 2030 · syndication candidate for AED 1.5B reduction.'
  },
  'Revolving Credit Facility':{
    rate:'EIBOR + 95 bps',
    margin:'0.95%',
    security:'Negative pledge · pari passu',
    covenants:'Interest cover ≥ 4.0× · Liquidity ≥ AED 500M',
    nextEvent:'Q3 2026 · margin reset',
    counterparty:'ADNOC Group Treasury',
    note:'Committed 36 months · auto-renewable · 67.5% drawn for WC seasonality.'
  },
  'Letters of Credit':{
    rate:'Commission 0.65% p.a.',
    margin:'65 bps',
    security:'Cash margin 5% · counter-indemnity',
    covenants:'Per-issuance approval matrix',
    nextEvent:'Rolling · 12m revolving',
    counterparty:'Trade counterparties · global',
    note:'Sight + usance LCs · 30-180 day tenors · sukuk-compliant tranche available.'
  },
  'Letters of Guarantee':{
    rate:'Commission 0.85% p.a.',
    margin:'85 bps',
    security:'Counter-indemnity · cash margin 10%',
    covenants:'Per-beneficiary approval',
    nextEvent:'On expiry of underlying contract',
    counterparty:'Project owners · regulators',
    note:'Performance + advance payment + retention guarantees · 12-24m tenor.'
  },
  'Emirates NBD':{rate:'EIBOR + 165 bps',margin:'1.65%',security:'Pari passu senior',covenants:'Group covenants',nextEvent:'Mar 2029 maturity',counterparty:'Emirates NBD',note:'Bilateral term loan · 5y tenor · 2nd largest other-bank position.'},
  'HSBC Middle East':{rate:'EIBOR + 110 bps',margin:'1.10%',security:'Unsecured',covenants:'Group covenants',nextEvent:'Q2 2027 reset',counterparty:'HSBC Middle East',note:'Committed RCF · likely refinance target in next syndication.'},
  'Standard Chartered':{rate:'EIBOR + 155 bps',margin:'1.55%',security:'Pari passu senior',covenants:'Group covenants',nextEvent:'Dec 2028 maturity',counterparty:'Standard Chartered',note:'Bilateral term loan · USD tranche AED-swapped.'},
  'Citi':{rate:'Commission 0.75% p.a.',margin:'75 bps',security:'Counter-indemnity',covenants:'Trade limits',nextEvent:'Rolling 12m',counterparty:'Citi',note:'Trade finance LCs for imports of feedstock.'},
  '9 other lenders':{rate:'Mixed 95-180 bps',margin:'mixed',security:'Mixed',covenants:'Bilateral terms',nextEvent:'Staggered 2026-2031',counterparty:'GCC + intl banks',note:'Bilateral + club positions · diluted concentration.'}
};

function buildFacilityDetails(d){
  return \`<div class="details-grid">
    <div><div class="lbl">Pricing</div><div class="val">\${d.rate}</div></div>
    <div><div class="lbl">Margin</div><div class="val">\${d.margin}</div></div>
    <div><div class="lbl">Security</div><div class="val">\${d.security}</div></div>
    <div><div class="lbl">Covenants</div><div class="val">\${d.covenants}</div></div>
    <div><div class="lbl">Next event</div><div class="val">\${d.nextEvent}</div></div>
    <div style="grid-column:span 3"><div class="lbl">Counterparty</div><div class="val">\${d.counterparty}</div></div>
  </div><div class="note">\${d.note}</div>\`;
}

// Fallback: build details from row's own DOM (works for dynamic accounts like First Solar)
function buildFacilityDetailsFromRow(row){
  const name = row.querySelector('.fac-name')?.textContent?.trim() || '';
  const sub  = row.querySelector('.fac-sub')?.textContent?.trim() || '';
  const valCells = row.querySelectorAll('.fac-val, .v, .right');
  const numbers = Array.from(valCells).map(e=>e.textContent.trim()).filter(t=>/[0-9]/.test(t));
  return \`<div class="details-grid">
    <div><div class="lbl">Facility</div><div class="val">\${name||'—'}</div></div>
    <div><div class="lbl">Type / Tenor</div><div class="val">\${sub||'—'}</div></div>
    <div><div class="lbl">Limit / Drawn</div><div class="val">\${numbers.slice(0,2).join(' · ')||'—'}</div></div>
    <div><div class="lbl">Counterparty</div><div class="val">FAB · Corporate Coverage</div></div>
  </div><div class="note">Live exposure pulled from facility record · click again to collapse.</div>\`;
}

document.addEventListener('click', e=>{
  const row = e.target.closest && e.target.closest('.facility');
  if(!row) return;
  const name=row.querySelector('.fac-name')?.textContent?.trim();
  const data=facilityDetails[name];
  let next=row.nextElementSibling;
  if(next && next.classList.contains('details')){
    next.classList.toggle('open');
    row.classList.toggle('open');
  } else {
    const d=document.createElement('div');
    d.className='details open';
    d.innerHTML = data ? buildFacilityDetails(data) : buildFacilityDetailsFromRow(row);
    row.after(d);
    row.classList.add('open');
  }
});
document.querySelectorAll('.facility').forEach(r=>r.style.cursor='pointer');

// Expandable deposit rows
const depositDetails = {
  'AED Current':{purpose:'Operating cash · daily settlements',sweep:'Auto-sweep to call deposit at AED 200M trigger',balance30d:'avg AED 320M · peak AED 484M',signatories:'Group Treasurer + 2 panel A',note:'Primary operating account · ADNOC Group HoldCo'},
  'FX Operating':{purpose:'USD / EUR settlements · feedstock + offtake',sweep:'Daily sweep to multi-currency notional pool',balance30d:'avg AED 312M · low volatility',signatories:'Treasury panel B',note:'Hedged FX exposure via deliverable forwards'},
  'Call Deposit AED':{purpose:'Surplus liquidity · breakable on demand',sweep:'Cascaded from current account',balance30d:'AED 1.20B stable',signatories:'Treasurer',note:'EIBOR-25bps · serves as cash buffer for DSCR'},
  'Term Deposit 6M':{purpose:'Yield enhancement · matched tenor',sweep:'Auto-rollover at maturity',balance30d:'AED 800M flat',signatories:'Treasurer + CFO sign-off',note:'Booked 12 Feb 2026 · matures 12 Aug 2026'},
  'Murabaha 12M':{purpose:'Sharia-compliant placement · Sukuk-eligible',sweep:'None · held to maturity',balance30d:'AED 500M flat',signatories:'Treasurer + Sharia compliance',note:'Commodity Murabaha via FAB Islamic · profit rate 4.85%'},
  'Project Escrow · Ruwais Phase 2':{purpose:'Project receipts waterfall account',sweep:'Waterfall: debt service > sponsor distribution',balance30d:'AED 240M (covenant min AED 200M)',signatories:'Trustee + 2 lender reps',note:'Covenant amber · monitor monthly to avoid breach'},
  'Emirates NBD':{purpose:'Diversification term placement',sweep:'None',balance30d:'AED 1.5B flat',signatories:'Treasurer',note:'5-month tenor · matures Oct 2026 · candidate to win back to FAB'},
  'HSBC':{purpose:'USD money market · global liquidity',sweep:'Rolled overnight + 7-day',balance30d:'AED 735M',signatories:'Treasury panel B',note:'SOFR+2bps · low yield vs FAB AED placement · target for transfer'},
  'Commercial Bank of Dubai':{purpose:'Tactical relationship deposit',sweep:'None',balance30d:'AED 600M',signatories:'Treasurer',note:'On call · low strategic value · candidate for wallet shift'}
};

function buildDepositDetails(d){
  return \`<div class="details-grid">
    <div><div class="lbl">Purpose</div><div class="val">\${d.purpose}</div></div>
    <div><div class="lbl">Sweep / Rollover</div><div class="val">\${d.sweep}</div></div>
    <div><div class="lbl">30d Balance</div><div class="val">\${d.balance30d}</div></div>
    <div><div class="lbl">Signatories</div><div class="val">\${d.signatories}</div></div>
  </div><div class="note">\${d.note}</div>\`;
}

// Fallback: build deposit details from row's own DOM (works for any client + other-bank rows)
function buildDepositDetailsFromRow(row){
  const name = row.querySelector('.dep-name')?.textContent?.trim() || '';
  const cells = Array.from(row.querySelectorAll('span, div')).map(e=>e.textContent.trim()).filter(Boolean);
  const numbers = cells.filter(t=>/[0-9]/.test(t) && t.length < 30);
  return \`<div class="details-grid">
    <div><div class="lbl">Account / Bank</div><div class="val">\${name||'—'}</div></div>
    <div><div class="lbl">Average · EOP</div><div class="val">\${numbers.slice(0,2).join(' · ')||'—'}</div></div>
    <div><div class="lbl">Rate / Tenor</div><div class="val">\${numbers.slice(2,4).join(' · ')||'—'}</div></div>
    <div><div class="lbl">Signatories</div><div class="val">Treasury panel · per mandate</div></div>
  </div><div class="note">Live balance from deposit record · click again to collapse.</div>\`;
}

document.addEventListener('click', e=>{
  const row = e.target.closest && e.target.closest('.dep-row');
  if(!row) return;
  if(!row.querySelector('.dep-name')) return; // skip header rows
  const name=row.querySelector('.dep-name')?.textContent?.trim();
  const data=depositDetails[name];
  let next=row.nextElementSibling;
  if(next && next.classList.contains('details')){
    next.classList.toggle('open');
  } else {
    const d=document.createElement('div');
    d.className='details open';
    d.innerHTML = data ? buildDepositDetails(data) : buildDepositDetailsFromRow(row);
    row.after(d);
  }
});
document.querySelectorAll('.dep-row').forEach(r=>{ if(r.querySelector('.dep-name')) r.style.cursor='pointer'; });

// Sparkline interactivity — hover dot + tooltip
document.querySelectorAll('.kpi .spark').forEach(svg=>{
  const card=svg.closest('.kpi');
  const poly=svg.querySelector('polyline');
  if(!poly) return;
  const pts=poly.getAttribute('points').trim().split(/\\s+/).map(p=>{const [x,y]=p.split(',').map(Number);return {x,y};});
  // animate draw on load
  const len=poly.getTotalLength();
  poly.style.strokeDasharray=len;
  poly.style.strokeDashoffset=len;
  poly.style.transition='stroke-dashoffset 1.4s ease-out';
  requestAnimationFrame(()=>{requestAnimationFrame(()=>{poly.style.strokeDashoffset=0;});});
  // add fill area under line
  const color=poly.getAttribute('stroke')||'#002347';
  const ns='http://www.w3.org/2000/svg';
  const grad=document.createElementNS(ns,'linearGradient');
  const gradId='grad-'+Math.random().toString(36).slice(2,8);
  grad.setAttribute('id',gradId);grad.setAttribute('x1','0');grad.setAttribute('x2','0');grad.setAttribute('y1','0');grad.setAttribute('y2','1');
  grad.innerHTML=\`<stop offset="0%" stop-color="\${color}" stop-opacity=".35"/><stop offset="100%" stop-color="\${color}" stop-opacity="0"/>\`;
  const defs=document.createElementNS(ns,'defs');defs.appendChild(grad);svg.appendChild(defs);
  const area=document.createElementNS(ns,'polygon');
  const areaPts=[...pts.map(p=>\`\${p.x},\${p.y}\`),'120,34','0,34'].join(' ');
  area.setAttribute('points',areaPts);area.setAttribute('fill',\`url(#\${gradId})\`);area.setAttribute('opacity','0');
  svg.insertBefore(area,poly);
  setTimeout(()=>{area.style.transition='opacity .6s ease';area.setAttribute('opacity','1');},1200);
  // hover dot
  const dot=document.createElementNS(ns,'circle');
  dot.setAttribute('r','3');dot.setAttribute('fill','#fff');dot.setAttribute('stroke',color);dot.setAttribute('stroke-width','2');
  dot.classList.add('spark-dot');svg.appendChild(dot);
  // tooltip
  const tip=document.createElement('div');tip.className='spark-tip';card.style.position='relative';card.appendChild(tip);
  svg.addEventListener('mousemove',e=>{
    const rect=svg.getBoundingClientRect();
    const xv=((e.clientX-rect.left)/rect.width)*120;
    const nearest=pts.reduce((a,b)=>Math.abs(b.x-xv)<Math.abs(a.x-xv)?b:a);
    dot.setAttribute('cx',nearest.x);dot.setAttribute('cy',nearest.y);
    // value = inverted y (higher = bigger)
    const idx=pts.indexOf(nearest);
    const labels=['M1','M2','M3','M4','M5','M6','M7','M8','M9','M10','M11'];
    tip.textContent=labels[idx]||'';
    const cardRect=card.getBoundingClientRect();
    tip.style.left=(e.clientX-cardRect.left)+'px';
    tip.style.top=(e.clientY-cardRect.top)+'px';
  });
});

// "Save Changes" wiring (visual only)
document.querySelectorAll('.btn.primary').forEach(b=>b.addEventListener('click',()=>{
  const t=b.textContent;b.textContent='✓ Saved';b.style.background='var(--success)';b.style.borderColor='var(--success)';
  setTimeout(()=>{b.textContent=t;b.style.background='';b.style.borderColor='';},1500);
}));
</script>
</body>
</html>
`;
