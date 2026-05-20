@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=Inter:wght@300;400;500;600;700&display=swap');
:root{
  --bg:#050c18;--s1:#0a1628;--s2:#0f1e35;--s3:#162440;
  --green:#00d4aa;--red:#ff4757;--blue:#4488ff;--yellow:#ffb300;--purple:#9b59ef;--orange:#ff6b35;
  --green-l:rgba(0,212,170,.1);--red-l:rgba(255,71,87,.1);--blue-l:rgba(68,136,255,.1);
  --yellow-l:rgba(255,179,0,.1);--purple-l:rgba(155,89,239,.1);
  --text:#eef2ff;--muted:#5a7399;--border:rgba(100,140,200,.09);
  --r:16px;--rs:12px;
  --safe-top:env(safe-area-inset-top,44px);--safe-bot:env(safe-area-inset-bottom,34px);--nav-h:70px;
  --shadow:0 8px 32px rgba(0,0,0,.4);
  --glow-green:0 0 20px rgba(0,212,170,.2);
  --glow-blue:0 0 20px rgba(68,136,255,.2);
  --font-main:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;
  --font-display:'Syne',var(--font-main);
  --fs-2xs:11px;--fs-xs:12px;--fs-sm:13px;--fs-md:14px;--fs-base:15px;--fs-lg:18px;--fs-xl:20px;--fs-2xl:28px;
  --fw-regular:400;--fw-medium:500;--fw-semibold:600;--fw-bold:700;--fw-xbold:800;
  --lh-tight:1.2;--lh-normal:1.45;--lh-relaxed:1.6;
  --ls-tight:-.02em;--ls-normal:0;--ls-wide:.02em;
  --space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:20px;--space-6:24px;--space-7:32px;
}
*{margin:0;padding:0;box-sizing:border-box;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none}
html{height:100%;background:var(--bg);font-size:16px;-webkit-text-size-adjust:100%}\nbody{height:100%;background:var(--bg);color:var(--text);font-family:var(--font-main);font-size:var(--fs-md);font-weight:var(--fw-regular);line-height:var(--lh-normal);letter-spacing:var(--ls-normal);text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;overflow:hidden;position:fixed;width:100%}
#root{display:flex;flex-direction:column;height:100%;max-width:430px;width:100%;margin:0 auto;position:relative;overflow:hidden;}

button,input,select,textarea{font:inherit;letter-spacing:inherit}
input,select,textarea{line-height:1.4}
h1,h2,h3,h4,h5,h6{font-family:var(--font-display);line-height:var(--lh-tight);letter-spacing:var(--ls-tight);margin:0}
p,span,small,label,div{letter-spacing:inherit}
label,.label,.form-label{font-size:var(--fs-xs);font-weight:var(--fw-medium);line-height:var(--lh-normal)}
.text-muted{color:var(--muted)}
.num, .money, .bal-val, .saldo-val, .item-amt, .kv-value, .budget-spent, .ins-val{font-variant-numeric:tabular-nums lining-nums}
.sb-safe{height:var(--safe-top);background:var(--bg);flex-shrink:0}

/* ── AUTH SCREEN ── */
#authScreen{position:fixed;inset:0;z-index:9999;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;overflow-y:auto;width:100%;box-sizing:border-box;}
#authScreen.hidden{display:none}



.auth-logo{font-family:var(--font-display);font-size:40px;font-weight:var(--fw-xbold);line-height:1.05;letter-spacing:-.04em;background:linear-gradient(135deg,var(--green) 0%,var(--blue) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:6px;text-align:center;letter-spacing:-1px}
.auth-tagline{font-size:var(--fs-sm);font-weight:var(--fw-regular);letter-spacing:.01em;color:var(--muted);text-align:center;margin-bottom:40px;line-height:1.6}
.auth-tabs{display:flex;background:var(--s2);border-radius:var(--rs);padding:4px;margin-bottom:24px;width:100%}
.auth-tab{flex:1;padding:10px;text-align:center;border-radius:9px;font-size:var(--fs-sm);font-weight:var(--fw-semibold);letter-spacing:.01em;cursor:pointer;transition:all .2s;color:var(--muted)}
.auth-tab.active{background:var(--s3);color:var(--text)}
.auth-inp{width:100%;background:var(--s2);border:1.5px solid var(--border);border-radius:12px;padding:14px 16px;color:var(--text);font-size:var(--fs-base);font-family:var(--font-main);font-weight:var(--fw-medium);outline:none;margin-bottom:12px;-webkit-appearance:none;transition:all .2s}
.auth-inp:focus{border-color:var(--green);box-shadow:0 0 0 3px rgba(0,212,170,.12);background:var(--s3);}
.auth-inp::placeholder{color:var(--muted)}
.auth-btn{width:100%;padding:15px;border:none;border-radius:12px;background:var(--green);color:#fff;font-size:var(--fs-base);font-weight:var(--fw-bold);cursor:pointer;font-family:var(--font-main);margin-top:4px;transition:all .15s;letter-spacing:.01em}
.auth-btn:active{opacity:.85;transform:scale(.98)}
.auth-btn.secondary{background:var(--s2);color:var(--muted);border:1px solid var(--border);margin-top:10px}
.auth-divider{display:flex;align-items:center;gap:12px;margin:16px 0;color:var(--muted);font-size:12px}
.auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:var(--border)}
.auth-google{width:100%;padding:13px;border:1px solid var(--border);border-radius:var(--rs);background:var(--s2);color:var(--text);font-size:14px;font-weight:500;cursor:pointer;font-family:'Inter',sans-serif;display:flex;align-items:center;justify-content:center;gap:10px;transition:background .2s}
.auth-google:active{background:var(--s3)}
.auth-err{color:var(--red);font-size:12px;text-align:center;margin-top:8px;min-height:18px}
.auth-ok{color:var(--green);font-size:12px;text-align:center;margin-top:8px}
.auth-footer{font-size:11px;color:var(--muted);text-align:center;margin-top:20px;line-height:1.6}

/* ── PIN SCREEN ── */
#pinScreen{position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;z-index:9998;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;max-width:430px;padding:40px 30px calc(var(--safe-bot)+20px);}
#pinScreen.hidden{display:none}
.pin-logo{font-family:'Syne',sans-serif;font-size:32px;font-weight:800;background:linear-gradient(90deg,var(--green),var(--blue));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:6px}
.pin-subtitle{font-size:13px;color:var(--muted);margin-bottom:34px;text-align:center;line-height:1.5}
.pin-dots{display:flex;gap:14px;margin-bottom:28px}
.pin-dot{width:15px;height:15px;border-radius:50%;border:2px solid var(--muted);background:transparent;transition:all .18s}
.pin-dot.filled{background:var(--green);border-color:var(--green);transform:scale(1.1)}
.pin-dot.error{background:var(--red);border-color:var(--red)}
.pin-dot.shake{animation:shake .4s ease}
@keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}
.pin-hint{font-size:12px;color:var(--muted);margin-bottom:24px;min-height:18px;text-align:center}
.pin-hint.err{color:var(--red)}.pin-hint.ok{color:var(--green)}
.pin-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:280px}
.pin-key{background:var(--s2);border:1px solid var(--border);border-radius:var(--r);padding:16px 10px;text-align:center;cursor:pointer;font-family:'Syne',sans-serif;font-size:22px;font-weight:700;transition:transform .1s,background .15s;user-select:none;-webkit-user-select:none}
.pin-key:active{transform:scale(.91);background:var(--s3)}
.pin-key.del{font-size:18px;color:var(--muted)}
.pin-key.empty{background:transparent;border-color:transparent;pointer-events:none}
.pin-steps{font-size:11px;color:var(--muted);margin-top:16px;text-align:center}
.pin-skip{margin-top:12px;font-size:13px;color:var(--muted);text-decoration:underline;cursor:pointer}

/* ── LOADING SPLASH ── */
#splash{position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;z-index:10000;background:var(--bg);display:flex;flex-direction:column;align-items:center;justify-content:center;max-width:430px;}
#splash.hidden{display:none}
.splash-logo{font-family:'Syne',sans-serif;font-size:52px;font-weight:800;background:linear-gradient(135deg,var(--green) 0%,var(--blue) 60%,var(--purple) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:splashPulse 2s ease-in-out infinite;letter-spacing:-1px;}
@keyframes splashPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.7;transform:scale(.96)}}
.splash-msg{font-size:13px;color:var(--muted);margin-top:12px}
.spinner{width:32px;height:32px;border:3px solid rgba(0,212,170,.15);border-top-color:var(--green);border-radius:50%;animation:spin .7s linear infinite;margin-top:24px;box-shadow:var(--glow-green);}
@keyframes spin{to{transform:rotate(360deg)}}

/* ── SYNC INDICATOR ── */
.sync-bar{position:fixed;top:calc(var(--safe-top) - 4px);left:50%;transform:translateX(-50%);width:100%;max-width:430px;height:2px;background:linear-gradient(90deg,var(--green),var(--blue),var(--purple));z-index:999;transform:scaleX(0);transform-origin:left;transition:transform .3s ease;opacity:0;box-shadow:0 0 8px rgba(0,212,170,.5);}
.sync-bar.active{transform:scaleX(1);opacity:1}
.sync-bar.done{transform:scaleX(1);animation:syncDone .5s forwards}
@keyframes syncDone{0%{opacity:1;transform:scaleX(1)}100%{opacity:0;transform:scaleX(1)}}

/* ── TOP BAR ── */
.topbar{background:rgba(5,12,24,.95);padding:12px 16px;flex-shrink:0;border-bottom:1px solid var(--border);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);}
.topbar-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:11px}
.appname{font-family:var(--font-display);font-size:22px;font-weight:var(--fw-xbold);line-height:1.1;background:linear-gradient(135deg,var(--green) 0%,var(--blue) 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;letter-spacing:-.3px}
.topbar-right{display:flex;align-items:center;gap:6px}
.date-pill{font-size:10px;color:var(--muted);background:var(--s2);padding:4px 10px;border-radius:20px;border:1px solid var(--border);letter-spacing:.2px}
.icon-btn{background:var(--s2);border:1px solid var(--border);border-radius:10px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;flex-shrink:0;color:var(--muted)}
.icon-btn:active{transform:scale(.88);background:var(--s3)}
.icon-btn svg{width:16px;height:16px;stroke:currentColor;stroke-width:2;fill:none}
.online-dot{width:7px;height:7px;border-radius:50%;background:var(--green);flex-shrink:0;transition:background .4s;box-shadow:0 0 6px var(--green)}
.online-dot.offline{background:var(--red);box-shadow:0 0 6px var(--red)}
.bal-row{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;margin-bottom:8px}
.bal-box{background:var(--s2);border-radius:11px;padding:8px 10px;border:1px solid var(--border)}
.bal-lbl{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:4px;font-weight:var(--fw-semibold)}
.bal-val{font-family:var(--font-display);font-size:13px;font-weight:var(--fw-xbold);line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.saldo-bar{background:linear-gradient(135deg,var(--s2),var(--s3));border-radius:12px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;border:1px solid rgba(59,130,246,.15);cursor:pointer;box-shadow:inset 0 1px 0 rgba(255,255,255,.04)}
.saldo-lbl{font-size:var(--fs-xs);color:var(--muted);display:flex;align-items:center;gap:5px;font-weight:var(--fw-medium);letter-spacing:.01em}
.saldo-val{font-family:var(--font-display);font-size:22px;font-weight:var(--fw-xbold);letter-spacing:-.03em;line-height:1.05}
.mask{display:inline-block;background:currentColor;opacity:.2;border-radius:4px;height:13px;width:55px;vertical-align:middle;animation:pulse 2s infinite}
.mask-name{display:inline-block;background:var(--muted);opacity:.3;border-radius:4px;height:12px;width:60px;vertical-align:middle}
@keyframes pulse{0%,100%{opacity:.17}50%{opacity:.3}}

/* ── CONTENT + NAV ── */
.content{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:0;padding-bottom:calc(var(--nav-h) + var(--safe-bot) + 8px)}
.content::-webkit-scrollbar{display:none}
.page{display:none;padding:15px}
.page.active{display:block;animation:fadeIn .17s ease}
@keyframes fadeIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
.nav{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;height:calc(var(--nav-h) + var(--safe-bot));background:rgba(5,12,24,.97);border-top:1px solid rgba(100,140,200,.12);display:flex;align-items:flex-start;padding-top:8px;backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);z-index:50;}
.nav-item{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:2px 1px;transition:all .2s;user-select:none;position:relative}
.nav-item:active{opacity:.5}
.nav-icon{width:22px;height:22px;display:flex;align-items:center;justify-content:center;transition:all .2s}
.nav-icon svg{width:20px;height:20px;stroke:var(--muted);stroke-width:1.8;fill:none;transition:all .2s}
.nav-label{font-size:10px;font-weight:var(--fw-medium);color:var(--muted);transition:color .2s;letter-spacing:.01em}
.nav-item.active .nav-icon svg{stroke:var(--green);stroke-width:2.2}
.nav-item.active .nav-label{color:var(--green);font-weight:700}
.nav-dot{width:3px;height:3px;border-radius:50%;background:var(--green);opacity:0;transition:opacity .2s;margin-top:1px}
.nav-item.active .nav-dot{opacity:1}

/* ── COMMON ── */
.sec-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:13px}
.sec-title{font-family:var(--font-display);font-size:20px;font-weight:var(--fw-xbold);line-height:1.1;letter-spacing:-.03em}
.sec-sub{font-size:var(--fs-xs);color:var(--muted);margin-top:3px;line-height:var(--lh-relaxed)}
.btn{border:none;border-radius:10px;padding:9px 16px;font-size:var(--fs-xs);font-weight:var(--fw-semibold);cursor:pointer;font-family:var(--font-main);transition:all .15s;user-select:none;letter-spacing:.01em}
.btn:active{transform:scale(.93);opacity:.8}
.btn-green{background:var(--green);color:#fff}
.btn-red{background:var(--red);color:#fff}
.btn-blue{background:var(--blue);color:#fff}
.btn-yellow{background:var(--yellow);color:#000}
.btn-purple{background:var(--purple);color:#fff}
.btn-ghost{background:var(--s2);border:1px solid var(--border);color:var(--muted)}
.form-card{background:var(--s1);border-radius:14px;padding:14px;margin-bottom:13px;border:1px solid var(--border);display:none;box-shadow:var(--shadow)}
.form-card.open{display:block;animation:fadeIn .2s ease}
.frow{display:flex;gap:7px;margin-bottom:9px}
.frow:last-child{margin-bottom:0}
.inp{flex:1;background:var(--s2);border:1.5px solid var(--border);border-radius:10px;padding:12px 13px;color:var(--text);font-size:var(--fs-md);font-family:var(--font-main);font-weight:var(--fw-medium);outline:none;-webkit-appearance:none;transition:border-color .2s,width .2s;background-color .2s;width:100%}
.inp:focus{border-color:var(--green)}
.inp::placeholder{color:var(--muted)}
select.inp option{background:var(--s2)}
.confirm-btn{width:100%;padding:14px;margin-top:6px;border:none;border-radius:12px;font-size:var(--fs-md);font-weight:var(--fw-bold);cursor:pointer;font-family:var(--font-main);transition:all .15s;display:flex;align-items:center;justify-content:center;gap:8px;letter-spacing:.01em}
.confirm-btn:active{transform:scale(.97);opacity:.83}
.confirm-btn svg{width:16px;height:16px;stroke-width:2.2;fill:none;stroke:currentColor}
.confirm-btn.green{background:var(--green);color:#fff}
.confirm-btn.red{background:var(--red);color:#fff}
.confirm-btn.yellow{background:var(--yellow);color:#000}
.confirm-btn.blue{background:var(--blue);color:#fff}
.confirm-btn.purple{background:var(--purple);color:#fff}

/* ── LIST ── */
.item{background:var(--s2);border-radius:13px;padding:12px 14px;margin-bottom:8px;border:1px solid var(--border);display:flex;align-items:center;gap:12px;animation:fadeIn .2s ease;transition:border-color .2s}
.item:active{border-color:var(--blue)}
.item-ico{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
.item-ico svg{width:18px;height:18px;stroke-width:1.8;fill:none}
.item-info{flex:1;min-width:0}
.item-name{font-size:var(--fs-sm);font-weight:var(--fw-semibold);line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.item-meta{font-size:var(--fs-2xs);color:var(--muted);margin-top:3px;line-height:1.45;letter-spacing:.01em}
.item-amt{font-family:var(--font-display);font-size:14px;font-weight:var(--fw-bold);line-height:1.1;flex-shrink:0}
.item-acts{display:flex;flex-direction:column;gap:3px}
.abt{background:var(--s1);border:1px solid var(--border);border-radius:8px;color:var(--text);font-size:10px;padding:5px 10px;cursor:pointer;white-space:nowrap;font-family:'Inter',sans-serif;font-weight:500;transition:all .15s;display:inline-flex;align-items:center;gap:4px}
.abt:active{opacity:.55;transform:scale(.95)}
.abt svg{width:12px;height:12px;stroke-width:2;fill:none;stroke:currentColor}
.abt.pay{color:var(--green);border-color:rgba(16,185,129,.2);background:var(--green-l)}
.abt.del{color:var(--red);border-color:rgba(239,68,68,.2);background:var(--red-l)}
.abt.part{color:var(--blue);border-color:rgba(59,130,246,.2);background:var(--blue-l)}
.abt.edit{color:var(--yellow);border-color:rgba(245,158,11,.2);background:var(--yellow-l)}
.badge{font-size:9px;padding:3px 8px;border-radius:20px;font-weight:600;display:inline-block;letter-spacing:.3px;text-transform:uppercase}
.badge.paid{background:var(--green-l);color:var(--green)}
.badge.pend{background:var(--red-l);color:var(--red)}
.badge.part{background:var(--blue-l);color:var(--blue)}
.prog-wrap{height:4px;background:rgba(148,163,184,.08);border-radius:4px;margin-top:7px;overflow:hidden}
.prog-fill{height:100%;border-radius:3px;transition:width .5s ease}
.empty{text-align:center;padding:48px 20px;color:var(--muted)}
.empty-ico{font-size:42px;margin-bottom:9px}
.empty-txt{font-size:13px}

/* ── ENVELOPES ── */
.env-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}
.env-card{background:var(--s2);border-radius:var(--rs);padding:11px 12px;border:1px solid var(--border);position:relative;overflow:hidden}
.env-extra{background:linear-gradient(135deg,rgba(0,229,160,.08),rgba(77,159,255,.08));border-color:rgba(0,229,160,.2);grid-column:span 2}

/* ── DASHBOARD ── */
.dash-card{background:var(--s2);border-radius:14px;padding:16px;margin-bottom:12px;border:1px solid var(--border)}
.dash-card-title{font-family:var(--font-display);font-size:14px;font-weight:var(--fw-bold);margin-bottom:13px;letter-spacing:-.01em;color:var(--text)}
.pie-wrap{display:flex;align-items:center;gap:16px}
.legend-item{display:flex;align-items:center;gap:7px;margin-bottom:7px}
.legend-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0}
.legend-lbl{font-size:var(--fs-xs);flex:1;color:var(--text);line-height:1.45}
.legend-val{font-size:var(--fs-xs);font-weight:var(--fw-semibold)}
.bar-chart{display:flex;align-items:flex-end;gap:5px;height:75px;margin-top:4px}
.bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px}
.bar-body{width:100%;border-radius:5px 5px 0 0;min-height:3px}
.bar-lbl{font-size:8px;color:var(--muted);text-align:center}
.insights{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:13px}
.ins-pill{background:var(--s1);border:1px solid var(--border);border-radius:20px;padding:7px 12px;font-size:11px;display:flex;align-items:center;gap:5px;flex:1;min-width:120px}
.ins-ico{font-size:15px}
.ins-val{font-family:'Syne',sans-serif;font-weight:700;font-size:13px}
.ins-lbl{font-size:10px;color:var(--muted);line-height:1.35}
.stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.kv-card{background:var(--s2);border:1px solid var(--border);border-radius:var(--r);padding:14px;margin-bottom:10px;box-shadow:var(--shadow);}
.kv-title{font-size:var(--fs-xs);color:var(--muted);margin-bottom:5px;letter-spacing:.01em}
.kv-value{font-family:var(--font-display);font-size:20px;font-weight:var(--fw-xbold);line-height:1.05}
.line-chart{position:relative;height:160px;background:linear-gradient(180deg,rgba(77,159,255,.06),transparent);border:1px solid var(--border);border-radius:var(--rs);padding:10px;overflow:hidden}

/* ── BUDGET ── */
.budget-item{background:var(--s2);border-radius:var(--rs);padding:12px;margin-bottom:7px;border:1px solid var(--border)}
.budget-row{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px}
.budget-cat{display:flex;align-items:center;gap:7px;font-size:var(--fs-sm);font-weight:var(--fw-semibold);line-height:1.35}
.budget-nums{text-align:right}
.budget-spent{font-family:var(--font-display);font-size:15px;font-weight:var(--fw-bold);line-height:1.1}
.budget-limit{font-size:var(--fs-2xs);color:var(--muted);margin-top:2px;line-height:1.35}
.budget-pct{font-size:10px;font-weight:600;margin-top:2px}

/* ── HISTORY ── */
.hist-topbar{display:flex;align-items:center;gap:8px;margin-bottom:13px}
.hist-topbar .sec-title-sm{font-family:var(--font-display);font-size:18px;font-weight:var(--fw-bold);line-height:1.1;letter-spacing:-.02em;flex:1}
.hist-filter-wrap{display:flex;gap:4px}
.hist-fbt{background:var(--s2);border:1px solid var(--border);border-radius:20px;color:var(--muted);font-size:10px;font-weight:600;padding:5px 10px;cursor:pointer;font-family:'Inter',sans-serif;white-space:nowrap}
.hist-fbt.active{background:var(--s3);border-color:var(--green);color:var(--green)}
.hist-date-sep{font-size:var(--fs-2xs);font-weight:var(--fw-semibold);color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin:12px 0 7px;padding-left:2px}
.hist-item{background:var(--s2);border-radius:var(--rs);padding:10px 12px;margin-bottom:6px;border:1px solid var(--border);display:flex;align-items:center;gap:10px}
.month-filter{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 12px}

/* ── NOTES ── */
.note-card{background:var(--s2);border-radius:var(--r);padding:13px;margin-bottom:9px;border:1px solid var(--border)}
.note-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px}
.note-title{font-weight:600;font-size:13px;flex:1}
.note-body{font-size:12px;color:var(--muted);line-height:1.55}
.note-tag{display:inline-block;font-size:9px;padding:2px 8px;border-radius:20px;margin-top:5px;font-weight:500;background:rgba(167,139,250,.15);color:var(--purple)}

/* ── SETTINGS ── */
.setting-row{display:flex;justify-content:space-between;align-items:center;padding:15px 16px;background:var(--s2);border-radius:var(--r);margin-bottom:8px;border:1px solid var(--border);transition:all .2s;}
.setting-lbl{font-size:13px;font-weight:500}
.setting-sub{font-size:10px;color:var(--muted);margin-top:2px}
.setting-action{font-size:12px;color:var(--blue);cursor:pointer;font-weight:600}
.setting-action:active{opacity:.6}
.chip-row{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.chip{background:var(--s1);border:1px solid var(--border);border-radius:999px;padding:6px 12px;font-size:11px;color:var(--text);cursor:pointer;font-family:'Inter',sans-serif;font-weight:500}
.chip:active{opacity:.7;transform:scale(.95)}
.small-help{font-size:10px;color:var(--muted);margin-top:4px;line-height:1.4}
.selector-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin-bottom:12px;}
.selector-box{
  background:var(--s2);
  border:1.5px solid var(--border);
  border-radius:14px;
  padding:10px 8px;
  font-size:11px;
  font-weight:600;
  cursor:pointer;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:5px;
  min-height:64px;
  transition:all .18s;
  text-align:center;
  position:relative;
  overflow:hidden;
}
.selector-box::before{
  content:'';
  position:absolute;
  inset:0;
  background:linear-gradient(135deg,transparent,rgba(255,255,255,.03));
  opacity:0;
  transition:opacity .2s;
}
.selector-box:active{transform:scale(.94);}
.selector-box.active{
  border-color:var(--green);
  background:rgba(0,212,170,.1);
  color:var(--text);
  box-shadow:0 0 0 1px var(--green),inset 0 0 20px rgba(0,212,170,.05);
}
.selector-box.active::after{
  content:'✓';
  position:absolute;
  top:4px;right:6px;
  font-size:9px;
  color:var(--green);
  font-weight:700;
}
.selector-box .cat-emoji{font-size:20px;line-height:1;}
.selector-box .cat-name{font-size:10px;color:var(--muted);font-weight:500;line-height:1.2;}
.selector-box.active .cat-name{color:var(--green);}
.selector-box small{display:none;}
.env-subtabs{display:flex;gap:6px;margin-bottom:13px}
.auth-check{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted);margin:10px 0 6px}
.auth-check input{accent-color:#00e5a0}

.auth-row{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 0 12px}
.auth-link{font-size:12px;color:var(--blue);cursor:pointer;white-space:nowrap;font-weight:600;transition:opacity .2s,color .2s}
.auth-link:hover{opacity:.9;color:#76a9ff}
.saved-email-wrap{margin-top:12px;padding-top:4px}
.saved-email-list{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.saved-email-list .chip,.saved-email-list button,.saved-email-list span{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border-radius:999px;background:rgba(68,136,255,.1);border:1px solid rgba(68,136,255,.18);color:#cfe1ff;font-size:12px;font-weight:600}


/* ── MODAL ── */
.overlay{display:none;position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;background:rgba(0,0,0,.75);z-index:10050;align-items:flex-end;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);}
.overlay.open{display:flex}
.sheet{background:#0f1829;border-radius:24px 24px 0 0;padding:18px 18px calc(var(--safe-bot) + 22px);width:100%;border-top:1px solid rgba(255,255,255,.06);animation:slideUp .28s cubic-bezier(.32,.72,0,1)}
@keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
.sheet-handle{width:36px;height:4px;background:rgba(255,255,255,.17);border-radius:2px;margin:0 auto 15px}
.sheet-title{font-family:'Syne',sans-serif;font-size:17px;font-weight:700;margin-bottom:13px}
.m-inp{width:100%;background:var(--s2);border:1px solid var(--border);border-radius:var(--rs);padding:12px;color:var(--text);font-size:14px;font-family:'Inter',sans-serif;outline:none;margin-bottom:9px;display:block;-webkit-appearance:none}
.m-inp:focus{border-color:var(--blue)}
.m-btns{display:flex;gap:9px;margin-top:11px}
.m-btn{flex:1;padding:13px;border:none;border-radius:var(--rs);font-size:14px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif}
.m-btn:active{opacity:.73}
.m-btn.ok{background:var(--blue);color:#fff}
.m-btn.ok-green{background:var(--green);color:#000}
.m-btn.ok-red{background:var(--red);color:#fff}
.m-btn.cancel{background:var(--s2);color:var(--muted)}

/* ── TOAST ── */
.toast{position:fixed;bottom:calc(var(--nav-h) + var(--safe-bot) + 16px);left:50%;transform:translateX(-50%) translateY(18px);background:rgba(15,23,42,.95);border:1px solid rgba(148,163,184,.12);border-radius:99px;padding:10px 20px;font-size:12px;font-weight:500;opacity:0;transition:all .3s cubic-bezier(.34,1.56,.64,1);pointer-events:none;white-space:nowrap;z-index:1000;max-width:340px;text-align:center;backdrop-filter:blur(20px);box-shadow:0 8px 32px rgba(0,0,0,.4)}
.toast.show{opacity:1;transform:translateX(-50%) translateY(0)}

/* ── GUARD PIN ── */
.pin-guard{display:none;position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;z-index:800;background:rgba(5,12,24,.95);backdrop-filter:blur(10px);flex-direction:column;align-items:center;justify-content:center;padding:30px;}
.pin-guard.open{display:flex}

/* ── ATTACH ── */
.attach-area{background:var(--s1);border:1.5px dashed var(--border);border-radius:var(--rs);padding:14px;margin-bottom:9px;text-align:center;cursor:pointer;transition:border-color .2s}
.attach-area:hover{border-color:var(--blue)}
.attach-label{font-size:12px;color:var(--muted);pointer-events:none}
.attach-preview{display:none;background:var(--s1);border:1px solid var(--border);border-radius:var(--rs);padding:10px;margin-bottom:9px}
.attach-preview.show{display:block}
.attach-preview-name{font-size:12px;font-weight:600;word-break:break-word;color:var(--text)}
.attach-preview-meta{font-size:10px;color:var(--muted);margin-top:2px}
.attach-preview-thumb{margin-top:8px;max-width:100%;max-height:130px;border-radius:8px;display:block}
.attach-remove-btn{background:var(--s2);border:1px solid var(--border);border-radius:8px;color:var(--red);font-size:11px;padding:5px 10px;cursor:pointer;margin-top:8px}
.attach-pill{display:inline-flex;align-items:center;gap:4px;background:rgba(77,159,255,.12);color:var(--blue);border:1px solid rgba(77,159,255,.2);padding:3px 8px;border-radius:999px;font-size:10px;margin-top:4px;cursor:pointer;font-family:'Inter',sans-serif}

/* ── THEME ── */
/* ── COBRANÇA COLECTIVA ── */
.cobrar-overlay{display:none;position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;z-index:600;background:rgba(0,0,0,.8);backdrop-filter:blur(8px);flex-direction:column;}
.cobrar-overlay.open{display:flex;}
.cobrar-sheet{background:#182030;border-radius:22px 22px 0 0;padding:18px 18px calc(var(--safe-bot)+22px);width:100%;border-top:1px solid rgba(255,255,255,.1);animation:slideUp .28s cubic-bezier(.32,.72,0,1);overflow-y:auto;max-height:90vh;}
.cobrar-title{font-family:'Syne',sans-serif;font-size:18px;font-weight:800;margin-bottom:4px;}
.cobrar-sub{font-size:12px;color:var(--muted);margin-bottom:16px;}
.cobrar-item{display:flex;align-items:center;gap:12px;padding:11px 12px;background:var(--s2);border-radius:var(--rs);margin-bottom:8px;border:2px solid var(--border);cursor:pointer;transition:border-color .2s;}
.cobrar-item.selected{border-color:var(--blue);background:rgba(77,159,255,.08);}
.cobrar-item input[type=checkbox]{width:18px;height:18px;accent-color:var(--blue);cursor:pointer;flex-shrink:0;}
.cobrar-info{flex:1;min-width:0;}
.cobrar-nome{font-size:13px;font-weight:600;}
.cobrar-meta{font-size:10px;color:var(--muted);margin-top:2px;}
.cobrar-valor{font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:var(--blue);flex-shrink:0;}
.cobrar-actions{display:flex;gap:10px;margin-top:16px;padding-top:14px;border-top:1px solid var(--border);}
.cobrar-btn{flex:1;padding:13px;border:none;border-radius:var(--rs);font-size:14px;font-weight:700;cursor:pointer;font-family:'Inter',sans-serif;}
.cobrar-btn.primary{background:linear-gradient(135deg,#25d366,#128c7e);color:#fff;}
.cobrar-btn.cancel{background:var(--s2);color:var(--muted);}
.cobrar-select-all{display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--s1);border-radius:var(--rs);margin-bottom:12px;cursor:pointer;font-size:12px;color:var(--text);border:1px solid var(--border);}
.cobrar-select-all input{width:16px;height:16px;accent-color:var(--blue);}

body.light{--bg:#f8fafc;--s1:#ffffff;--s2:#f1f5f9;--s3:#e2e8f0;--text:#0f172a;--muted:#64748b;--border:rgba(15,23,42,0.08);--shadow:0 4px 24px rgba(0,0,0,.06)}
body.light .appname,body.light .pin-logo,body.light .splash-logo{background:linear-gradient(90deg,#0ea5e9,#22c55e);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.theme-preview{display:flex;gap:7px}
.theme-dot{width:14px;height:14px;border-radius:50%;border:1px solid var(--border)}
.theme-dot.dark{background:#0b1220}.theme-dot.light{background:#eff6ff}
/* ══════════════════════════════════════════════
   RESPONSIVE — adapta a qualquer tamanho de ecrã
   ══════════════════════════════════════════════ */

/* Tablet / desktop */
@media (min-width: 430px){
  #root,#app,#authScreen,#pinScreen,#splash,
  .cobrar-overlay,.pin-guard,.nav,.sync-bar,
  .confirm-modal-overlay{
    max-width:480px;
  }
  .content{padding:14px 20px;}
  .bal-row{grid-template-columns:repeat(4,1fr);gap:8px;}
  .stat-grid{grid-template-columns:1fr 1fr;gap:10px;}
  .env-grid{grid-template-columns:repeat(3,1fr);}
  .selector-grid{grid-template-columns:repeat(3,1fr);}
  .sec-title{font-size:22px;}
}

@media (min-width: 768px){
  body{display:flex;justify-content:center;background:linear-gradient(135deg,#020710 0%,#050c18 50%,#03091a 100%);}
  #root{
    max-width:430px;
    border-left:1px solid rgba(100,140,200,.1);
    border-right:1px solid rgba(100,140,200,.1);
    box-shadow:0 0 80px rgba(0,0,0,.8);
  }
  #pinScreen,#splash{
    max-width:430px;
    width:430px;
    left:50%;
    transform:translateX(-50%);
    right:auto;
  }
  .cobrar-overlay,.pin-guard,.confirm-modal-overlay{
    max-width:430px;
    left:50%;
    transform:translateX(-50%);
    right:auto;
    width:430px;
  }
  .nav,.sync-bar,.toast{max-width:430px;left:50%;transform:translateX(-50%);right:auto;width:430px;}
  .toast{transform:translateX(-50%) translateY(0);left:50%;}
  .toast.show{transform:translateX(-50%) translateY(0);}
}

/* Small phones */
@media (max-width: 360px){
  .bal-row{grid-template-columns:1fr 1fr;}
  .bal-lbl{font-size:7px;}
  .bal-val{font-size:11px;}
  .nav-label{font-size:9px;}
  .sec-title{font-size:17px;}
  .topbar{padding:10px 12px;}
}

/* ══════════════════════════════════════════════
   OCULTAR VALORES — estilo profissional
   ══════════════════════════════════════════════ */
.masked-value{
  display:inline-flex;
  align-items:center;
  gap:3px;
}
.masked-value span{
  display:inline-block;
  width:8px;
  height:8px;
  background:currentColor;
  border-radius:50%;
  opacity:.6;
  animation:maskPulse 2s ease-in-out infinite;
}
.masked-value span:nth-child(2){animation-delay:.2s;}
.masked-value span:nth-child(3){animation-delay:.4s;}
@keyframes maskPulse{
  0%,100%{opacity:.4;transform:scale(1);}
  50%{opacity:.8;transform:scale(1.2);}
}
.eye-toggle{
  display:flex;
  align-items:center;
  gap:5px;
  cursor:pointer;
  padding:5px 8px;
  border-radius:20px;
  background:var(--s2);
  border:1px solid var(--border);
  transition:all .2s;
  font-size:11px;
  color:var(--muted);
  font-weight:500;
}
.eye-toggle:active{opacity:.7;}
.eye-toggle svg{width:14px;height:14px;stroke:var(--muted);fill:none;stroke-width:2;}

/* ══════════════════════════════════════════════
   CONFIRM MODAL (Sim / Não)
   ══════════════════════════════════════════════ */
.confirm-modal-overlay{
  display:none;
  position:fixed;
  top:0;bottom:0;
  left:50%;transform:translateX(-50%);
  width:100%;max-width:430px;
  z-index:700;
  background:rgba(0,0,0,.75);
  backdrop-filter:blur(10px);
  -webkit-backdrop-filter:blur(10px);
  align-items:center;
  justify-content:center;
  padding:24px;
}
.confirm-modal-overlay.open{display:flex;}
.confirm-modal-box{
  background:var(--s2);
  border:1px solid rgba(100,140,200,.15);
  border-radius:20px;
  padding:24px;
  width:100%;
  max-width:320px;
  box-shadow:0 20px 60px rgba(0,0,0,.6);
  animation:popIn .25s cubic-bezier(.32,.72,0,1);
}
@keyframes popIn{
  from{opacity:0;transform:scale(.9);}
  to{opacity:1;transform:scale(1);}
}
.confirm-modal-title{
  font-family:'Syne',sans-serif;
  font-size:18px;
  font-weight:800;
  margin-bottom:10px;
  color:var(--text);
}
.confirm-modal-body{
  font-size:13px;
  color:var(--muted);
  line-height:1.7;
  margin-bottom:20px;
}
.confirm-modal-btns{
  display:flex;
  gap:10px;
}
.confirm-modal-btn{
  flex:1;
  padding:13px;
  border:none;
  border-radius:12px;
  font-size:14px;
  font-weight:700;
  cursor:pointer;
  font-family:'DM Sans',sans-serif;
  transition:all .15s;
}
.confirm-modal-btn:active{transform:scale(.97);opacity:.85;}
.confirm-modal-btn.cancel{
  background:var(--s3);
  color:var(--muted);
  border:1px solid var(--border);
}
.confirm-modal-btn.ok{
  background:linear-gradient(135deg,var(--red),#c0203c);
  color:#fff;
  box-shadow:0 4px 16px rgba(255,71,87,.3);
}

/* ══════════════════════════════════════════════
   CATEGORY DROPDOWN SELECTOR
   ══════════════════════════════════════════════ */
.cat-select-wrap{position:relative;width:100%;}
.cat-select-btn{
  display:flex;align-items:center;gap:10px;
  background:var(--s2);border:1.5px solid var(--border);
  border-radius:var(--rs);padding:12px 14px;
  cursor:pointer;transition:all .2s;
  font-size:14px;
}
.cat-select-btn:active{background:var(--s3);}
.cat-select-btn.open{border-color:var(--green);box-shadow:0 0 0 3px rgba(0,212,170,.1);}
.cat-select-emoji{font-size:20px;flex-shrink:0;}
.cat-select-label{flex:1;font-size:13px;font-weight:500;color:var(--text);}
.cat-select-arrow{
  width:16px;height:16px;
  stroke:var(--muted);fill:none;stroke-width:2;
  stroke-linecap:round;stroke-linejoin:round;
  transition:transform .2s;flex-shrink:0;
}
.cat-select-btn.open .cat-select-arrow{transform:rotate(180deg);}

.cat-dropdown{
  display:none;
  position:absolute;top:calc(100% + 6px);left:0;right:0;
  background:var(--s2);border:1px solid rgba(100,140,200,.2);
  border-radius:var(--r);
  box-shadow:0 12px 40px rgba(0,0,0,.5);
  z-index:200;
  overflow:hidden;
  max-height:280px;
  animation:dropDown .18s cubic-bezier(.32,.72,0,1);
}
.cat-dropdown.open{display:flex;flex-direction:column;}
@keyframes dropDown{
  from{opacity:0;transform:translateY(-8px);}
  to{opacity:1;transform:translateY(0);}
}
.cat-dropdown-search{
  display:flex;align-items:center;gap:8px;
  padding:10px 12px;
  border-bottom:1px solid var(--border);
  background:var(--s1);
  flex-shrink:0;
}
.cat-dropdown-search svg{
  width:15px;height:15px;
  stroke:var(--muted);fill:none;stroke-width:2;
  stroke-linecap:round;stroke-linejoin:round;
  flex-shrink:0;
}
.cat-dropdown-search input{
  flex:1;background:none;border:none;outline:none;
  font-size:13px;color:var(--text);
  font-family:'DM Sans',sans-serif;
}
.cat-dropdown-search input::placeholder{color:var(--muted);}
.cat-dropdown-list{
  overflow-y:auto;flex:1;
}
.cat-dropdown-item{
  display:flex;align-items:center;gap:12px;
  padding:11px 14px;
  cursor:pointer;transition:background .15s;
  border-bottom:1px solid rgba(255,255,255,.04);
}
.cat-dropdown-item:hover,.cat-dropdown-item:active{background:var(--s3);}
.cat-dropdown-item.selected{
  background:rgba(0,212,170,.08);
}
.cat-dropdown-item.selected .cat-di-name{color:var(--green);}
.cat-dropdown-item.selected::after{
  content:'✓';
  margin-left:auto;
  color:var(--green);
  font-weight:700;font-size:13px;
}
.cat-di-emoji{font-size:20px;flex-shrink:0;}
.cat-di-name{font-size:13px;font-weight:500;}
.cat-dropdown-new{
  display:flex;align-items:center;gap:10px;
  padding:11px 14px;
  cursor:pointer;
  border-top:1px solid var(--border);
  background:var(--s1);
  font-size:13px;color:var(--muted);
  flex-shrink:0;transition:background .15s;
}
.cat-dropdown-new:hover{background:var(--s2);}
.cat-dropdown-new span:first-child{font-size:18px;}

/* ══════════════════════════════════════════════
   LEMBRETES FINANCEIROS
   ══════════════════════════════════════════════ */
.lembrete-card{
  background:var(--s2);border-radius:var(--r);
  padding:14px 15px;margin-bottom:9px;
  border:1px solid var(--border);
  position:relative;overflow:hidden;
}
.lembrete-card.urgente{border-color:rgba(255,71,87,.35);background:rgba(255,71,87,.05);}
.lembrete-card.hoje{border-color:rgba(255,179,0,.35);background:rgba(255,179,0,.05);}
.lembrete-card.concluido{opacity:.55;}
.lembrete-stripe{
  position:absolute;left:0;top:0;bottom:0;width:3px;
  background:var(--purple);border-radius:var(--r) 0 0 var(--r);
}
.lembrete-card.urgente .lembrete-stripe{background:var(--red);}
.lembrete-card.hoje .lembrete-stripe{background:var(--yellow);}
.lembrete-card.concluido .lembrete-stripe{background:var(--muted);}
.lembrete-hdr{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;padding-left:10px;}
.lembrete-titulo{font-size:14px;font-weight:600;flex:1;}
.lembrete-acts{display:flex;gap:5px;flex-shrink:0;}
.lembrete-meta{display:flex;align-items:center;gap:10px;font-size:11px;color:var(--muted);padding-left:10px;flex-wrap:wrap;}
.lembrete-tag{
  display:inline-flex;align-items:center;gap:4px;
  padding:2px 9px;border-radius:20px;
  font-size:10px;font-weight:600;
  background:rgba(155,89,239,.15);color:var(--purple);
}
.lembrete-urgentes-banner{
  background:rgba(255,71,87,.1);border:1px solid rgba(255,71,87,.25);
  border-radius:var(--rs);padding:10px 13px;margin-bottom:12px;
  font-size:12px;font-weight:600;color:var(--red);
  display:flex;align-items:center;gap:8px;
}

/* ══════════════════════════════════════════════
   PASSWORD TOGGLE
   ══════════════════════════════════════════════ */
.auth-pass-wrap{
  position:relative;
  width:100%;
  margin-bottom:12px;
}
.auth-pass-wrap .auth-inp{
  width:100%;
  margin-bottom:0;
}
.pass-toggle-btn{
  position:absolute;
  right:12px;top:50%;transform:translateY(-50%);
  background:none;border:none;cursor:pointer;
  padding:6px;color:var(--muted);
  display:flex;align-items:center;justify-content:center;
  transition:color .2s;
  -webkit-tap-highlight-color:transparent;
}
.pass-toggle-btn:hover{color:var(--text);}
.pass-toggle-btn svg{
  width:18px;height:18px;
  fill:none;stroke:currentColor;
  stroke-width:2;stroke-linecap:round;stroke-linejoin:round;
  transition:opacity .2s;
}

/* ══════════════════════════════════════════════
   CATEGORIA ESGOTADA MODAL
   ══════════════════════════════════════════════ */
.cat-esgotada-overlay{
  display:none;position:fixed;
  top:0;bottom:0;left:50%;transform:translateX(-50%);
  width:100%;max-width:430px;
  z-index:800;
  background:rgba(0,0,0,.8);
  backdrop-filter:blur(12px);
  align-items:center;justify-content:center;
  padding:24px;
}
.cat-esgotada-overlay.open{display:flex;}
.cat-esgotada-box{
  background:var(--s2);
  border:1px solid rgba(255,179,0,.3);
  border-radius:20px;
  padding:28px 22px;
  width:100%;
  text-align:center;
  box-shadow:0 20px 60px rgba(0,0,0,.6);
  animation:popIn .25s cubic-bezier(.32,.72,0,1);
}
.cat-esgotada-icon{
  width:60px;height:60px;
  background:rgba(255,179,0,.12);
  border-radius:50%;
  display:flex;align-items:center;justify-content:center;
  margin:0 auto 16px;
  font-size:28px;
}
.cat-esgotada-title{
  font-family:'Syne',sans-serif;
  font-size:18px;font-weight:800;
  color:var(--yellow);
  margin-bottom:8px;
}
.cat-esgotada-body{
  font-size:13px;color:var(--muted);
  line-height:1.7;margin-bottom:20px;
}
.cat-esgotada-btns{display:flex;gap:10px;flex-direction:column;}
.cat-esgotada-btn{
  width:100%;padding:13px;
  border:none;border-radius:12px;
  font-size:14px;font-weight:700;
  cursor:pointer;font-family:'DM Sans',sans-serif;
  transition:all .15s;
}
.cat-esgotada-btn.primary{
  background:linear-gradient(135deg,var(--green),var(--blue));
  color:#fff;
}
.cat-esgotada-btn.secondary{
  background:var(--s3);color:var(--muted);
}

/* ══════════════════════════════════════════════
   ICON PICKER — category icons
   ══════════════════════════════════════════════ */
.icon-picker-grid{
  display:grid;
  grid-template-columns:repeat(5,1fr);
  gap:7px;
}
.icon-pick{
  background:var(--s1);
  border:1.5px solid var(--border);
  border-radius:12px;
  padding:10px 6px;
  font-size:22px;
  cursor:pointer;
  transition:all .15s;
  display:flex;align-items:center;justify-content:center;
  line-height:1;
  aspect-ratio:1;
}
.icon-pick:active{transform:scale(.88);}
.icon-pick.active{
  border-color:var(--green);
  background:rgba(0,212,170,.1);
  box-shadow:0 0 0 1px var(--green);
}
.icon-pick:hover{background:var(--s3);}

/* bottom padding for pages */
.content .page{padding-bottom:calc(var(--nav-h) + var(--safe-bot) + 12px);}


/* ══════════════════════════════════════════════
   SVG ICONS IN LISTS
   ══════════════════════════════════════════════ */
.svg-ico{
  display:flex;align-items:center;justify-content:center;
}
.svg-ico svg{
  width:18px;height:18px;
  stroke:currentColor;fill:none;
  stroke-width:2;stroke-linecap:round;stroke-linejoin:round;
}
.green-ico{color:var(--green);background:rgba(0,212,170,.1) !important;}
.red-ico{color:var(--red);background:rgba(255,71,87,.1) !important;}
.yellow-ico{color:var(--yellow);background:rgba(255,179,0,.1) !important;}
.blue-ico{color:var(--blue);background:rgba(68,136,255,.1) !important;}
.purple-ico{color:var(--purple);background:rgba(155,89,239,.1) !important;}
.cat-ico{font-size:18px;display:flex;align-items:center;justify-content:center;}

/* Empty states with SVG */
.svg-empty{
  display:flex;align-items:center;justify-content:center;
  width:48px;height:48px;
}
.svg-empty svg{
  width:100%;height:100%;
  stroke:var(--muted);fill:none;
  stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;
}

/* Action buttons — cleaner */
.abt{
  background:var(--s1);border:1px solid var(--border);
  border-radius:8px;padding:6px 10px;
  cursor:pointer;font-size:11px;font-weight:600;
  font-family:'DM Sans',sans-serif;
  display:inline-flex;align-items:center;gap:4px;
  color:var(--muted);transition:all .15s;
}
.abt svg{width:12px;height:12px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;}
.abt:active{transform:scale(.93);}
.abt.edit{color:var(--blue);}
.abt.edit:hover{background:rgba(68,136,255,.1);border-color:rgba(68,136,255,.3);}
.abt.del{color:var(--red);}
.abt.del:hover{background:rgba(255,71,87,.1);border-color:rgba(255,71,87,.3);}
.abt.pay{color:var(--green);}
.abt.pay:hover{background:rgba(0,212,170,.1);border-color:rgba(0,212,170,.3);}
.abt.part{color:var(--blue);}
.abt.part:hover{background:rgba(68,136,255,.1);border-color:rgba(68,136,255,.3);}

/* ══════════════════════════════════════════════
   NATIVE CATEGORY SELECT
   ══════════════════════════════════════════════ */
.native-select-wrap{position:relative;width:100%;}
.native-cat-select{
  width:100%;appearance:none;-webkit-appearance:none;
  background:var(--s2);border:1.5px solid var(--border);
  border-radius:var(--rs);padding:13px 40px 13px 14px;
  color:var(--text);font-size:14px;font-family:'DM Sans',sans-serif;
  cursor:pointer;outline:none;transition:border-color .2s;
}
.native-cat-select:focus{border-color:var(--green);box-shadow:0 0 0 3px rgba(0,212,170,.1);}
.native-cat-select option{background:#0f1e35;color:#eef2ff;padding:8px;font-size:14px;}
.native-select-arrow{
  position:absolute;right:12px;top:50%;transform:translateY(-50%);
  width:18px;height:18px;stroke:var(--muted);fill:none;
  stroke-width:2;stroke-linecap:round;stroke-linejoin:round;
  pointer-events:none;transition:transform .2s;
}
.native-cat-select:focus+.native-select-arrow{
  transform:translateY(-50%) rotate(180deg);stroke:var(--green);
}


/* Desktop / empresa */
@media (min-width: 1024px){
  body{
    display:block;
    background:linear-gradient(135deg,#020710 0%,#050c18 50%,#03091a 100%);
  }

  #app{
    max-width:none !important;
    width:100%;
    min-height:100vh;
    position:relative;
  }

  .sb-safe{display:none;}

  .topbar{
    margin-left:250px;
    padding:18px 24px;
    position:sticky;
    top:0;
    z-index:25;
  }

  .content{
    padding:18px 24px 24px;
    padding-left:274px;
    padding-bottom:28px;
  }

  .content .page{
    padding-bottom:20px;
  }

  .nav{
    position:fixed;
    top:0;
    left:0;
    bottom:0;
    right:auto;
    transform:none;
    width:250px !important;
    max-width:none !important;
    height:100vh;
    padding:18px 10px;
    display:flex;
    flex-direction:column;
    align-items:stretch;
    justify-content:flex-start;
    gap:6px;
    background:rgba(5,12,24,.98);
    border-top:none;
    border-right:1px solid rgba(100,140,200,.12);
    backdrop-filter:blur(30px);
    -webkit-backdrop-filter:blur(30px);
  }

  .nav-item{
    flex:0 0 auto;
    flex-direction:row;
    justify-content:flex-start;
    align-items:center;
    gap:10px;
    padding:12px 14px;
    border-radius:14px;
  }

  .nav-item.active{
    background:rgba(0,229,160,.09);
    border:1px solid rgba(0,229,160,.14);
  }

  .nav-icon{width:24px;height:24px;}
  .nav-icon svg{width:22px;height:22px;}
  .nav-label{font-size:13px;font-weight:600;}
  .nav-dot{margin-top:0;margin-left:auto;width:7px;height:7px;}

  .bal-row{
    grid-template-columns:repeat(4,minmax(160px,1fr));
    gap:10px;
  }

  .stat-grid,
  .env-grid{
    grid-template-columns:repeat(3,minmax(220px,1fr));
    gap:12px;
  }

  .selector-grid{
    grid-template-columns:repeat(4,minmax(140px,1fr));
  }

  .dash-grid{
    grid-template-columns:repeat(2,minmax(280px,1fr));
  }
}

/* AUTH POLISH */
.auth-logo{margin-bottom:10px;letter-spacing:-1.2px}
.auth-tagline{max-width:320px;margin-left:auto;margin-right:auto;margin-bottom:30px;color:#9ab0c9}
.auth-tabs{padding:5px;border:1px solid rgba(255,255,255,.04);box-shadow:inset 0 1px 0 rgba(255,255,255,.03)}
.auth-tab{padding:12px 10px;font-size:13px;font-weight:700}
.auth-tab.active{box-shadow:0 8px 18px rgba(8,15,27,.12)}
.auth-inp{border-radius:16px;padding:16px 18px;font-size:16px;background:rgba(255,255,255,.04)}
.auth-inp:focus{transform:translateY(-1px)}
.auth-btn{border-radius:16px;padding:17px 18px;font-size:16px;font-weight:800;box-shadow:0 14px 32px rgba(0,212,170,.22)}
.auth-btn:hover{filter:brightness(1.03)}
.auth-check{font-size:12.5px;line-height:1.35}
.auth-footer{font-size:11.5px;max-width:320px;margin-left:auto;margin-right:auto}
.pass-toggle-btn{width:34px;height:34px;border-radius:10px}
.pass-toggle-btn:hover{background:rgba(148,163,184,.08)}
.auth-brand-icon{box-shadow:0 16px 32px rgba(0,212,170,.18)}
.auth-feature-item{padding:4px 0}
.auth-feature-sub{max-width:440px}
@media(max-width:767px){
  #authScreen{padding:20px 16px 24px !important;justify-content:flex-start !important;background:radial-gradient(circle at top,rgba(0,212,170,.08),transparent 28%),linear-gradient(180deg,#020814 0%,#030b18 100%) !important}
  .auth-inner{max-width:440px;padding:24px 18px 20px;background:linear-gradient(180deg,rgba(8,15,27,.94),rgba(4,10,20,.98));border:1px solid rgba(100,140,200,.10);border-radius:26px;box-shadow:0 20px 50px rgba(0,0,0,.35)}
  .auth-logo-mobile{font-size:34px;margin-bottom:8px}
  .auth-tagline-mobile{margin-bottom:24px}
  .auth-row{align-items:flex-start;flex-direction:column}
  .auth-link{align-self:flex-end}
}
/* ── iOS Safari auth fix ──────────────────────── */
  
}



/* ═══════════════════════════════════════════
   AUTH — MOBILE FIRST, DESKTOP TWO COLUMNS
   ═══════════════════════════════════════════ */

/* MOBILE: features hidden, form centered */
.auth-features{ display:none; }

.auth-inner{
  width:100%;
  max-width:400px;
  padding:36px 24px 24px;
  display:flex;
  flex-direction:column;
  align-items:center;
  flex-shrink:0;
}
.auth-inner > *{ width:100%; }

/* DESKTOP ≥ 768px: centered two-column auth */
@media(min-width:768px){
  #authScreen{
    flex-direction:row !important;
    align-items:center !important;
    justify-content:center !important;
    gap:0 !important;
    overflow:auto !important;
    padding:40px !important;
    box-sizing:border-box;
    background:
      radial-gradient(circle at 12% 18%, rgba(0,212,170,.08), transparent 24%),
      radial-gradient(circle at 88% 78%, rgba(68,136,255,.10), transparent 22%),
      linear-gradient(180deg,#020814 0%,#030b18 100%) !important;
  }
  .auth-features{
    display:flex;
    flex-direction:column;
    justify-content:center;
    flex:0 1 640px;
    min-width:360px;
    max-width:640px;
    min-height:680px;
    padding:68px 58px;
    background:linear-gradient(155deg,#06101f,#081426 52%,#07101d);
    border:1px solid rgba(100,140,200,.10);
    border-right:none;
    border-radius:32px 0 0 32px;
    overflow:hidden;
    box-shadow:0 32px 90px rgba(0,0,0,.34);
  }
  .auth-inner{
    width:min(470px,36vw);
    min-width:370px;
    max-width:470px;
    min-height:680px;
    flex-shrink:0;
    padding:56px 46px 40px;
    overflow-y:auto;
    justify-content:center;
    align-items:flex-start;
    max-width:none;
    background:linear-gradient(180deg,rgba(8,15,27,.985),rgba(4,10,20,.975));
    border:1px solid rgba(100,140,200,.10);
    border-left:none;
    border-radius:0 32px 32px 0;
    box-shadow:0 32px 90px rgba(0,0,0,.34);
  }
  .auth-logo-mobile,.auth-tagline-mobile{ display:none !important; }
  .auth-inp{ background:#fff !important; color:#0f172a !important; border-color:#dbe5f0 !important; box-shadow:0 4px 12px rgba(15,23,42,.03); }
  .auth-inp:focus{ background:#fff !important; border-color:var(--green) !important; box-shadow:0 0 0 4px rgba(0,212,170,.10),0 10px 28px rgba(15,23,42,.08); }
  .auth-inp::placeholder{ color:#94a3b8 !important; }
  .auth-tabs{ background:#e9eef5; border-color:#e2e8f0; }
  .auth-tab{ color:#64748b; }
  .auth-tab.active{ background:#fff; color:#0f172a; box-shadow:0 10px 24px rgba(15,23,42,.10); }
  .auth-check{ color:#94a3b8; font-size:13px; }
  .auth-footer{ color:#94a3b8; font-size:11px; margin-top:auto; padding-top:22px; }
  .auth-link{color:#60a5fa}
  #authScreen{ transform:none !important; left:0 !important; right:0 !important; max-width:100% !important; }
}

@media (min-width:768px) and (max-width:1120px){
  #authScreen{ padding:24px !important; }
  .auth-features{
    flex-basis:520px;
    min-width:300px;
    padding:46px 38px;
    min-height:580px;
  }
  .auth-inner{
    width:min(420px,42vw);
    min-width:320px;
    min-height:580px;
    padding:40px 32px;
  }
  .auth-brand{ margin-bottom:38px; }
  .auth-feature-list{ gap:22px; }
  .auth-brand-name{ font-size:24px; }
}

@media (min-width:1400px){
  #authScreen{ padding:40px !important; }
  .auth-features{ max-width:680px; }
  .auth-inner{ width:480px; max-width:480px; }
}

/* Brand */
.auth-brand{ display:flex; align-items:center; gap:14px; margin-bottom:52px; }
.auth-brand-icon{ width:50px; height:50px; background:linear-gradient(135deg,var(--green),var(--blue)); border-radius:14px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.auth-brand-name{ font-family:'Syne',sans-serif; font-size:26px; font-weight:800; color:var(--text); letter-spacing:-.5px; }
.auth-feature-list{ display:flex; flex-direction:column; gap:30px; }
.auth-feature-item{ display:flex; align-items:flex-start; gap:16px; }
.auth-feature-icon{ width:44px; height:44px; border-radius:12px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.auth-feature-icon.green{ background:rgba(0,212,170,.15); color:var(--green); }
.auth-feature-icon.blue{ background:rgba(68,136,255,.15); color:var(--blue); }
.auth-feature-icon.teal{ background:rgba(0,180,200,.15); color:#00b4c8; }
.auth-feature-title{ font-size:15px; font-weight:700; color:var(--text); margin-bottom:4px; line-height:1.3; }
.auth-feature-sub{ font-size:13px; color:var(--muted); line-height:1.65; }


/* AUTH PRODUCT POLISH — APR 2026 */
.auth-enter-anim{animation:authFadeUp .55s cubic-bezier(.22,1,.36,1) both}
@keyframes authFadeUp{from{opacity:0;transform:translateY(18px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
.auth-btn{position:relative;overflow:hidden}
.auth-btn::after{content:'';position:absolute;inset:0;background:linear-gradient(120deg,transparent 0%,rgba(255,255,255,.18) 35%,transparent 70%);transform:translateX(-120%);transition:transform .7s ease}
.auth-btn:hover::after{transform:translateX(120%)}
.auth-btn.is-loading{pointer-events:none;opacity:.98;filter:saturate(.95)}
.auth-btn.is-loading .btn-label{opacity:0}
.auth-btn .btn-spinner{display:none;position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:999px;border:2.5px solid rgba(255,255,255,.28);border-top-color:#fff;animation:spin .75s linear infinite}
.auth-btn.is-loading .btn-spinner{display:block}
@keyframes spin{to{transform:rotate(360deg)}}
.auth-err,.auth-ok{transition:all .25s ease}
.auth-err{padding-top:8px}
.auth-err:not(:empty),.auth-ok:not(:empty){padding:10px 12px;border-radius:12px;margin-top:12px}
.auth-err:not(:empty){background:rgba(255,82,82,.08);border:1px solid rgba(255,82,82,.18)}
.auth-ok:not(:empty){background:rgba(0,212,170,.08);border:1px solid rgba(0,212,170,.18)}
.saved-email-wrap{margin-top:14px}
.saved-email-list{min-height:34px}
#authScreen{overflow:auto}
@media(max-width:767px){
  #authScreen{padding:24px 16px 28px !important;justify-content:center !important;align-items:center !important;}
  .auth-features,.auth-logo-mobile,.auth-tagline-mobile{display:none !important}
  .auth-inner{max-width:430px;width:100%;padding:26px 18px 22px !important;border-radius:26px;background:linear-gradient(180deg,rgba(8,15,27,.96),rgba(4,10,20,.985));box-shadow:0 24px 60px rgba(0,0,0,.36);margin:0 auto}
  .auth-tabs{margin-bottom:18px}
  .auth-row{flex-direction:column;align-items:flex-start;gap:10px}
  .auth-link{align-self:flex-end}
  .auth-footer{margin-top:18px;padding-top:10px;max-width:100%}
}
@media(min-width:768px){
  #authScreen{padding:32px 32px 44px !important;justify-content:center !important;align-items:center !important;}
  .auth-features,.auth-inner{max-height:calc(100vh - 84px);}
  .auth-features{min-height:auto;padding:54px 54px 48px;}
  .auth-inner{min-height:auto;padding:42px 40px 34px;justify-content:flex-start;border-radius:0 30px 30px 0;}
  .auth-tabs{margin-bottom:34px}
  .auth-footer{margin-top:26px;padding-top:16px}
}
@media(min-width:768px) and (max-width:1120px){
  #authScreen{padding:28px 24px 36px !important}
  .auth-features,.auth-inner{max-height:calc(100vh - 72px)}
  .auth-features{padding:42px 36px 38px}
  .auth-inner{padding:34px 28px 28px;width:min(430px,43vw)}
}


/* RESET/RECOVERY MODALS ABOVE LOGIN SCREEN */
#resetPwdModal,#recoveryModal{z-index:10050;}


/* ── TYPOGRAPHY POLISH ── */
.auth-card,.form-card,.dash-card,.kv-card,.budget-item,.hist-item,.item,.env-card{backface-visibility:hidden}
@media (min-width:768px){
  .sec-title{font-size:22px}
  .saldo-val{font-size:24px}
  .kv-value{font-size:22px}
  .item-name{font-size:14px}
  .item-meta,.sec-sub,.legend-lbl,.legend-val{font-size:12px}
}



/* === PROFESSIONAL UI SYSTEM === */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root{
  --ui-font:'Inter',sans-serif;
  --radius-sm:12px;
  --radius-md:16px;
  --radius-lg:22px;
  --shadow-soft:0 10px 30px rgba(15,23,42,.08);
  --transition-fast:.22s ease;
}

html,body{
  font-family:var(--ui-font)!important;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  text-rendering:optimizeLegibility;
  letter-spacing:-0.1px;
}

h1,h2,h3,h4,h5,h6{
  letter-spacing:-0.4px;
  line-height:1.15;
  font-weight:700;
}

.card,.panel,.box,.tile,.modal,.sheet,.stat-card{
  border-radius:var(--radius-md)!important;
  box-shadow:var(--shadow-soft);
  border:1px solid rgba(255,255,255,.06);
  backdrop-filter:blur(10px);
}

button,.btn{
  border-radius:14px!important;
  font-weight:600!important;
  transition:transform var(--transition-fast),opacity var(--transition-fast),background var(--transition-fast),box-shadow var(--transition-fast);
  letter-spacing:.1px;
}

button:hover,.btn:hover{
  transform:translateY(-1px);
}

button:active,.btn:active{
  transform:scale(.98);
}

input,select,textarea{
  border-radius:14px!important;
  min-height:48px;
  font-size:14px!important;
  transition:border-color var(--transition-fast),box-shadow var(--transition-fast),background var(--transition-fast);
}

input:focus,select:focus,textarea:focus{
  outline:none;
  box-shadow:0 0 0 4px rgba(59,130,246,.14);
}

label,.label{
  font-size:13px!important;
  font-weight:600!important;
  letter-spacing:.15px;
  opacity:.92;
}

table{
  border-collapse:separate;
  border-spacing:0;
}

th{
  font-size:12px!important;
  text-transform:uppercase;
  letter-spacing:.8px;
  font-weight:700!important;
  opacity:.72;
}

td{
  font-size:14px!important;
}

.kpi-value,.amount,.money{
  font-weight:800!important;
  letter-spacing:-0.8px;
  font-variant-numeric:tabular-nums;
}

.sidebar button,.sidebar a{
  border-radius:12px;
}

.sidebar button:hover,.sidebar a:hover{
  background:rgba(255,255,255,.08);
}

.topbar{
  backdrop-filter:blur(16px);
}

::-webkit-scrollbar{
  width:10px;
  height:10px;
}

::-webkit-scrollbar-thumb{
  background:rgba(148,163,184,.35);
  border-radius:999px;
}

::-webkit-scrollbar-thumb:hover{
  background:rgba(148,163,184,.55);
}

@media (min-width:1100px){
  .content,.page-wrap,.main-area{
    padding:24px!important;
  }

  .card-grid,.kpi-grid,.stats-grid{
    gap:18px!important;
  }
}

/* =========================================================
   FIX PROFISSIONAL — LAYOUT DESKTOP COM SIDEBAR
   Corrige páginas internas a ficarem por baixo do menu lateral.
   Mantém mobile inalterado.
   ========================================================= */
@media (min-width:1024px){
  body{
    overflow:hidden !important;
  }

  #app{
    height:100vh !important;
    max-width:none !important;
    width:100% !important;
    overflow:hidden !important;
    display:flex !important;
    flex-direction:column !important;
  }

  #app .topbar{
    margin-left:250px !important;
    width:calc(100% - 250px) !important;
    box-sizing:border-box !important;
    padding:28px 44px 18px !important;
    flex:0 0 auto !important;
  }

  #app .content{
    margin-left:250px !important;
    width:calc(100% - 250px) !important;
    max-width:none !important;
    box-sizing:border-box !important;
    padding:22px 44px 56px !important;
    flex:1 1 auto !important;
    min-height:0 !important;
    overflow-y:auto !important;
    overflow-x:hidden !important;
  }

  #app .content .page{
    width:100% !important;
    max-width:none !important;
    box-sizing:border-box !important;
    padding:0 !important;
    margin:0 !important;
  }

  #app .content .page.active{
    display:block !important;
  }

  #app .nav{
    width:250px !important;
    min-width:250px !important;
    max-width:250px !important;
    box-sizing:border-box !important;
    z-index:60 !important;
  }

  .bal-row,
  .stat-grid,
  .env-grid,
  .dash-grid,
  .selector-grid,
  .form-grid{
    max-width:100% !important;
    box-sizing:border-box !important;
  }

  .item,
  .hist-item,
  .note-card,
  .setting-row,
  .env-card,
  .debt-card,
  .form-card,
  .dash-card,
  .budget-item,
  .lembrete-card{
    max-width:100% !important;
    box-sizing:border-box !important;
  }

  .item-info,
  .note-body,
  .hist-item,
  .setting-row{
    min-width:0 !important;
  }

  .item-name,
  .item-meta,
  .note-title,
  .note-body,
  .setting-lbl,
  .setting-sub{
    overflow:visible !important;
    text-overflow:clip !important;
  }

  .sec-hdr,
  .hist-topbar,
  .form-row,
  .auth-row{
    max-width:100% !important;
    box-sizing:border-box !important;
  }
}

@media (min-width:1024px) and (max-width:1280px){
  #app .topbar{
    padding-left:32px !important;
    padding-right:32px !important;
  }
  #app .content{
    padding-left:32px !important;
    padding-right:32px !important;
  }
}


/* Contrast fixes for dark UI */
body, .page, .content, .screen, .panel, .card {
  color: #EAF2FF;
}

h1, h2, h3, h4, h5, h6,
.title, .section-title, .card-title,
.subtitle, .label, .text, .muted-title {
  color: #F8FAFC !important;
}

p, span, small, li, td, th, label {
  color: #CBD5E1;
}

input::placeholder,
textarea::placeholder {
  color: #94A3B8;
}

.dark-text, .black-text {
  color: #F8FAFC !important;
}

/* Premium password recovery experience */
.reset-overlay{z-index:12000!important;max-width:none!important;left:0!important;right:0!important;transform:none!important;align-items:center!important;justify-content:center!important;padding:22px;background:rgba(1,7,18,.78)!important;backdrop-filter:blur(14px)!important;-webkit-backdrop-filter:blur(14px)!important;}
.reset-overlay.open{display:flex!important;}
.reset-sheet{width:min(94vw,460px)!important;border-radius:28px!important;padding:24px!important;background:linear-gradient(180deg,rgba(15,25,43,.98),rgba(6,13,26,.98))!important;border:1px solid rgba(120,160,220,.18)!important;box-shadow:0 30px 90px rgba(0,0,0,.52),inset 0 1px 0 rgba(255,255,255,.06)!important;animation:resetPop .28s cubic-bezier(.2,.8,.2,1)!important;color:#f8fafc!important;}
.reset-sheet .sheet-handle{display:none!important;}
.reset-icon{width:58px;height:58px;border-radius:20px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;background:linear-gradient(135deg,#00d4aa,#3b82f6);color:#fff;font-size:28px;font-weight:900;box-shadow:0 18px 40px rgba(0,212,170,.22);}
.reset-icon.shield{font-size:24px;background:linear-gradient(135deg,#2563eb,#10b981)}
.reset-title{text-align:center!important;font-size:24px!important;font-weight:900!important;line-height:1.15!important;letter-spacing:-.03em!important;color:#f8fafc!important;margin:0 0 10px!important;font-family:var(--font-main)!important;}
.reset-sub{max-width:360px;margin:0 auto 22px;text-align:center;color:#94a3b8;font-size:14px;line-height:1.55;font-weight:500;}
.reset-label{display:block;color:#cbd5e1;font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;margin:0 0 8px 2px;}
.reset-input{background:rgba(255,255,255,.055)!important;border:1.5px solid rgba(148,163,184,.22)!important;border-radius:16px!important;padding:15px 16px!important;font-size:15px!important;color:#f8fafc!important;margin-bottom:12px!important;transition:all .18s ease!important;}
.reset-input:focus{border-color:#00d4aa!important;box-shadow:0 0 0 4px rgba(0,212,170,.14)!important;transform:translateY(-1px);}
.reset-mini-note{font-size:12.5px;color:#7f96b8;line-height:1.45;margin:2px 2px 16px;text-align:left;}
.reset-actions{gap:12px!important;margin-top:18px!important;}
.reset-actions .m-btn{border-radius:16px!important;padding:15px 16px!important;font-weight:850!important;font-size:14px!important;transition:all .18s ease!important;display:flex!important;align-items:center!important;justify-content:center!important;gap:8px!important;}
.reset-primary{background:linear-gradient(135deg,#00d4aa,#09c6a8)!important;color:#06111f!important;box-shadow:0 16px 34px rgba(0,212,170,.22)!important;}
.reset-secondary{background:rgba(148,163,184,.10)!important;color:#cbd5e1!important;border:1px solid rgba(148,163,184,.16)!important;}
.reset-actions .m-btn:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.04);}
.reset-actions .m-btn:disabled{opacity:.72;cursor:not-allowed;transform:none!important;}
.reset-success-area{animation:fadeIn .22s ease both;}
.reset-success-title{text-align:center;color:#f8fafc;font-size:18px;font-weight:900;margin:2px 0 8px;}
.reset-success-text{text-align:center;color:#94a3b8;font-size:13px;margin-bottom:10px;}
.reset-email-pill{width:fit-content;max-width:100%;margin:0 auto 14px;padding:10px 14px;border-radius:999px;background:rgba(59,130,246,.13);border:1px solid rgba(59,130,246,.22);color:#bfdbfe;font-weight:850;font-size:13px;word-break:break-all;}
.strength-wrap{margin:2px 0 12px;}
.strength-track{height:7px;border-radius:999px;background:rgba(148,163,184,.18);overflow:hidden;margin-bottom:8px;}
.strength-track span{display:block;height:100%;width:0%;border-radius:999px;transition:width .22s ease,background .22s ease;background:#64748b;}
.strength-track span.weak{background:#ef4444}.strength-track span.medium{background:#f59e0b}.strength-track span.good{background:#3b82f6}.strength-track span.strong{background:#10b981}
.strength-label{font-size:12px;color:#94a3b8;font-weight:700;}
.pwd-rules{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 12px;}
.pwd-rules div{font-size:12px;color:#8497b5;background:rgba(148,163,184,.07);border:1px solid rgba(148,163,184,.10);border-radius:12px;padding:9px 10px;font-weight:700;}
.pwd-rules div.ok{color:#7dd3fc;background:rgba(0,212,170,.10);border-color:rgba(0,212,170,.22);}
.reset-error{font-size:12.5px;color:#fca5a5;min-height:20px;font-weight:700;margin-top:4px;text-align:center;}
.btn-spinner{width:15px;height:15px;border-radius:50%;border:2px solid rgba(6,17,31,.26);border-top-color:#06111f;display:inline-block;animation:spin .78s linear infinite;}
@keyframes resetPop{from{opacity:0;transform:translateY(18px) scale(.965)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes spin{to{transform:rotate(360deg)}}
@media (max-width:520px){.reset-overlay{padding:14px!important;align-items:flex-end!important}.reset-sheet{width:100%!important;border-radius:26px 26px 0 0!important;padding:22px 18px calc(var(--safe-bot) + 22px)!important}.pwd-rules{grid-template-columns:1fr}.reset-title{font-size:22px!important}.reset-sub{font-size:13.5px}.reset-actions{flex-direction:column-reverse}.reset-actions .m-btn{width:100%}}


/* ═══════════════════════════════════════════════════
   POUPANÇA POR OBJETIVOS
   ═══════════════════════════════════════════════════ */
.poupanca-summary{
  display:grid;
  grid-template-columns:1.4fr 1fr 1fr;
  gap:10px;
  margin-bottom:13px;
}
.poup-card{
  background:linear-gradient(135deg,rgba(0,229,160,.08),rgba(77,159,255,.06));
  border:1px solid rgba(0,229,160,.14);
  border-radius:var(--rs);
  padding:13px;
  box-shadow:var(--shadow);
}
.poup-card.main{border-color:rgba(0,229,160,.24)}
.poup-label{
  font-size:10px;
  color:var(--muted);
  font-weight:800;
  letter-spacing:.08em;
  margin-bottom:6px;
}
.poup-value{
  font-family:'Syne',sans-serif;
  font-size:24px;
  line-height:1.1;
  color:var(--green);
  font-weight:900;
}
.poup-value.small{font-size:18px}
.poup-meta{font-size:11px;color:var(--muted);margin-top:5px}
.poup-repartir-list{
  display:flex;
  flex-direction:column;
  gap:8px;
  margin:8px 0 12px;
}
.poup-repartir-row{
  display:grid;
  grid-template-columns:1fr 115px;
  align-items:center;
  gap:10px;
  background:var(--s1);
  border:1px solid var(--border);
  border-radius:var(--rs);
  padding:10px;
}
.poup-row-title{font-size:13px;font-weight:800;color:var(--txt)}
.poup-row-sub{font-size:10px;color:var(--muted);margin-top:2px;line-height:1.35}
.poup-row-input{margin:0!important;text-align:right;font-weight:800}
.poup-objetivos-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:10px;
  margin:13px 0;
}
.poup-obj-card{
  background:var(--s2);
  border:1px solid var(--border);
  border-radius:var(--rs);
  padding:13px;
  box-shadow:var(--shadow);
}
.poup-obj-head{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:10px;
  margin-bottom:8px;
}
.poup-obj-icon{
  width:32px;
  height:32px;
  display:flex;
  align-items:center;
  justify-content:center;
  background:rgba(0,229,160,.12);
  border:1px solid rgba(0,229,160,.18);
  border-radius:12px;
  margin-bottom:7px;
}
.poup-obj-name{font-size:14px;font-weight:900;color:var(--txt)}
.poup-obj-value{
  font-family:'Syne',sans-serif;
  font-size:20px;
  color:var(--green);
  font-weight:900;
  margin-bottom:4px;
}
.poup-obj-meta{font-size:10px;color:var(--muted);line-height:1.45}
.poup-progress{
  height:7px;
  border-radius:99px;
  overflow:hidden;
  background:rgba(90,115,153,.22);
  margin:10px 0;
}
.poup-progress div{
  height:100%;
  border-radius:99px;
  background:linear-gradient(90deg,var(--green),var(--blue));
}
.poup-actions{display:flex;gap:6px;flex-wrap:wrap}
@media(max-width:520px){
  .poupanca-summary{grid-template-columns:1fr}
  .poup-objetivos-grid{grid-template-columns:1fr}
  .poup-repartir-row{grid-template-columns:1fr}
  .poup-row-input{text-align:left}
}

/* Ajustes: relatórios no histórico e erro do modal */
.hist-headline{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:8px}
.report-actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap}
.report-actions .chip{font-weight:800}
.modal-error{margin-top:8px;padding:10px 12px;border-radius:12px;background:rgba(255,71,87,.12);border:1px solid rgba(255,71,87,.35);color:#ff7584;font-size:12px;font-weight:800;line-height:1.35}
@media(max-width:760px){.hist-headline{align-items:flex-start}.report-actions{justify-content:flex-start}.report-actions .chip{font-size:11px;padding:8px 10px}}

/* ══════════════════════════════════════════════
   Relatórios no Histórico — dropdown profissional
   ══════════════════════════════════════════════ */
.report-menu-wrap{position:relative;display:flex;justify-content:flex-end;z-index:30}
.report-main-btn{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,#0e4f7c,#0b3860);color:#fff;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:10px 16px;font-size:13px;font-weight:800;font-family:'Inter',sans-serif;cursor:pointer;box-shadow:0 10px 24px rgba(0,0,0,.20)}
.report-main-btn:active{transform:scale(.98)}
.report-menu{display:none;position:absolute;right:0;top:calc(100% + 12px);width:390px;max-width:min(390px,calc(100vw - 32px));background:#fff;color:#344054;border:1px solid rgba(15,23,42,.10);border-radius:16px;padding:10px;box-shadow:0 20px 50px rgba(15,23,42,.18);z-index:9999}
.report-menu.open{display:block;animation:popIn .18s ease-out}
.report-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:12px;font-size:14px;color:#344054}
.report-item:hover{background:#f4f7fb}
.report-item>div:first-child{display:flex;align-items:center;gap:12px;min-width:0}
.report-ico{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;color:#334155;font-size:16px;flex:0 0 auto}
.report-formats{display:flex;align-items:center;gap:6px;flex:0 0 auto}
.report-formats button{border:1px solid #d9e2ef;background:#fff;color:#0e4f7c;border-radius:9px;padding:6px 9px;font-size:11px;font-weight:800;cursor:pointer}
.report-formats button:hover{background:#eaf4ff}
@media(max-width:760px){.hist-headline{align-items:center}.report-menu-wrap{width:100%;justify-content:flex-end}.report-main-btn{width:auto}.report-menu{left:0;right:auto;width:100%}.report-item{align-items:flex-start;flex-direction:column}.report-formats{width:100%}.report-formats button{flex:1}}

/* ══════════════════════════════════════════════
   Modal interno para Adicionar/Retirar Poupança
   ══════════════════════════════════════════════ */
.finance-modal-overlay{display:none;position:fixed;inset:0;background:rgba(1,7,18,.76);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);z-index:13000;align-items:center;justify-content:center;padding:20px}
.finance-modal-overlay.open{display:flex;animation:fadeIn .18s ease-out}
.finance-modal-box{width:100%;max-width:440px;background:linear-gradient(180deg,var(--s2),#0d1729);border:1px solid rgba(120,155,210,.22);border-radius:24px;padding:24px;box-shadow:0 28px 80px rgba(0,0,0,.55);position:relative;animation:popIn .22s cubic-bezier(.32,.72,0,1)}
.finance-modal-close{position:absolute;right:16px;top:14px;width:34px;height:34px;border-radius:12px;border:1px solid var(--border);background:rgba(255,255,255,.04);color:var(--muted);font-size:22px;line-height:1;cursor:pointer}
.finance-modal-kicker{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--green);font-weight:900;margin-bottom:8px}
.finance-modal-title{font-family:'Syne',sans-serif;font-size:24px;font-weight:900;color:var(--text);margin-bottom:8px}
.finance-modal-sub{font-size:13px;line-height:1.55;color:var(--muted);margin-bottom:18px}
.finance-modal-label{display:block;font-size:12px;font-weight:800;color:var(--muted);margin:12px 0 7px;letter-spacing:.04em;text-transform:uppercase}
.finance-modal-input{width:100%!important}
.finance-modal-error{display:none;margin-top:12px;padding:11px 12px;border-radius:14px;background:rgba(255,71,87,.12);border:1px solid rgba(255,71,87,.35);color:#ff7584;font-size:12px;font-weight:800;line-height:1.4}
.finance-modal-error.open{display:block}
.finance-modal-actions{display:flex;gap:10px;margin-top:18px}
.finance-modal-actions .m-btn{flex:1}
@media(max-width:520px){.finance-modal-overlay{align-items:flex-end;padding:12px}.finance-modal-box{border-radius:26px 26px 0 0;padding:22px 18px calc(var(--safe-bot) + 22px)}.finance-modal-actions{flex-direction:column-reverse}.finance-modal-actions .m-btn{width:100%}}

/* ═══════════════════════════════════════════════════
   ETAPA 2 — DASHBOARD INTELIGENTE
   ═══════════════════════════════════════════════════ */
.dash-exec-hero{
  display:flex;align-items:flex-start;justify-content:space-between;gap:18px;
  padding:20px;margin-bottom:16px;border-radius:22px;
  background:linear-gradient(135deg,rgba(18,224,197,.13),rgba(59,130,246,.08) 45%,rgba(15,23,42,.72));
  border:1px solid rgba(255,255,255,.08);box-shadow:0 18px 40px rgba(0,0,0,.22);
}
.dash-kicker{text-transform:uppercase;letter-spacing:.12em;color:var(--muted);font-size:11px;font-weight:700;margin-bottom:7px}
.dash-title{font-family:var(--font-display);font-size:clamp(24px,3vw,34px);font-weight:800;line-height:1.05;letter-spacing:-.04em;color:var(--text)}
.dash-sub{margin-top:7px;color:var(--muted);font-size:14px;line-height:1.45}
.dash-hero-actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:flex-end}.dash-mini-btn{border-radius:13px!important;white-space:nowrap}
.dash-smart-kpis{display:grid;grid-template-columns:repeat(5,minmax(150px,1fr));gap:12px;margin-bottom:14px}
.smart-kpi{position:relative;overflow:hidden;background:linear-gradient(180deg,rgba(255,255,255,.045),rgba(255,255,255,.018));border:1px solid rgba(255,255,255,.07);border-radius:18px;padding:15px;min-height:112px;box-shadow:0 12px 26px rgba(0,0,0,.18)}
.smart-kpi:before{content:"";position:absolute;inset:0 0 auto 0;height:3px;background:rgba(148,163,184,.2)}
.smart-kpi.good:before{background:var(--green)}.smart-kpi.warn:before{background:var(--yellow)}.smart-kpi.bad:before{background:var(--red)}
.smart-kpi-top{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;font-weight:700;line-height:1.25}.smart-kpi-top span:first-child{font-size:17px}
.smart-kpi-value{font-family:var(--font-display);font-size:clamp(19px,2.4vw,27px);font-weight:800;letter-spacing:-.04em;margin-top:12px;line-height:1.05;color:var(--text)}
.smart-kpi-meta{margin-top:8px;color:var(--muted);font-size:11px;line-height:1.35}
.dash-smart-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:14px}.dash-smart-grid-2{align-items:stretch}
.dash-wide-card{padding:18px!important}.dash-card-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:12px}.dash-card-sub{font-size:12px;color:var(--muted);margin-top:-6px;line-height:1.4}.dash-legend{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:11px;white-space:nowrap}.dot{width:8px;height:8px;border-radius:999px;display:inline-block}.dot.green{background:var(--green)}.dot.red{background:var(--red)}.dot.blue{background:var(--blue)}
.health-score-wrap{display:flex;align-items:center;gap:18px}.health-ring{--score:0;--health-color:var(--green);width:96px;height:96px;border-radius:50%;display:grid;place-items:center;flex:0 0 auto;background:conic-gradient(var(--health-color) calc(var(--score)*1%),rgba(148,163,184,.14) 0);position:relative;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07)}
.health-ring:after{content:"";position:absolute;inset:10px;border-radius:50%;background:var(--s2)}.health-ring span{position:relative;z-index:1;font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--text)}.health-status{font-family:var(--font-display);font-size:20px;font-weight:800;letter-spacing:-.03em}.health-desc{font-size:13px;color:var(--text);margin-top:4px}.health-note{font-size:11px;color:var(--muted);margin-top:10px;line-height:1.45}
.smart-alert{padding:11px 12px;border-radius:14px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06);margin-bottom:8px;display:flex;flex-direction:column;gap:3px}.smart-alert strong{font-size:12px;color:var(--text)}.smart-alert span{font-size:12px;color:var(--muted);line-height:1.4}.smart-alert.good{border-color:rgba(0,229,168,.22);background:rgba(0,229,168,.055)}.smart-alert.warn{border-color:rgba(255,200,87,.24);background:rgba(255,200,87,.06)}.smart-alert.bad{border-color:rgba(255,90,122,.24);background:rgba(255,90,122,.06)}
.smart-chart{height:190px;display:grid;grid-template-columns:repeat(6,1fr);gap:12px;align-items:end;padding:10px 4px 0}.smart-month{height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:7px;min-width:0}.smart-bars{height:126px;display:flex;gap:5px;align-items:flex-end;width:100%;justify-content:center}.smart-bar{width:min(26px,38%);border-radius:8px 8px 3px 3px;min-height:4px;box-shadow:0 8px 16px rgba(0,0,0,.18)}.smart-bar.ganho{background:linear-gradient(180deg,var(--green),rgba(0,229,168,.38))}.smart-bar.gasto{background:linear-gradient(180deg,var(--red),rgba(255,90,122,.38))}.saldo-chip{font-size:10px;color:var(--text);padding:4px 6px;border-radius:999px;border:1px solid rgba(255,255,255,.08);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.saldo-chip.pos{background:rgba(0,229,168,.07)}.saldo-chip.neg{background:rgba(255,90,122,.08)}.smart-month-label{font-size:10px;color:var(--muted)}
.auto-insight{border-left:3px solid rgba(18,224,197,.75);padding:8px 0 8px 11px;margin-bottom:10px;background:linear-gradient(90deg,rgba(18,224,197,.055),transparent);border-radius:0 10px 10px 0}.auto-insight-title{font-size:12px;font-weight:800;color:var(--text);margin-bottom:3px}.auto-insight-txt{font-size:12px;color:var(--muted);line-height:1.45}.movement-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid rgba(255,255,255,.06)}.movement-row:last-child{border-bottom:0}.movement-type{font-size:10px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;font-weight:800}.movement-desc{font-size:13px;color:var(--text);font-weight:700;line-height:1.25;margin-top:3px}.movement-date{font-size:11px;color:var(--muted);margin-top:3px}.movement-amt{font-family:var(--font-display);font-size:14px;font-weight:800;text-align:right;white-space:nowrap}.dash-empty{font-size:12px;color:var(--muted);padding:14px;border:1px dashed rgba(148,163,184,.22);border-radius:14px;text-align:center}
@media (min-width: 1024px){
  #pg-dash .dash-card{margin-bottom:0}.dash-smart-grid .dash-card{min-height:190px}.dash-smart-grid-2 .dash-card{min-height:240px}
}
@media (max-width: 980px){.dash-smart-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.dash-smart-grid{grid-template-columns:1fr}.dash-card-head{flex-direction:column}.dash-legend{white-space:normal}.smart-chart{gap:7px}.dash-exec-hero{flex-direction:column}.dash-hero-actions{width:100%;justify-content:stretch}.dash-hero-actions .btn{flex:1}}
@media (max-width: 520px){.dash-smart-kpis{grid-template-columns:1fr}.dash-exec-hero{padding:16px;border-radius:18px}.smart-chart{height:170px;gap:4px}.smart-bars{height:110px}.health-score-wrap{align-items:flex-start}.health-ring{width:82px;height:82px}.health-ring span{font-size:20px}.smart-kpi{min-height:auto}.dash-title{font-size:25px}}

/* ETAPA 4 — Insights automáticos avançados */
.auto-insight.adv{position:relative;border-left-width:4px;padding:10px 12px 10px 13px;margin-bottom:10px;border-radius:14px;background:linear-gradient(90deg,rgba(255,255,255,.055),rgba(255,255,255,.018));border-top:1px solid rgba(255,255,255,.055);border-right:1px solid rgba(255,255,255,.045);border-bottom:1px solid rgba(255,255,255,.045)}
.auto-insight.adv.good{border-left-color:var(--green);background:linear-gradient(90deg,rgba(0,229,168,.10),rgba(255,255,255,.018))}
.auto-insight.adv.warn{border-left-color:var(--yellow);background:linear-gradient(90deg,rgba(255,200,87,.11),rgba(255,255,255,.018))}
.auto-insight.adv.bad{border-left-color:var(--red);background:linear-gradient(90deg,rgba(255,90,122,.12),rgba(255,255,255,.018))}
.auto-insight.adv.neutral{border-left-color:var(--blue)}
.auto-insight.adv .auto-insight-title{display:flex;align-items:center;gap:7px;font-size:12.5px;letter-spacing:.01em}
.adv-insight-meta{margin-top:7px;font-size:10.5px;color:var(--muted);background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.055);display:inline-flex;padding:4px 7px;border-radius:999px}
.health-metrics{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.health-metrics span{font-size:10.5px;color:var(--muted);background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.055);padding:4px 7px;border-radius:999px}
@media(max-width:520px){.auto-insight.adv{padding:10px;margin-bottom:9px}.adv-insight-meta{display:flex;width:fit-content;max-width:100%;white-space:normal}.health-metrics span{font-size:10px}}

/* ─────────────────────────────────────────────
   PWA INSTALL EXPERIENCE
───────────────────────────────────────────── */
.pwa-install-banner{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;width:min(520px,calc(100vw - 28px));display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 14px 14px 18px;border-radius:18px;background:rgba(15,23,42,.96);border:1px solid rgba(255,255,255,.10);box-shadow:0 24px 80px rgba(0,0,0,.42);backdrop-filter:blur(18px);color:#F8FAFC;animation:pwaBannerIn .35s ease both;}
.pwa-install-banner.hidden{display:none!important;}
.pwa-install-copy{display:flex;flex-direction:column;gap:3px;min-width:0;}
.pwa-install-copy strong{font-size:14px;font-weight:800;letter-spacing:-.01em;color:#F8FAFC;}
.pwa-install-copy span{font-size:12px;color:#94A3B8;line-height:1.35;}
.pwa-install-actions{display:flex;align-items:center;gap:8px;flex-shrink:0;}
.pwa-install-btn{border:0;border-radius:12px;padding:10px 14px;background:#12E0C5;color:#06101C;font-weight:800;cursor:pointer;}
.pwa-dismiss-btn{width:34px;height:34px;border-radius:12px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.05);color:#CBD5E1;font-size:22px;line-height:1;cursor:pointer;}
@keyframes pwaBannerIn{from{opacity:0;transform:translate(-50%,16px) scale(.98)}to{opacity:1;transform:translate(-50%,0) scale(1)}}
@media(max-width:760px){.pwa-install-banner{bottom:calc(92px + env(safe-area-inset-bottom));}}


/* v14 — Reconnect + PWA + KPI layout refinements */
.reconnect-btn svg{transition:transform .25s ease}.reconnect-btn:active svg{transform:rotate(120deg)}
.pro-icon{width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;background:rgba(18,224,197,.10);color:var(--green);border:1px solid rgba(18,224,197,.16);flex:0 0 24px}
.pro-icon svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.dash-smart-kpis{grid-template-columns:repeat(2,minmax(0,1fr))!important;align-items:stretch;max-width:100%}
.dash-smart-kpis .smart-kpi:nth-child(5){grid-column:1/-1;min-height:118px}
.smart-kpi-value{overflow:hidden;text-overflow:ellipsis;max-width:100%}
@media(min-width:1180px){.dash-smart-kpis .smart-kpi:nth-child(5) .smart-kpi-value{font-size:clamp(28px,3.1vw,42px)}}
@media(max-width:620px){.dash-smart-kpis{grid-template-columns:1fr!important}.dash-smart-kpis .smart-kpi:nth-child(5){grid-column:auto}.reconnect-btn{display:inline-flex!important}}
.pwa-install-banner{max-width:min(560px,calc(100vw - 28px))}
.pwa-install-copy span{max-width:360px}
.prof-cat-ico{width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border-radius:11px;background:rgba(77,159,255,.12);border:1px solid rgba(77,159,255,.18);color:#7bb3ff}
.prof-cat-ico svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.env-card .prof-cat-ico{margin-bottom:4px}


/* ══════════════════════════════════════════════
   PATCH v15 — correções reais mobile/PWA/ocultar
   ══════════════════════════════════════════════ */
@media (max-width: 767px){
  html, body{
    height:100%;
    min-height:100%;
    overflow:hidden !important;
    position:fixed !important;
    inset:0 !important;
    width:100% !important;
  }
  #root, #app{
    height:100dvh !important;
    min-height:100dvh !important;
    width:100% !important;
    max-width:none !important;
    margin:0 !important;
    overflow:hidden !important;
  }
  .content{
    flex:1 1 auto !important;
    min-height:0 !important;
    overflow-y:auto !important;
    overflow-x:hidden !important;
    -webkit-overflow-scrolling:touch !important;
    padding-bottom:calc(155px + env(safe-area-inset-bottom, 24px)) !important;
    scroll-padding-bottom:calc(155px + env(safe-area-inset-bottom, 24px)) !important;
  }
  .content .page.active{
    padding-bottom:calc(130px + env(safe-area-inset-bottom, 24px)) !important;
  }
  .nav{
    position:fixed !important;
    left:0 !important;
    right:0 !important;
    bottom:0 !important;
    top:auto !important;
    transform:none !important;
    width:100% !important;
    max-width:none !important;
    height:calc(78px + env(safe-area-inset-bottom, 24px)) !important;
    padding:9px 8px calc(10px + env(safe-area-inset-bottom, 24px)) !important;
    z-index:2147482000 !important;
    border-top:1px solid rgba(100,140,200,.20) !important;
    background:rgba(5,12,24,.985) !important;
    backdrop-filter:blur(28px) !important;
    -webkit-backdrop-filter:blur(28px) !important;
    box-shadow:0 -18px 42px rgba(0,0,0,.42) !important;
  }
  .nav-item{min-width:0 !important;gap:3px !important;}
  .nav-label{font-size:clamp(10px,2.55vw,12px) !important;white-space:nowrap !important;}
  .nav-icon svg{width:22px !important;height:22px !important;}

  /* Topo financeiro 2 em cima + 2 em baixo no telefone */
  .bal-row{
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    gap:8px !important;
    overflow:visible !important;
  }
  .bal-box{
    min-width:0 !important;
    padding:12px 13px !important;
  }
  .bal-val{
    font-size:clamp(14px,4.2vw,19px) !important;
    white-space:nowrap !important;
    overflow:hidden !important;
    text-overflow:ellipsis !important;
  }
  .saldo-bar{
    display:grid !important;
    grid-template-columns:minmax(0,auto) 1fr !important;
    gap:10px !important;
    align-items:center !important;
  }
  .saldo-val{
    font-size:clamp(24px,8vw,42px) !important;
    text-align:right !important;
    white-space:nowrap !important;
    overflow:hidden !important;
    text-overflow:ellipsis !important;
  }

  /* KPIs inteligentes: 2 + 2 + 1 também no mobile */
  .dash-smart-kpis{
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    gap:10px !important;
  }
  .dash-smart-kpis .smart-kpi:nth-child(5){
    grid-column:1/-1 !important;
  }
  .smart-kpi{
    min-height:116px !important;
    padding:14px !important;
  }
  .smart-kpi-value{
    font-size:clamp(22px,7vw,34px) !important;
    white-space:nowrap !important;
    overflow:hidden !important;
    text-overflow:ellipsis !important;
  }
  .smart-kpi-meta{font-size:12px !important;}

  /* Margem final para o último conteúdo não ficar cortado pela navbar */
  .page .item:last-child,
  .hist-item:last-child,
  .env-card:last-child,
  .note-card:last-child,
  .dash-card:last-child,
  #list-hist > *:last-child,
  #list-ganhos > *:last-child,
  #list-gastos > *:last-child,
  #list-devo > *:last-child,
  #list-mdev > *:last-child,
  #list-notas > *:last-child{
    margin-bottom:calc(120px + env(safe-area-inset-bottom, 24px)) !important;
  }
}

/* Ocultar/mostrar: ocultar apenas valores, nunca nomes/descrições */
.item-name .mask-name,
.lembrete-titulo .mask-name{display:none!important;}

/* ═══════════════════════════════════════════════════
   IMPORTAÇÃO DE EXTRATOS
═══════════════════════════════════════════════════ */
.hist-action-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.import-main-btn{background:rgba(18,224,197,.12)!important;border-color:rgba(18,224,197,.25)!important;color:var(--green)!important}
.import-overlay{z-index:12000!important}
.import-modal-box{max-width:920px!important;width:min(920px,calc(100vw - 24px))!important;max-height:min(86vh,780px);overflow:auto}
.import-upload-card{border:1px dashed rgba(255,255,255,.14);background:rgba(255,255,255,.035);border-radius:16px;padding:14px;margin:16px 0}
.import-help{font-size:12px;color:var(--muted);line-height:1.45;margin-top:8px}
.import-summary{grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0}
.import-summary>div{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:12px}
.import-summary span{display:block;font-size:11px;color:var(--muted);margin-bottom:5px;text-transform:uppercase;letter-spacing:.04em}
.import-summary strong{font-size:16px;color:var(--text)}
.import-preview{margin-top:12px}
.import-loading{padding:16px;color:var(--muted);text-align:center;border:1px solid rgba(255,255,255,.08);border-radius:14px}
.import-table{display:flex;flex-direction:column;gap:8px}
.import-row{display:grid;grid-template-columns:28px minmax(190px,1fr) 110px 160px 120px;gap:8px;align-items:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:10px}
.import-row.dup{opacity:.68;background:rgba(255,200,87,.055);border-color:rgba(255,200,87,.18)}
.import-check{display:flex;align-items:center;justify-content:center}
.import-main{min-width:0}
.import-desc{font-size:13px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.import-meta{font-size:11px;color:var(--muted);margin-top:3px}
.import-type,.import-cat,.import-valor{height:38px!important;font-size:12px!important;margin:0!important}
.dup-badge{display:inline-flex;margin-left:6px;background:rgba(255,200,87,.14);color:var(--yellow);border:1px solid rgba(255,200,87,.25);border-radius:999px;padding:2px 6px;font-size:10px;font-weight:800;vertical-align:middle}
.import-actions{position:sticky;bottom:-18px;background:linear-gradient(180deg,rgba(17,28,51,0),var(--s2) 32%);padding-top:18px}
@media(max-width:760px){
  .hist-action-row{width:100%;justify-content:flex-start}.hist-action-row .report-main-btn{flex:1;justify-content:center}
  .import-modal-box{width:calc(100vw - 14px)!important;max-height:88vh;padding:18px!important}
  .import-summary{grid-template-columns:repeat(2,1fr)}
  .import-row{grid-template-columns:26px 1fr;gap:8px}
  .import-row .import-type,.import-row .import-cat,.import-row .import-valor{grid-column:2;width:100%}
  .import-desc{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
}


/* ═══════════════════════════════════════════════
   VISUAL PROFISSIONAL FINTECH V28
   ═══════════════════════════════════════════════ */

:root{
  --bg:#070B14 !important;
  --s1:#101827 !important;
  --s2:#0F172A !important;
  --card:#111C2D !important;
  --border:rgba(255,255,255,.07) !important;

  --text:#F8FAFC !important;
  --muted:#94A3B8 !important;

  --green:#12BFAE !important;
  --blue:#1D4ED8 !important;
  --warn:#F59E0B !important;
  --danger:#EF4444 !important;
}

/* fundo */
body{
  background:
    radial-gradient(circle at top left, rgba(18,191,174,.06), transparent 28%),
    radial-gradient(circle at bottom right, rgba(29,78,216,.05), transparent 28%),
    #070B14 !important;

  color:var(--text) !important;
}

/* sidebar */
.sidebar,
.side,
.left-panel{
  background:rgba(10,15,25,.94) !important;
  border-right:1px solid rgba(255,255,255,.06) !important;
  backdrop-filter:blur(14px);
}

/* cards */
.card,
.item,
.form-card,
.panel,
.summary-card,
.kpi,
.modal-card{
  background:linear-gradient(180deg,#101827,#0F172A) !important;
  border:1px solid rgba(255,255,255,.06) !important;
  box-shadow:none !important;
}

/* hover discreto */
.card:hover,
.item:hover{
  border-color:rgba(18,191,174,.18) !important;
  transform:translateY(-1px);
  transition:.18s ease;
}

/* títulos */
h1,h2,h3,
.page-title,
.sec-title{
  color:#F8FAFC !important;
  letter-spacing:-0.03em;
}

/* subtítulos */
.muted,
.subtitle,
.sec-sub,
label{
  color:#94A3B8 !important;
}

/* valores */
.amount,
.item-amt,
.big-value,
.kpi-value{
  color:#F8FAFC !important;
  font-weight:800 !important;
}

/* ganhos */
.pos,
.green,
.success{
  color:#12BFAE !important;
}

/* gastos */
.neg,
.danger,
.red{
  color:#EF4444 !important;
}

/* aviso */
.warn,
.yellow{
  color:#F59E0B !important;
}

/* botões */
button,
.btn,
.confirm-btn,
.abt{
  border-radius:12px !important;
  border:1px solid rgba(255,255,255,.06) !important;
  background:#111C2D !important;
  color:#E2E8F0 !important;
  box-shadow:none !important;
}

button:hover,
.btn:hover,
.confirm-btn:hover,
.abt:hover{
  background:#162235 !important;
  border-color:rgba(18,191,174,.18) !important;
}

/* botão principal */
.btn-green,
.confirm-btn.green,
.abt.ok{
  background:#12BFAE !important;
  color:#071019 !important;
  border:none !important;
  font-weight:800 !important;
}

/* botões secundários */
.btn-blue,
.abt.part{
  background:rgba(29,78,216,.12) !important;
  color:#93C5FD !important;
}

/* inputs */
input,
textarea,
select,
.inp{
  background:#0B1322 !important;
  border:1px solid rgba(255,255,255,.06) !important;
  color:#F8FAFC !important;
  border-radius:12px !important;
}

input:focus,
textarea:focus,
select:focus{
  border-color:rgba(18,191,174,.35) !important;
  box-shadow:0 0 0 3px rgba(18,191,174,.08) !important;
}

/* navegação */
.nav-item,
.side-link{
  color:#94A3B8 !important;
}

.nav-item.active,
.side-link.active{
  background:rgba(18,191,174,.10) !important;
  color:#F8FAFC !important;
  border:1px solid rgba(18,191,174,.16) !important;
}

/* badges */
.badge{
  border:none !important;
  border-radius:999px !important;
  background:rgba(255,255,255,.07) !important;
  color:#CBD5E1 !important;
}

/* gráficos e tabelas */
table{
  border-color:rgba(255,255,255,.06) !important;
}

tr{
  border-bottom:1px solid rgba(255,255,255,.05) !important;
}

/* modais */
.modal,
.invoice-box,
.phone-choice-box{
  background:#0F172A !important;
  border:1px solid rgba(255,255,255,.06) !important;
  box-shadow:0 30px 80px rgba(0,0,0,.45) !important;
}

/* scroll */
::-webkit-scrollbar{
  width:8px;
  height:8px;
}

::-webkit-scrollbar-track{
  background:#0B1220;
}

::-webkit-scrollbar-thumb{
  background:#1E293B;
  border-radius:999px;
}

::-webkit-scrollbar-thumb:hover{
  background:#334155;
}

/* mobile refinado */
@media(max-width:700px){

  .card,
  .item{
    border-radius:16px !important;
  }

  button,
  .btn,
  .abt{
    min-height:38px !important;
  }

  .bottom-nav{
    background:rgba(7,11,20,.96) !important;
    border-top:1px solid rgba(255,255,255,.06) !important;
    backdrop-filter:blur(16px);
  }
}



/* ═══════════════════════════════════════════════
   VISUAL ESTILO MOCKUP FINTECH V29
   Mais próximo da imagem enviada
   ═══════════════════════════════════════════════ */

:root{
  --bg:#050A12 !important;
  --s1:#0D1522 !important;
  --s2:#111B2B !important;
  --s3:#162235 !important;
  --card:#111B2B !important;
  --border:rgba(148,163,184,.12) !important;
  --text:#F8FAFC !important;
  --muted:#9AA7BA !important;
  --green:#18C7B7 !important;
  --blue:#3B82F6 !important;
  --red:#F05252 !important;
  --yellow:#EAB308 !important;
}

/* Fundo geral mais sóbrio */
body{
  background:
    radial-gradient(circle at 12% 0%, rgba(24,199,183,.07), transparent 25%),
    radial-gradient(circle at 90% 20%, rgba(59,130,246,.045), transparent 28%),
    #050A12 !important;
  color:#F8FAFC !important;
}

/* Estrutura desktop mais parecida com painel bancário */
@media(min-width:1024px){
  #app{
    background:transparent !important;
  }

  .nav{
    width:250px !important;
    background:rgba(7,12,22,.88) !important;
    border-right:1px solid rgba(148,163,184,.12) !important;
    box-shadow:inset -1px 0 0 rgba(255,255,255,.02) !important;
    padding-top:28px !important;
  }

  .nav-item{
    height:46px !important;
    margin:2px 14px !important;
    padding:0 15px !important;
    border-radius:12px !important;
    color:#94A3B8 !important;
    border:1px solid transparent !important;
  }

  .nav-item.active{
    background:linear-gradient(90deg,rgba(24,199,183,.16),rgba(255,255,255,.035)) !important;
    border-color:rgba(24,199,183,.18) !important;
  }

  .nav-item.active::before{
    content:"";
    position:absolute;
    left:0;
    top:10px;
    bottom:10px;
    width:3px;
    border-radius:999px;
    background:#18C7B7;
  }

  .nav-label{
    font-size:14px !important;
    font-weight:600 !important;
  }

  .nav-icon svg{
    width:20px !important;
    height:20px !important;
    stroke-width:1.9 !important;
  }

  .topbar{
    margin-left:250px !important;
    padding:28px 32px 14px !important;
    background:transparent !important;
    border-bottom:none !important;
  }

  .content{
    padding-left:282px !important;
    padding-right:32px !important;
    padding-top:10px !important;
    max-width:none !important;
  }
}

/* Marca menos neon e mais premium */
.appname,
.splash-logo,
.auth-logo{
  font-size:34px !important;
  font-weight:900 !important;
  letter-spacing:-.055em !important;
  background:linear-gradient(135deg,#18C7B7 0%,#3B82F6 95%) !important;
  -webkit-background-clip:text !important;
  background-clip:text !important;
  -webkit-text-fill-color:transparent !important;
  filter:none !important;
}

/* Topbar mais limpa */
.topbar-row{
  align-items:center !important;
}

.topbar-right{
  gap:8px !important;
}

.icon-btn,
.reconnect-btn,
.date-pill{
  background:#111B2B !important;
  border:1px solid rgba(148,163,184,.12) !important;
  box-shadow:none !important;
  color:#CBD5E1 !important;
}

.date-pill{
  height:34px !important;
  padding:0 14px !important;
  border-radius:999px !important;
  font-size:12px !important;
}

/* Resumo superior em cartões elegantes */
.bal-row{
  gap:14px !important;
  margin-top:22px !important;
  display:grid !important;
  grid-template-columns:repeat(4,minmax(0,1fr)) !important;
}

.bal-box{
  min-height:74px !important;
  padding:16px 18px !important;
  border-radius:14px !important;
  background:linear-gradient(180deg,#111B2B,#0E1726) !important;
  border:1px solid rgba(148,163,184,.12) !important;
  box-shadow:0 12px 26px rgba(0,0,0,.16) !important;
}

.bal-lbl{
  font-size:12px !important;
  text-transform:uppercase !important;
  letter-spacing:.08em !important;
  color:#7E8CA3 !important;
  font-weight:800 !important;
}

.bal-val{
  margin-top:8px !important;
  font-size:18px !important;
  font-weight:900 !important;
  letter-spacing:-.035em !important;
}

/* Saldo líquido mais bancário */
.saldo-bar{
  margin-top:12px !important;
  min-height:76px !important;
  padding:16px 22px !important;
  border-radius:16px !important;
  background:linear-gradient(180deg,#111B2B,#0E1726) !important;
  border:1px solid rgba(148,163,184,.12) !important;
  box-shadow:0 16px 34px rgba(0,0,0,.18) !important;
}

.saldo-lbl{
  font-size:14px !important;
  color:#94A3B8 !important;
  font-weight:700 !important;
}

.saldo-val{
  font-size:32px !important;
  font-weight:900 !important;
  letter-spacing:-.055em !important;
  color:#F8FAFC !important;
}

/* Cartões gerais estilo glass/bank */
.card,
.item,
.form-card,
.dash-card,
.budget-item,
.env-card,
.setting-row,
.hist-item,
.lembrete-card{
  background:linear-gradient(180deg,#111B2B,#0E1726) !important;
  border:1px solid rgba(148,163,184,.12) !important;
  border-radius:16px !important;
  box-shadow:0 14px 30px rgba(0,0,0,.18) !important;
}

.card:hover,
.item:hover,
.dash-card:hover{
  border-color:rgba(24,199,183,.22) !important;
  box-shadow:0 18px 40px rgba(0,0,0,.22) !important;
}

/* Secções */
.sec-title,
.dash-title,
.page-title{
  font-size:24px !important;
  font-weight:900 !important;
  letter-spacing:-.045em !important;
  color:#F8FAFC !important;
}

.sec-sub,
.dash-sub{
  color:#94A3B8 !important;
  font-size:13px !important;
}

/* Botões menos coloridos */
.btn,
.confirm-btn,
.abt,
.report-main-btn{
  background:#111B2B !important;
  border:1px solid rgba(148,163,184,.12) !important;
  color:#CBD5E1 !important;
  border-radius:12px !important;
  box-shadow:none !important;
}

.btn-green,
.confirm-btn.green{
  background:#18C7B7 !important;
  color:#031014 !important;
  border:none !important;
}

.btn-blue,
.abt.part{
  background:rgba(59,130,246,.11) !important;
  color:#93C5FD !important;
  border:1px solid rgba(59,130,246,.18) !important;
}

.btn-yellow{
  background:rgba(234,179,8,.12) !important;
  color:#FACC15 !important;
  border:1px solid rgba(234,179,8,.18) !important;
}

.btn-red,
.abt.del{
  background:rgba(240,82,82,.12) !important;
  color:#FCA5A5 !important;
  border:1px solid rgba(240,82,82,.18) !important;
}

/* Inputs premium */
.inp,
input,
select,
textarea{
  background:#0A1220 !important;
  border:1px solid rgba(148,163,184,.13) !important;
  color:#F8FAFC !important;
  border-radius:12px !important;
  box-shadow:none !important;
}

.inp:focus,
input:focus,
select:focus,
textarea:focus{
  border-color:rgba(24,199,183,.45) !important;
  box-shadow:0 0 0 3px rgba(24,199,183,.08) !important;
}

/* Dashboard */
.dash-exec-hero{
  background:linear-gradient(135deg,rgba(24,199,183,.08),rgba(59,130,246,.035)) !important;
  border:1px solid rgba(148,163,184,.12) !important;
  border-radius:20px !important;
  padding:26px 28px !important;
  box-shadow:0 18px 40px rgba(0,0,0,.2) !important;
}

.dash-smart-kpis{
  display:grid !important;
  gap:14px !important;
}

@media(min-width:1024px){
  .dash-smart-kpis{
    grid-template-columns:repeat(4,minmax(0,1fr)) !important;
  }
}

/* Tabelas e listas */
.item-name{
  font-size:14px !important;
  font-weight:800 !important;
  color:#F8FAFC !important;
}

.item-meta{
  font-size:12px !important;
  color:#94A3B8 !important;
}

.item-amt{
  font-size:16px !important;
  font-weight:900 !important;
}

/* Mobile: igual ao mockup, mais compacto */
@media(max-width:700px){
  .topbar{
    padding:18px 16px 10px !important;
    background:transparent !important;
    border-bottom:none !important;
  }

  .appname{
    font-size:31px !important;
  }

  .topbar-row{
    gap:10px !important;
  }

  .topbar-right{
    gap:6px !important;
  }

  .date-pill{
    display:none !important;
  }

  .bal-row{
    grid-template-columns:repeat(2,minmax(0,1fr)) !important;
    gap:10px !important;
    margin-top:18px !important;
  }

  .bal-box{
    min-height:68px !important;
    padding:14px !important;
    border-radius:14px !important;
  }

  .bal-lbl{
    font-size:11px !important;
  }

  .bal-val{
    font-size:16px !important;
  }

  .saldo-bar{
    min-height:86px !important;
    align-items:center !important;
    padding:16px !important;
    margin-top:12px !important;
    border-radius:18px !important;
  }

  .saldo-val{
    font-size:30px !important;
    line-height:1.05 !important;
    text-align:right !important;
  }

  .content{
    padding:14px 16px calc(110px + env(safe-area-inset-bottom, 20px)) !important;
  }

  .sec-title,
  .dash-title{
    font-size:22px !important;
  }

  .item,
  .hist-item,
  .dash-card{
    border-radius:18px !important;
  }

  .nav{
    background:rgba(5,10,18,.96) !important;
    border-top:1px solid rgba(148,163,184,.12) !important;
    box-shadow:0 -18px 45px rgba(0,0,0,.45) !important;
  }

  .nav-icon svg{
    stroke-width:1.8 !important;
  }

  .nav-item.active{
    color:#18C7B7 !important;
  }
}

/* Remover excesso neon dos indicadores */
.online-dot{
  background:#18C7B7 !important;
  box-shadow:0 0 12px rgba(24,199,183,.45) !important;
}

/* Badges premium */
.badge{
  font-size:10px !important;
  letter-spacing:.05em !important;
  background:rgba(148,163,184,.11) !important;
  color:#CBD5E1 !important;
  border:1px solid rgba(148,163,184,.08) !important;
}

.badge.paid{
  background:rgba(24,199,183,.12) !important;
  color:#5EEAD4 !important;
}

.badge.pend{
  background:rgba(240,82,82,.12) !important;
  color:#FCA5A5 !important;
}

.badge.part{
  background:rgba(59,130,246,.12) !important;
  color:#93C5FD !important;
}

/* LAYOUT FINAL ESTILO MOCKUP V30 */
:root{--bg:#050A12!important;--s1:#0D1522!important;--s2:#101A2A!important;--s3:#162235!important;--card:#101A2A!important;--border:rgba(148,163,184,.13)!important;--text:#F8FAFC!important;--muted:#9AA7BA!important;--green:#14C8B8!important;--blue:#3B82F6!important;--red:#FF4D3F!important;--yellow:#D99A1E!important}
html,body{background:radial-gradient(circle at 18% 0%,rgba(20,200,184,.075),transparent 26%),radial-gradient(circle at 90% 20%,rgba(59,130,246,.045),transparent 28%),#050A12!important;color:#F8FAFC!important}
@media(min-width:1024px){
#app{display:flex!important;flex-direction:column!important;min-height:100vh!important;background:transparent!important}
.nav{position:fixed!important;top:14px!important;left:14px!important;bottom:14px!important;width:238px!important;min-width:238px!important;max-width:238px!important;height:auto!important;padding:22px 10px 18px!important;border:1px solid rgba(148,163,184,.12)!important;background:linear-gradient(180deg,rgba(9,15,26,.96),rgba(7,12,22,.96))!important;backdrop-filter:blur(18px)!important;-webkit-backdrop-filter:blur(18px)!important;box-shadow:0 22px 70px rgba(0,0,0,.28)!important;display:flex!important;flex-direction:column!important;gap:5px!important;z-index:100!important}
.nav::before{content:"MeuCash";display:block;margin:8px 14px 28px;font-size:22px;font-weight:900;letter-spacing:-.04em;color:#F8FAFC}
.nav-item{height:46px!important;border-radius:10px!important;padding:0 14px!important;margin:0!important;display:flex!important;align-items:center!important;justify-content:flex-start!important;flex-direction:row!important;gap:12px!important;border:1px solid transparent!important;background:transparent!important;color:#CBD5E1!important}
.nav-item.active{background:linear-gradient(90deg,rgba(20,200,184,.18),rgba(255,255,255,.045))!important;border-color:rgba(20,200,184,.18)!important;color:#14C8B8!important}
.nav-item.active::before{content:"";position:absolute;left:-1px;width:3px;height:28px;border-radius:0 999px 999px 0;background:#14C8B8}
.nav-icon{width:22px!important;height:22px!important}.nav-icon svg{width:20px!important;height:20px!important;stroke-width:1.85!important}.nav-label{font-size:14px!important;font-weight:600!important;letter-spacing:-.01em!important}.nav-dot{display:none!important}
.topbar{margin-left:266px!important;padding:26px 34px 0!important;background:transparent!important;border:none!important;position:relative!important;z-index:20!important}.topbar-row{border-bottom:1px solid rgba(148,163,184,.12)!important;padding-bottom:20px!important}
.appname{font-size:0!important;width:auto!important}.appname::before{content:"Início";display:block;font-size:26px;line-height:1;font-weight:900;letter-spacing:-.04em;color:#F8FAFC;-webkit-text-fill-color:#F8FAFC;background:none}.appname::after{content:"Visão geral das suas finanças";display:block;margin-top:8px;font-size:14px;font-family:var(--font-main,Inter,sans-serif);font-weight:400;letter-spacing:0;color:#9AA7BA;-webkit-text-fill-color:#9AA7BA}
.topbar-right{gap:12px!important}.date-pill{height:34px!important;padding:0 14px!important;border-radius:10px!important;background:transparent!important;border:none!important;color:#E2E8F0!important;font-size:14px!important}.icon-btn{width:38px!important;height:38px!important;border-radius:12px!important;background:transparent!important;border:none!important;color:#E2E8F0!important}.online-dot{display:none!important}
.bal-row{margin-top:20px!important;display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:18px!important}.content{margin-left:266px!important;padding:18px 34px 40px!important;max-width:none!important;overflow-y:auto!important}#pg-dash,.page.active{max-width:1280px!important;margin:0 auto!important}
}
.bal-box{min-height:118px!important;padding:22px!important;border-radius:12px!important;background:linear-gradient(180deg,rgba(17,27,43,.98),rgba(12,20,33,.98))!important;border:1px solid rgba(148,163,184,.13)!important;box-shadow:none!important;display:flex!important;flex-direction:column!important;justify-content:center!important}
.bal-lbl{color:#E2E8F0!important;text-transform:none!important;letter-spacing:0!important;font-size:15px!important;font-weight:500!important}.bal-val{color:#F8FAFC!important;margin-top:16px!important;font-size:24px!important;font-weight:800!important;letter-spacing:-.04em!important}
.saldo-bar{display:none!important}.dash-exec-hero{display:none!important}.dash-smart-kpis{margin-top:0!important}
.dash-smart-grid,.dash-grid,#pg-dash .dash-smart-grid{display:grid!important;grid-template-columns:1.65fr 1fr!important;gap:18px!important;align-items:start!important}
.dash-card,.card,.item,.hist-item,.setting-row,.form-card,.env-card,.budget-item,.lembrete-card{background:linear-gradient(180deg,rgba(17,27,43,.98),rgba(12,20,33,.98))!important;border:1px solid rgba(148,163,184,.13)!important;border-radius:14px!important;box-shadow:none!important}
.dash-card{min-height:190px!important;padding:20px!important}.dash-card-title,.sec-title,.sec-title-sm{color:#F8FAFC!important;font-size:18px!important;font-weight:800!important;letter-spacing:-.03em!important}
.item{padding:16px 18px!important;margin-bottom:10px!important}.item-name{font-size:14px!important;font-weight:700!important;color:#F8FAFC!important}.item-meta{font-size:12px!important;color:#9AA7BA!important}.item-amt{font-size:15px!important;font-weight:800!important}
.btn,.confirm-btn,.abt,.report-main-btn{border-radius:10px!important;background:#111B2B!important;border:1px solid rgba(148,163,184,.13)!important;color:#E2E8F0!important;box-shadow:none!important}
.btn-green,.confirm-btn.green{background:#14C8B8!important;border:none!important;color:#031014!important}.btn-blue,.abt.part{background:rgba(59,130,246,.12)!important;color:#93C5FD!important;border-color:rgba(59,130,246,.20)!important}.btn-red,.abt.del{background:rgba(255,77,63,.12)!important;color:#FDA4AF!important;border-color:rgba(255,77,63,.18)!important}.btn-yellow{background:rgba(217,154,30,.12)!important;color:#FACC15!important;border-color:rgba(217,154,30,.18)!important}
.inp,input,select,textarea{background:#0B1322!important;border:1px solid rgba(148,163,184,.13)!important;color:#F8FAFC!important;border-radius:10px!important}.inp:focus,input:focus,select:focus,textarea:focus{border-color:rgba(20,200,184,.45)!important;box-shadow:0 0 0 3px rgba(20,200,184,.08)!important}
@media(min-width:1024px){.page:not(#pg-dash){max-width:1180px!important;margin:0 auto!important}.sec-hdr{margin-bottom:18px!important}.form-card{max-width:760px!important}}
@media(max-width:700px){.topbar{padding:20px 16px 12px!important;background:#050A12!important;border-bottom:1px solid rgba(148,163,184,.10)!important}.appname{font-size:30px!important;letter-spacing:-.05em!important;filter:none!important}.date-pill{display:none!important}.bal-row{margin-top:18px!important;display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px!important}.bal-box{min-height:86px!important;padding:16px!important;border-radius:14px!important}.bal-lbl{font-size:12px!important}.bal-val{font-size:17px!important;margin-top:10px!important}.saldo-bar{display:flex!important;margin-top:12px!important;min-height:96px!important;border-radius:18px!important;padding:18px!important}.saldo-val{font-size:30px!important;color:#14C8B8!important}.content{padding:18px 16px calc(118px + env(safe-area-inset-bottom,20px))!important}.dash-smart-grid,.dash-grid,#pg-dash .dash-smart-grid{grid-template-columns:1fr!important;gap:14px!important}.dash-card{min-height:150px!important;border-radius:18px!important}.nav{background:rgba(5,10,18,.97)!important;border-top:1px solid rgba(148,163,184,.12)!important;box-shadow:0 -20px 46px rgba(0,0,0,.5)!important}.nav-item.active{background:transparent!important;border:none!important;color:#14C8B8!important}}
.appname,.auth-logo,.splash-logo{filter:none!important}.badge{border-radius:999px!important;background:rgba(148,163,184,.12)!important;border:1px solid rgba(148,163,184,.08)!important;color:#CBD5E1!important}


/* PROFILE TYPE SELECTOR V31 */
.profile-type-selector{
  margin:14px 0 16px;
  padding:12px;
  border-radius:16px;
  background:rgba(15,23,42,.64);
  border:1px solid rgba(148,163,184,.14);
}
.profile-type-title{
  font-size:12px;
  color:var(--muted);
  font-weight:700;
  margin-bottom:10px;
}
.profile-type-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px;
}
.profile-type-card{
  display:flex;
  align-items:flex-start;
  gap:9px;
  text-align:left;
  border-radius:14px!important;
  padding:12px!important;
  background:#0B1322!important;
  border:1px solid rgba(148,163,184,.14)!important;
  cursor:pointer;
  min-height:86px;
}
.profile-type-card.active{
  border-color:rgba(20,200,184,.5)!important;
  background:linear-gradient(180deg,rgba(20,200,184,.12),rgba(17,27,43,.95))!important;
}
.profile-type-icon{
  width:32px;
  height:32px;
  border-radius:12px;
  display:flex;
  align-items:center;
  justify-content:center;
  background:rgba(20,200,184,.10);
  flex:0 0 auto;
}
.profile-type-card strong{
  display:block;
  color:#F8FAFC;
  font-size:13px;
  margin-bottom:4px;
}
.profile-type-card span{
  display:block;
  color:#94A3B8;
  font-size:11px;
  line-height:1.35;
}
body.profile-business .appname::after{
  content:"Gestão financeira do seu negócio";
}
@media(max-width:520px){
  .profile-type-grid{
    grid-template-columns:1fr;
  }
}


/* PROFILE TYPE SELECTOR FIX V32 */
.profile-type-selector{
  margin:0 0 14px;
  padding:12px;
  border-radius:16px;
  background:rgba(15,23,42,.74);
  border:1px solid rgba(148,163,184,.16);
}
.profile-type-title{
  font-size:12px;
  color:var(--muted);
  font-weight:800;
  margin-bottom:10px;
}
.profile-type-grid{
  display:grid;
  grid-template-columns:1fr 1fr;
  gap:10px;
}
.profile-type-card{
  display:flex;
  align-items:flex-start;
  gap:9px;
  text-align:left;
  border-radius:14px!important;
  padding:12px!important;
  background:#0B1322!important;
  border:1px solid rgba(148,163,184,.14)!important;
  cursor:pointer;
  min-height:86px;
}
.profile-type-card.active{
  border-color:rgba(20,200,184,.55)!important;
  background:linear-gradient(180deg,rgba(20,200,184,.14),rgba(17,27,43,.95))!important;
}
.profile-type-icon{
  width:32px;
  height:32px;
  border-radius:12px;
  display:flex;
  align-items:center;
  justify-content:center;
  background:rgba(20,200,184,.10);
  flex:0 0 auto;
}
.profile-type-card strong{
  display:block;
  color:#F8FAFC;
  font-size:13px;
  margin-bottom:4px;
}
.profile-type-card span{
  display:block;
  color:#94A3B8;
  font-size:11px;
  line-height:1.35;
}
body.profile-business .appname::after{
  content:"Gestão financeira do seu negócio";
}
@media(max-width:520px){
  .profile-type-grid{grid-template-columns:1fr;}
}


/* BUSINESS MODE STYLE V33 */
body.profile-business{
  --green:#3B82F6!important;
}

body.profile-business .nav::before{
  content:"MeuCash Business"!important;
}

body.profile-business .appname::before{
  content:"Dashboard Empresarial"!important;
}

body.profile-business .bal-box{
  background:linear-gradient(180deg,#122033,#0E1726)!important;
}

body.profile-business .btn-green,
body.profile-business .confirm-btn.green{
  background:#3B82F6!important;
  color:#fff!important;
}

body.profile-business .badge{
  background:rgba(59,130,246,.14)!important;
}


/* PROFILE SWITCH DEFINICOES V34 */
.profile-switch-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.profile-switch-btn{min-height:42px;border-radius:12px!important;background:#0B1322!important;color:#94A3B8!important;border:1px solid rgba(148,163,184,.14)!important;font-weight:800!important}
.profile-switch-btn.active{background:linear-gradient(180deg,rgba(20,200,184,.16),rgba(17,27,43,.95))!important;border-color:rgba(20,200,184,.45)!important;color:#F8FAFC!important}
body.profile-business .nav::before{content:"MeuCash Business"!important}
body.profile-business .appname::before{content:"Dashboard Empresarial"!important}
body.profile-business .appname::after{content:"Gestão financeira do seu negócio"!important}
.profile-type-selector{margin:0 0 14px;padding:12px;border-radius:16px;background:rgba(15,23,42,.74);border:1px solid rgba(148,163,184,.16)}
.profile-type-title{font-size:12px;color:var(--muted);font-weight:800;margin-bottom:10px}
.profile-type-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.profile-type-card{display:flex;align-items:flex-start;gap:9px;text-align:left;border-radius:14px!important;padding:12px!important;background:#0B1322!important;border:1px solid rgba(148,163,184,.14)!important;cursor:pointer;min-height:86px}
.profile-type-card.active{border-color:rgba(20,200,184,.55)!important;background:linear-gradient(180deg,rgba(20,200,184,.14),rgba(17,27,43,.95))!important}
.profile-type-icon{width:32px;height:32px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:rgba(20,200,184,.10);flex:0 0 auto}
.profile-type-card strong{display:block;color:#F8FAFC;font-size:13px;margin-bottom:4px}
.profile-type-card span{display:block;color:#94A3B8;font-size:11px;line-height:1.35}
@media(max-width:520px){.profile-type-grid{grid-template-columns:1fr}}


/* BUSINESS SIGNUP FIELD V35 */
.business-signup-field{
  border-color:rgba(59,130,246,.28)!important;
}
body .profile-type-card[data-profile-type="business"].active{
  border-color:rgba(59,130,246,.55)!important;
  background:linear-gradient(180deg,rgba(59,130,246,.16),rgba(17,27,43,.95))!important;
}


/* ═══════════════════════════════════════════════
   BUSINESS APP SEPARADO V36
   ═══════════════════════════════════════════════ */
.business-app{
  min-height:100vh;
  width:100%;
  background:
    radial-gradient(circle at 15% 0%,rgba(59,130,246,.09),transparent 26%),
    radial-gradient(circle at 90% 10%,rgba(20,200,184,.05),transparent 28%),
    #050A12;
  color:#F8FAFC;
}
.business-sidebar{
  position:fixed;
  top:14px;
  left:14px;
  bottom:14px;
  width:250px;
  padding:24px 12px;
  border:1px solid rgba(148,163,184,.12);
  background:linear-gradient(180deg,rgba(9,15,26,.97),rgba(7,12,22,.97));
  display:flex;
  flex-direction:column;
  gap:6px;
}
.business-brand{
  font-size:22px;
  font-weight:900;
  margin:8px 14px 28px;
}
.business-brand span{
  color:#3B82F6;
}
.business-nav{
  height:46px;
  border-radius:10px!important;
  border:1px solid transparent!important;
  background:transparent!important;
  color:#CBD5E1!important;
  text-align:left;
  padding:0 14px!important;
  font-weight:700!important;
}
.business-nav.active{
  background:linear-gradient(90deg,rgba(59,130,246,.18),rgba(255,255,255,.04))!important;
  border-color:rgba(59,130,246,.22)!important;
  color:#fff!important;
}
.business-main{
  margin-left:282px;
  padding:28px 34px 50px;
}
.business-top{
  display:flex;
  align-items:center;
  justify-content:space-between;
  border-bottom:1px solid rgba(148,163,184,.12);
  padding-bottom:20px;
  margin-bottom:22px;
}
.business-top h1{
  font-size:28px;
  margin:0;
  letter-spacing:-.045em;
}
.business-top p{
  margin:7px 0 0;
  color:#9AA7BA;
}
.business-actions{
  display:flex;
  gap:10px;
}
.business-primary,.business-ghost{
  min-height:38px;
  border-radius:10px!important;
  padding:0 16px!important;
}
.business-primary{
  background:#3B82F6!important;
  color:#fff!important;
  border:none!important;
}
.business-ghost{
  background:#111B2B!important;
  color:#CBD5E1!important;
  border:1px solid rgba(148,163,184,.13)!important;
}
.business-page{
  display:none;
  max-width:1280px;
}
.business-page.active{
  display:block;
}
.business-kpis{
  display:grid;
  grid-template-columns:repeat(4,minmax(0,1fr));
  gap:18px;
  margin-bottom:18px;
}
.business-kpi,.business-card{
  background:linear-gradient(180deg,rgba(17,27,43,.98),rgba(12,20,33,.98));
  border:1px solid rgba(148,163,184,.13);
  border-radius:14px;
  box-shadow:none;
}
.business-kpi{
  min-height:118px;
  padding:22px;
}
.business-kpi span{
  display:block;
  color:#CBD5E1;
  font-size:14px;
}
.business-kpi strong{
  display:block;
  margin-top:16px;
  font-size:24px;
  letter-spacing:-.04em;
}
.business-kpi small{
  color:#9AA7BA;
}
.business-grid{
  display:grid;
  grid-template-columns:1.5fr 1fr;
  gap:18px;
}
.business-card{
  padding:20px;
  min-height:190px;
}
.business-card-large{
  grid-row:span 2;
}
.business-card-head{
  display:flex;
  align-items:flex-start;
  justify-content:space-between;
  gap:12px;
  margin-bottom:16px;
}
.business-card h2{
  margin:0;
  font-size:18px;
}
.business-card-head span,.business-card p{
  color:#9AA7BA;
}
.business-placeholder,.business-empty{
  color:#9AA7BA;
  border:1px dashed rgba(148,163,184,.18);
  border-radius:14px;
  padding:26px;
}
.business-shortcuts{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:10px;
}
.business-shortcuts button{
  min-height:72px;
  border-radius:14px!important;
  background:#111B2B!important;
  color:#E2E8F0!important;
  border:1px solid rgba(148,163,184,.13)!important;
}
.business-form{
  display:grid;
  grid-template-columns:repeat(2,1fr);
  gap:10px;
  margin-bottom:16px;
}
.business-form input,.business-form select{
  background:#0B1322;
  border:1px solid rgba(148,163,184,.13);
  color:#fff;
  border-radius:10px;
  padding:13px;
}
.business-form button{
  background:#3B82F6!important;
  color:#fff!important;
  border:none!important;
  border-radius:10px!important;
}
.business-list{
  display:grid;
  gap:10px;
}
.business-list-item{
  display:flex;
  justify-content:space-between;
  gap:12px;
  padding:14px;
  border-radius:12px;
  background:#0B1322;
  border:1px solid rgba(148,163,184,.10);
}
.business-list-item strong,.business-list-item span{
  display:block;
}
.business-list-item span,.business-list-item small{
  color:#9AA7BA;
  margin-top:4px;
}

@media(max-width:900px){
  .business-sidebar{
    left:0;
    right:0;
    top:auto;
    bottom:0;
    width:auto;
    height:76px;
    flex-direction:row;
    overflow-x:auto;
    padding:8px;
    border-radius:0;
    z-index:2000;
  }
  .business-brand{display:none;}
  .business-nav{
    min-width:110px;
    height:58px;
    text-align:center;
    font-size:12px!important;
  }
  .business-main{
    margin-left:0;
    padding:20px 16px 110px;
  }
  .business-top{
    align-items:flex-start;
    flex-direction:column;
  }
  .business-kpis{
    grid-template-columns:repeat(2,1fr);
    gap:10px;
  }
  .business-grid{
    grid-template-columns:1fr;
  }
  .business-form{
    grid-template-columns:1fr;
  }
}

/* ═══════════════════════════════════════════════════
   EQUIPA & PERMISSÕES v37
═══════════════════════════════════════════════════ */

/* Sidebar role badge */
.sidebar-role-badge {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .04em;
  padding: 3px 10px;
  border-radius: 20px;
  margin: 0 12px 10px;
  text-align: center;
  text-transform: uppercase;
}

/* Equipa page header */
.equipa-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 12px;
  flex-wrap: wrap;
}
.equipa-header h2 { font-size: 20px; font-weight: 700; margin: 0 0 4px; }
.equipa-sub { font-size: 13px; color: var(--muted); margin: 0; }

/* Role summary cards */
.role-summary-grid {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.role-summary-card {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 10px 16px;
  min-width: 130px;
  flex: 1;
}
.role-summary-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  flex-shrink: 0;
}
.role-summary-label { font-size: 12px; color: var(--muted); flex: 1; }
.role-summary-count { font-size: 20px; font-weight: 800; color: var(--text); }

/* Equipa card */
.equipa-card { padding: 0 !important; overflow: hidden; }

/* Filters */
.equipa-filters {
  display: flex;
  gap: 8px;
  padding: 16px;
  border-bottom: 1px solid var(--border);
  flex-wrap: wrap;
  background: var(--card);
}
.equipa-search {
  flex: 1;
  min-width: 160px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-size: 13px;
}
.equipa-filter-role {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--bg);
  color: var(--text);
  font-size: 13px;
  cursor: pointer;
}

/* Member rows */
.equipa-list { padding: 8px 0; }
.equipa-empty {
  padding: 40px 24px;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
}
.equipa-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--border);
  cursor: pointer;
  transition: background .15s;
}
.equipa-row:hover { background: var(--hover, rgba(255,255,255,.03)); }
.equipa-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  flex-shrink: 0;
}
.equipa-info { flex: 1; min-width: 0; }
.equipa-name { font-size: 14px; font-weight: 600; color: var(--text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.equipa-email { font-size: 12px; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.equipa-meta { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; }
.equipa-role-tag { font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 20px; white-space: nowrap; }
.equipa-status { font-size: 11px; padding: 2px 6px; border-radius: 20px; font-weight: 600; }
.status-active { background: #22c55e22; color: #22c55e; }
.status-inactive { background: #ef444422; color: #ef4444; }
.status-pending { background: #f59e0b22; color: #f59e0b; }
.equipa-perms-preview { font-size: 11px; color: var(--muted); max-width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; display: none; }
.equipa-edit-btn { background: none; border: 1px solid var(--border); border-radius: 6px; color: var(--muted); font-size: 13px; padding: 4px 8px; cursor: pointer; flex-shrink: 0; }
.equipa-edit-btn:hover { color: var(--text); border-color: var(--text); }

/* ─── MODAL ─────────────────────────────────────── */
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9000;
  padding: 16px;
}
.modal-box {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 24px 60px rgba(0,0,0,.5);
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 0;
}
.modal-head h3 { font-size: 18px; font-weight: 700; margin: 0; }
.modal-close { background: none; border: none; color: var(--muted); font-size: 18px; cursor: pointer; padding: 4px 8px; border-radius: 6px; }
.modal-close:hover { color: var(--text); background: var(--border); }
.modal-body { padding: 20px; }
.modal-field { margin-bottom: 14px; }
.modal-field label { display: block; font-size: 12px; font-weight: 600; color: var(--muted); margin-bottom: 6px; text-transform: uppercase; letter-spacing: .04em; }
.modal-field input, .modal-field select {
  width: 100%; padding: 10px 12px; border-radius: 8px;
  border: 1px solid var(--border); background: var(--bg);
  color: var(--text); font-size: 14px; box-sizing: border-box;
}
.modal-field input:focus, .modal-field select:focus { outline: none; border-color: var(--green); }
.modal-field input:disabled { opacity: .5; cursor: not-allowed; }

/* Permissões */
.perm-section { margin-top: 18px; }
.perm-section-title { font-size: 12px; font-weight: 700; color: var(--muted); text-transform: uppercase; letter-spacing: .05em; margin-bottom: 8px; }
.perm-note { font-size: 12px; color: var(--muted); margin-bottom: 10px; font-style: italic; }
.perm-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.perm-item {
  display: flex; align-items: center; gap: 8px;
  padding: 8px 10px; border-radius: 8px;
  border: 1px solid var(--border); cursor: pointer;
  font-size: 13px; transition: background .15s;
}
.perm-item:hover { background: var(--hover, rgba(255,255,255,.03)); }
.perm-item input[type=checkbox] { accent-color: var(--green); width: 15px; height: 15px; cursor: pointer; }
.perm-tag { display: inline-block; font-size: 11px; padding: 2px 8px; border-radius: 20px; background: var(--green-bg, #22c55e22); color: var(--green); margin: 2px; }

.modal-actions { display: flex; gap: 10px; margin-top: 20px; }
.modal-btn-cancel { flex: 1; padding: 11px; border-radius: 8px; border: 1px solid var(--border); background: none; color: var(--muted); font-size: 14px; cursor: pointer; }
.modal-btn-save { flex: 2; padding: 11px; border-radius: 8px; border: none; background: var(--green); color: #000; font-size: 14px; font-weight: 700; cursor: pointer; }
.modal-btn-save:disabled { opacity: .5; cursor: not-allowed; }

/* ─── DRAWER ─────────────────────────────────────── */
.drawer-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,.5);
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
  z-index: 8000;
}
.drawer-box {
  background: var(--card);
  border-left: 1px solid var(--border);
  width: 360px;
  max-width: 100vw;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 32px rgba(0,0,0,.4);
}
.drawer-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-bottom: 1px solid var(--border);
}
.drawer-avatar {
  width: 44px; height: 44px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px; font-weight: 800; flex-shrink: 0;
}
.drawer-name { font-size: 16px; font-weight: 700; }
.drawer-email { font-size: 12px; color: var(--muted); }
.drawer-body { padding: 20px; flex: 1; }
.drawer-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
.drawer-row span { color: var(--muted); }
.drawer-perms { margin-top: 18px; }
.drawer-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 20px; }
.drawer-btn-edit, .drawer-btn-toggle, .drawer-btn-remove {
  flex: 1; padding: 10px 8px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: 1px solid var(--border); text-align: center;
}
.drawer-btn-edit { background: none; color: var(--text); }
.drawer-btn-deactivate { background: #ef444422; color: #ef4444; border-color: #ef444444; }
.drawer-btn-activate { background: #22c55e22; color: #22c55e; border-color: #22c55e44; }
.drawer-btn-remove { background: none; color: #ef4444; border-color: #ef444444; }
.drawer-history { margin-top: 20px; }
.drawer-history-list { margin-top: 8px; }
.drawer-history-item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--border); gap: 8px; }
.drawer-history-action { font-size: 12px; color: var(--text); }
.drawer-history-date { font-size: 11px; color: var(--muted); white-space: nowrap; }

/* RH cards */
.rh-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 16px; }
.rh-card { background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 18px 14px; text-align: center; }
.rh-card-icon { font-size: 22px; margin-bottom: 6px; }
.rh-card-label { font-size: 12px; color: var(--muted); margin-bottom: 6px; }
.rh-card-val { font-size: 18px; font-weight: 800; color: var(--text); }

/* Mobile adjustments */
@media (max-width: 640px) {
  .equipa-perms-preview { display: none; }
  .perm-grid { grid-template-columns: 1fr; }
  .drawer-box { width: 100vw; }
  .rh-grid { grid-template-columns: 1fr; }
  .role-summary-grid { gap: 8px; }
  .role-summary-card { min-width: 100px; }
  .equipa-meta { display: none; }
}
