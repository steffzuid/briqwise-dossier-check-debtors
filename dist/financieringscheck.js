/*! Briqwise financieringscheck v1.1.4 | debtor version of the dossier-check: logic, e-mail validation and HubSpot Forms API connector | rules: rules.json */
(function () {
  'use strict';

  var SCRIPT = document.currentScript;
  var DEFAULTS = {"_info":"Briqwise financieringscheck (debtor version of the dossier-check) rules. Edit, commit to main, then purge the jsDelivr cache. Everything here is public.","version":"2026-12-09","hubspot":{"portalId":"25717347","forms":{"report":"d9338ba5-0c0f-4d65-9689-2079b969948e","caseSubmit":"1829b129-48e9-4939-b41c-584645933f02"},"loanDurationUnit":"months"},"ui":{"meetingUrl":"https://meetings-eu1.hubspot.com/rients-teernstra","meetingModalMinWidth":768,"phone":"085 130 37 86","contactName":"Rients Teernstra","contactEmail":"rients@briqwise.com"},"email":{"blockFreeMail":false,"mxCheck":true,"extraBlockedDomains":[]},"loan":{"min":100000,"max":5000000,"termOptionsMonths":[3,6,12,24,36,48,60],"ltvMax":0.75,"ltvHigherRate":0.7,"sweetspotMax":1000000,"goodMax":2500000},"repayment":{"interestOnlyLtv":0.5,"linearYears":10,"shortTermMonths":24,"shortTermInterestOnlyLtv":0.7},"costs":{"financingFee":0.0295,"financingFeeMinBase":100000,"managementFee":0.0025},"guarantee":{"lowLtv":0.5,"lowLtvPct":0.15},"rate":{"min":6.5,"max":8,"termSurcharges":[]}};
  var UI_CSS = "#bw-dc{--v:#1c0057;--v2:#493379;--v3:#77669a;--tx:#344054;--mu:#667085;--bd:#d0d5dd;--bd2:#eaecf0;--sf:#f9fafb;--pe:#feded5;--pe2:#fff4f0;--or:#ff5117;--sel:#ff7b55;--rd:#ff426c;--gr:linear-gradient(40deg,#ff30c1,#ff426c 19%,#ff5117);--ok:#067647;--okb:#ecfdf3;--okd:#abefc6;--wa:#b54708;--wab:#fffaeb;--wad:#fedf89;--da:#c01048;--dab:#fff1f3;--dad:#fecdd6;--mw:#493379;--mwb:#f4f1fa;--mwd:#d9d1ea;container-type:inline-size;font-family:Manrope,sans-serif;color:var(--tx);font-size:16px;line-height:1.5;max-width:880px;margin:0 auto}#bw-dc *{box-sizing:border-box}#bw-dc .dc-card{background:#fff;border-radius:16px;box-shadow:0 4px 8px 9px #0000000d;padding:32px}#bw-dc h2.dc-h{font-family:Ppformula,Manrope,sans-serif;font-weight:800;color:var(--v);font-size:28px;line-height:1.2;margin:0 0 6px}#bw-dc .dc-intro{margin:0 0 20px;color:var(--mu);font-size:15px}#bw-dc .dc-top{display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;font-size:13px;color:var(--mu)}#bw-dc .dc-eyebrow{font-weight:700;color:var(--or);text-transform:none}#bw-dc .dc-lbl{font-size:14px;font-weight:600;color:var(--v);margin:0 0 8px;display:block}#bw-dc .dc-req{color:var(--or);margin-left:2px;font-weight:700}#bw-dc .dc-hint{font-size:13px;color:var(--mu);margin:4px 0 0}#bw-dc .dc-topr{display:inline-flex;align-items:baseline;gap:14px}#bw-dc .dc-prev{all:unset;cursor:pointer;font-family:inherit;font-size:13px;font-weight:700;color:var(--v);text-decoration:underline;text-underline-offset:3px}#bw-dc .dc-prev:hover{color:var(--or)}#bw-dc .dc-prev:focus-visible{outline:2px solid var(--or);outline-offset:3px;border-radius:3px}#bw-dc .dc-prev[hidden]{display:none}@media (max-width:560px){#bw-dc .dc-prev:not([hidden])+span{display:none}}#bw-dc .dc-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;list-style:none;margin:10px 0 22px;padding:0}#bw-dc .dc-steps li{margin:0;padding:0;min-width:0}#bw-dc .dc-steps button{all:unset;box-sizing:border-box;display:grid;gap:8px;width:100%;cursor:default;font-family:inherit}#bw-dc .dc-steps button:before{content:\"\";display:block;height:4px;border-radius:4px;background:var(--bd2);transition:background .25s}#bw-dc .dc-steps .r{display:flex;align-items:center;gap:8px;font-size:13px;line-height:1.25;color:var(--mu);min-width:0}#bw-dc .dc-steps .n{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:700;background:#fff;border:1.5px solid var(--bd);color:var(--mu)}#bw-dc .dc-steps .n svg{width:13px;height:13px;stroke:#fff;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}#bw-dc .dc-steps .done button{cursor:pointer}#bw-dc .dc-steps .done button:before{background:var(--v)}#bw-dc .dc-steps .done .n{background:var(--v);border-color:var(--v);color:#fff}#bw-dc .dc-steps .done .r{color:var(--v)}#bw-dc .dc-steps .done button:hover .t{text-decoration:underline}#bw-dc .dc-steps .done button:focus-visible{outline:2px solid var(--or);outline-offset:4px;border-radius:4px}#bw-dc .dc-steps .on button:before{background:var(--gr)}#bw-dc .dc-steps .on .n{background:var(--or);border-color:var(--or);color:#fff}#bw-dc .dc-steps .on .r{color:var(--v);font-weight:700}#bw-dc section[data-step].dc-enter{animation:dcIn .28s cubic-bezier(.2,.7,.2,1)}@keyframes dcIn{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}#bw-dc .dc-note{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;border-radius:10px;padding:10px 12px;margin:10px 0 0;border:1px solid var(--bd2);background:var(--sf);color:var(--tx)}#bw-dc .dc-note svg{flex:none;width:16px;height:16px;margin-top:1px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#bw-dc .dc-note.wa{background:var(--wab);border-color:var(--wad);color:var(--wa)}#bw-dc .dc-note.ok{background:var(--okb);border-color:var(--okd);color:var(--ok)}#bw-dc .dc-note b{font-weight:700}@media (max-width:560px){#bw-dc .dc-steps{display:flex}#bw-dc .dc-steps li{flex:0 0 44px}#bw-dc .dc-steps li.on{flex:1 1 auto}#bw-dc .dc-steps li:not(.on) .t{display:none}}@media (prefers-reduced-motion:reduce){#bw-dc section[data-step].dc-enter{animation:none}#bw-dc .dc-steps button:before{transition:none}}#bw-dc .dc-meter{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:center;background:var(--pe2);border-radius:12px;padding:14px 16px;margin-bottom:24px}#bw-dc .dc-bar{position:relative;height:10px;border-radius:5px;background:#fff}#bw-dc .dc-bar i{position:absolute;top:-4px;width:2px;height:18px;background:var(--v)}#bw-dc .dc-bar i.s{top:-2px;width:1px;height:14px;background:var(--v3)}#bw-dc .dc-barf{height:10px;border-radius:5px;width:0;transition:width .25s,background .25s}#bw-dc .dc-ticks{position:relative;height:16px;font-size:11px;color:var(--v3)}#bw-dc .dc-ticks span{position:absolute;transform:translate(-50%)}#bw-dc .dc-pill{display:inline-block;font-size:12px;font-weight:700;padding:4px 10px;border-radius:8px}#bw-dc .dc-stat{display:inline-flex;align-items:center;gap:7px;font-size:16px;font-weight:700;line-height:1.3;transition:color .2s}#bw-dc .dc-stat:before{content:\"\";flex:none;width:9px;height:9px;border-radius:50%;background:currentColor;box-shadow:0 0 0 3px #fff}#bw-dc .dc-meter .dc-ltv,#bw-dc .dc-meter svg{transition:opacity .2s,filter .2s}#bw-dc .dc-meter.ko .dc-ltv,#bw-dc .dc-meter.ko svg{opacity:.35;filter:grayscale(1)}#bw-dc .dc-ko{font-size:13px;line-height:1.45;color:var(--da);background:var(--dab);border:1px solid var(--dad);border-radius:10px;padding:10px 12px;margin:-8px 0 20px}#bw-dc .dc-ko[hidden]{display:none}#bw-dc .dc-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:20px}#bw-dc .dc-grid.sm{grid-template-columns:repeat(auto-fit,minmax(120px,170px))}#bw-dc .dc-grid.g3{grid-template-columns:repeat(3,minmax(0,1fr))}#bw-dc .dc-opt{font-family:inherit;background:#fff;border:1px solid var(--bd);border-radius:12px;padding:12px 14px;font-size:14px;font-weight:500;color:var(--tx);cursor:pointer;display:flex;gap:10px;align-items:center;text-align:left;line-height:1.3;min-width:0;min-height:48px;hyphens:auto;overflow-wrap:anywhere;transition:border-color .15s,background .15s}#bw-dc .dc-opt:hover{border-color:var(--sel)}#bw-dc .dc-opt svg{width:20px;height:20px;flex-shrink:0;stroke:var(--v3);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}#bw-dc .dc-opt.col{flex-direction:column;justify-content:center;text-align:center;gap:6px;padding:14px 8px}#bw-dc .dc-opt.on{border:1.5px solid var(--sel);background:var(--pe2);color:var(--v);font-weight:700}#bw-dc .dc-opt.on svg{stroke:var(--or)}#bw-dc .dc-opt.ok.on{border-color:var(--ok);background:var(--okb);color:var(--ok)}#bw-dc .dc-opt.ok.on svg{stroke:var(--ok)}#bw-dc .dc-opt.wa.on{border-color:var(--wa);background:var(--wab);color:var(--wa)}#bw-dc .dc-opt.wa.on svg{stroke:var(--wa)}#bw-dc .dc-opt.da.on{border-color:var(--da);background:var(--dab);color:var(--da)}#bw-dc .dc-opt.da.on svg{stroke:var(--da)}#bw-dc .dc-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px}#bw-dc .dc-chips .dc-opt{min-height:44px;padding:10px 12px;font-size:13px}#bw-dc .dc-sl{margin-bottom:22px}#bw-dc .dc-slh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:2px}#bw-dc .dc-slh .dc-lbl{margin:0}#bw-dc .dc-val{font-family:Ppformula,Manrope,sans-serif;font-size:18px;font-weight:700;color:var(--v);white-space:nowrap}#bw-dc .dc-stp{display:flex;align-items:center;gap:8px}#bw-dc .dc-num{-webkit-appearance:none;appearance:none;box-sizing:border-box;display:block;margin:0;font-family:Manrope,sans-serif;font-variant-numeric:tabular-nums lining-nums;font-feature-settings:\"tnum\" 1,\"lnum\" 1;width:150px;height:40px;min-height:0;line-height:38px;border:1px solid var(--bd);border-radius:10px;padding:0 12px;font-size:17px;font-weight:700;letter-spacing:0;color:var(--v);text-align:right;background:#fff;box-shadow:none}#bw-dc .dc-num:focus{outline:none;border-color:var(--sel);box-shadow:0 0 0 3px #ff7b5533}#bw-dc .dc-num.bad{border-color:var(--da);color:var(--da)}#bw-dc .dc-stp button{width:34px;height:34px;border-radius:10px;border:1px solid var(--bd);background:#fff;color:var(--v);font-size:18px;line-height:1;cursor:pointer;padding:0}#bw-dc input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:36px;background:transparent;margin:0;padding:0}#bw-dc input[type=range]:focus{outline:none}#bw-dc input[type=range]::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(to right,var(--or) var(--p,50%),var(--bd2) var(--p,50%))}#bw-dc input[type=range]::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(to right,var(--or) var(--p,50%),var(--bd2) var(--p,50%))}#bw-dc input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;border-radius:50%;background:#fff;border:2px solid var(--or);margin-top:-9px;box-shadow:0 1px 3px #10182826}#bw-dc input[type=range]::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid var(--or)}#bw-dc .dc-scale{display:flex;justify-content:space-between;font-size:12px;color:var(--mu)}#bw-dc .dc-calc{background:var(--sf);border:1px solid var(--bd2);border-radius:12px;padding:12px 14px;margin:-6px 0 22px;font-size:14px}#bw-dc .dc-calc .r{display:flex;justify-content:space-between;gap:8px;padding:2px 0}#bw-dc .dc-calc .r b{color:var(--v)}#bw-dc .dc-nav{display:flex;justify-content:space-between;gap:10px;margin-top:8px}#bw-dc .dc-btn{font-family:Manrope,sans-serif;font-size:16px;font-weight:700;border-radius:12px;padding:14px 28px;cursor:pointer;border:0;background:var(--gr);color:#fff;min-height:52px;display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;text-align:center}#bw-dc .dc-btn:disabled{opacity:.6;cursor:wait}#bw-dc .dc-btn.dc-off,#bw-dc .dc-btn.dc-off:disabled{background:#d0d5dd;color:#fff;opacity:1;cursor:not-allowed}#bw-dc .dc-hintline{min-height:1.5em}#bw-dc .dc-navmsg{flex:1;align-self:center;margin:0;padding:0 12px;font-size:13px;line-height:1.4;font-weight:600;color:var(--da);text-align:center}#bw-dc .dc-lim{color:var(--da);font-weight:600}#bw-dc .dc-btn.dc-line{background:#fff;color:var(--or);border:1px solid var(--or)}#bw-dc .dc-btn.ghost{background:transparent;color:var(--v);border:1px solid var(--bd);font-weight:600}#bw-dc .dc-btn.full{width:100%}#bw-dc .dc-in{font-family:Manrope,sans-serif;width:100%;height:50px;border:1px solid var(--bd);border-radius:12px;padding:12px 16px;font-size:16px;color:#101828;background:#fff}#bw-dc textarea.dc-in{height:96px;resize:vertical}#bw-dc .dc-in:focus{outline:none;border-color:var(--sel);box-shadow:0 0 0 3px #ff7b5533}#bw-dc .dc-in.bad{border-color:var(--da)}#bw-dc .dc-f2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:16px}#bw-dc .dc-err{font-size:13px;color:var(--da);margin:6px 0 0;min-height:0}#bw-dc .dc-cbx{width:auto;height:auto;max-width:none;flex:none;display:flex;gap:10px;font-weight:400;line-height:1.45;font-size:13px;color:var(--mu);align-items:flex-start;margin:6px 0}#bw-dc .dc-cbx input{width:18px;height:18px;margin-top:1px;flex-shrink:0;accent-color:var(--or)}#bw-dc .dc-out{display:flex;gap:12px;align-items:flex-start;border-radius:12px;padding:16px;margin-bottom:24px;border:1px solid}#bw-dc .dc-out svg{width:24px;height:24px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;margin-top:1px}#bw-dc .dc-out p{margin:0}#bw-dc .dc-out .t{font-family:Ppformula,Manrope,sans-serif;font-weight:700;font-size:18px;margin-bottom:2px}#bw-dc .dc-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:20px}#bw-dc .dc-tile{background:var(--sf);border:1px solid var(--bd2);border-radius:12px;padding:12px 14px}#bw-dc .dc-tile p{margin:0}#bw-dc .dc-tile .k{font-size:13px;color:var(--mu)}#bw-dc .dc-tile .v{font-family:Ppformula,Manrope,sans-serif;font-size:19px;font-weight:700;color:var(--v);margin-top:2px}#bw-dc .dc-tile .v.dc-mask{color:var(--v3);letter-spacing:1px}#bw-dc .dc-box{border:1px solid var(--bd);border-radius:12px;padding:16px;margin-bottom:20px}#bw-dc .dc-box.peach{background:var(--pe2);border-color:var(--pe)}#bw-dc .dc-box.green{background:var(--okb);border-color:var(--okd);color:var(--ok)}#bw-dc .dc-box h3{font-family:Ppformula,Manrope,sans-serif;font-size:17px;font-weight:700;color:var(--v);margin:0 0 10px}#bw-dc .dc-box.green h3{color:var(--ok)}#bw-dc .dc-case{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#bw-dc .dc-case .v{font-family:Ppformula,Manrope,sans-serif;font-size:19px;font-weight:700;color:var(--v)}#bw-dc .dc-case .k{font-size:13px;color:var(--mu)}#bw-dc .dc-list{margin:0;padding:0;list-style:none;font-size:14px}#bw-dc .dc-list li{padding:3px 0 3px 22px;position:relative}#bw-dc .dc-list li:before{content:\"\";position:absolute;left:2px;top:9px;width:10px;height:10px;border-radius:50%;border:2px solid currentColor;opacity:.7}#bw-dc .dc-list li.y:before{background:currentColor}#bw-dc .dc-small{font-size:12px;color:var(--mu);margin:12px 0 0}#bw-dc .dc-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}#bw-dc .dc-btn svg,#bw-dc .dc-copy svg{width:20px;height:20px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#bw-dc .dc-mailalt{margin-top:14px}#bw-dc .dc-addr{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;border:1px solid var(--bd);border-radius:10px;padding:6px 6px 6px 14px;font-size:15px;font-weight:600;color:var(--v);min-height:48px}#bw-dc .dc-addr>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;user-select:all}#bw-dc .dc-copy{font-family:Manrope,sans-serif;font-size:14px;font-weight:600;color:var(--v);background:var(--sf);border:1px solid var(--bd);border-radius:8px;padding:8px 12px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;flex:none}#bw-dc .dc-copy svg{width:16px;height:16px}#bw-dc .dc-copy.ok{color:var(--ok);border-color:var(--okd);background:var(--okb)}#bw-dc .dc-webmail{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}#bw-dc .dc-webmail .dc-btn{background:#fff;font-size:15px;min-height:48px}#bw-dc .dc-webmail .dc-btn svg{width:16px;height:16px}#bw-dc [hidden]{display:none!important}#bw-dc .pac-target-input{width:100%}@container (max-width:560px){#bw-dc .dc-card{padding:18px;border-radius:14px}#bw-dc h2.dc-h{font-size:22px}#bw-dc .dc-meter{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}#bw-dc .dc-meter .dc-ltv{grid-column:1/-1}#bw-dc .dc-grid,#bw-dc .dc-grid.sm,#bw-dc .dc-grid.g3{grid-template-columns:repeat(2,minmax(0,1fr))}#bw-dc .dc-grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}#bw-dc .dc-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}#bw-dc .dc-tile .v{font-size:16px}#bw-dc .dc-case{grid-template-columns:1fr 1fr}#bw-dc .dc-case>div:first-child{grid-column:1/-1}#bw-dc .dc-f2{grid-template-columns:1fr}#bw-dc .dc-hintline{min-height:3em}#bw-dc .dc-webmail{grid-template-columns:1fr}#bw-dc .dc-copy span{display:none}#bw-dc .dc-copy{padding:9px 11px}#bw-dc .dc-addr{font-size:15px}#bw-dc .dc-nav{flex-wrap:wrap}#bw-dc .dc-navmsg{order:3;flex-basis:100%;padding:0;text-align:left}#bw-dc .dc-nav .back span{display:none}#bw-dc .dc-nav .dc-btn:not(.back){flex:1}#bw-dc .dc-btn{padding:14px 18px}}";
  var UI_HTML = "<div class=\"dc-card\"><div class=\"dc-top\"><span class=\"dc-eyebrow\">Financieringscheck voor ondernemers</span><span class=\"dc-topr\"><button type=\"button\" class=\"dc-prev\" data-dc=\"prevBtn\" hidden>&larr; Vorige stap</button><span data-dc=\"stepLbl\">Stap 1 van 3</span></span></div><ol class=\"dc-steps\" data-dc=\"stepper\" aria-label=\"Voortgang\"><li data-sn=\"1\"><button type=\"button\" tabindex=\"-1\"><span class=\"r\"><span class=\"n\">1</span><span class=\"t\">Pand en bedrag</span></span></button></li><li data-sn=\"2\"><button type=\"button\" tabindex=\"-1\"><span class=\"r\"><span class=\"n\">2</span><span class=\"t\">Aanvrager en stukken</span></span></button></li><li data-sn=\"3\"><button type=\"button\" tabindex=\"-1\"><span class=\"r\"><span class=\"n\">3</span><span class=\"t\">Bijzonderheden</span></span></button></li><li data-sn=\"4\"><button type=\"button\" tabindex=\"-1\"><span class=\"r\"><span class=\"n\">4</span><span class=\"t\">Uitkomst</span></span></button></li></ol><h2 class=\"dc-h\" data-dc=\"stepTitle\">Kun je financieren op je pand?</h2><p class=\"dc-intro\" data-dc=\"stepIntro\">Begin met je pand en het bedrag dat je wilt lenen.</p><p class=\"dc-note ok\" data-dc=\"prefill\" hidden style=\"margin:-8px 0 18px\"></p><div class=\"dc-meter\" data-dc=\"meter\"><div class=\"dc-ltv\"><span class=\"dc-lbl\" style=\"margin-bottom:6px\">LTV <span data-dc=\"ltvTxt\"></span></span><div class=\"dc-bar\"><div class=\"dc-barf\" data-dc=\"ltvBar\"></div><i class=\"s\" data-dc=\"tickFree\" style=\"left:50%\"></i><i data-dc=\"tickMax\" style=\"left:75%\"></i></div><div class=\"dc-ticks\"><span data-dc=\"tickFreeL\" style=\"left:50%\">50%</span><span data-dc=\"tickMaxL\" style=\"left:75%\">max 75%</span></div></div><div style=\"display:flex;align-items:center;gap:10px\"><svg width=\"42\" height=\"42\" viewBox=\"0 0 44 44\" aria-hidden=\"true\"><circle cx=\"22\" cy=\"22\" r=\"18\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\"/><circle data-dc=\"ring\" cx=\"22\" cy=\"22\" r=\"18\" fill=\"none\" stroke=\"#067647\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-dasharray=\"113.1\" stroke-dashoffset=\"113.1\" transform=\"rotate(-90 22 22)\" style=\"transition:stroke-dashoffset .3s\"/></svg><div><span class=\"dc-hint\" style=\"margin:0\">Stukken</span><div class=\"dc-val\" style=\"font-size:16px\" data-dc=\"docPct\">0%</div></div></div><div><span class=\"dc-hint\" style=\"margin:0 0 2px;display:block\">Status</span><span class=\"dc-stat\" data-dc=\"stat\"></span><span class=\"dc-hint\" style=\"margin:2px 0 0;display:block;min-height:1.5em\" data-dc=\"statWhy\"></span></div></div><section data-step=\"1\"><span class=\"dc-lbl\">Doel van de financiering</span><div class=\"dc-grid\" data-g=\"doel\"><button type=\"button\" class=\"dc-opt\" data-v=\"aankoop\" data-i=\"key\">Aankoop</button><button type=\"button\" class=\"dc-opt\" data-v=\"herfin\" data-i=\"refresh\">Herfinanciering</button><button type=\"button\" class=\"dc-opt\" data-v=\"verbouw\" data-i=\"hammer\">Verbouwing</button><button type=\"button\" class=\"dc-opt\" data-v=\"project\" data-i=\"crane\">Nieuwbouw of transformatie</button><button type=\"button\" class=\"dc-opt\" data-v=\"bedrijf\" data-i=\"case\">Bedrijfs&shy;financiering</button></div><span class=\"dc-lbl\">Type vastgoed</span><div class=\"dc-grid\" data-g=\"type\"><button type=\"button\" class=\"dc-opt\" data-v=\"bedrijfsruimte\" data-i=\"warehouse\">Bedrijfsruimte</button><button type=\"button\" class=\"dc-opt\" data-v=\"combi\" data-i=\"store\">Bedrijf + woning</button><button type=\"button\" class=\"dc-opt\" data-v=\"woning\" data-i=\"home\">Woning</button><button type=\"button\" class=\"dc-opt\" data-v=\"winkel\" data-i=\"bag\">Winkel of horeca</button><button type=\"button\" class=\"dc-opt\" data-v=\"recreatie\" data-i=\"tent\">Recreatie</button><button type=\"button\" class=\"dc-opt\" data-v=\"grond\" data-i=\"leaf\">Agrarisch of grond</button></div><div class=\"dc-sl\"><div class=\"dc-slh\"><span class=\"dc-lbl\">Waarde van je pand</span><div class=\"dc-stp\"><button type=\"button\" data-s=\"waarde\" data-d=\"-1\" aria-label=\"Lager\">&minus;</button><input class=\"dc-num\" data-dc=\"wIn\" type=\"text\" inputmode=\"numeric\" autocomplete=\"off\" aria-label=\"Waarde van je pand in euro\"><button type=\"button\" data-s=\"waarde\" data-d=\"1\" aria-label=\"Hoger\">+</button></div></div><input type=\"range\" data-dc=\"waarde\" min=\"150000\" max=\"10000000\" step=\"25000\" value=\"1300000\" aria-label=\"Waarde van je pand\"><p class=\"dc-hint\">Schuif of typ het bedrag. Nog geen taxatie? Gebruik de koopsom of een eigen inschatting.</p></div><div class=\"dc-sl\"><div class=\"dc-slh\"><span class=\"dc-lbl\">Gewenst leenbedrag</span><div class=\"dc-stp\"><button type=\"button\" data-s=\"bedrag\" data-d=\"-1\" aria-label=\"Lager\">&minus;</button><input class=\"dc-num\" data-dc=\"bIn\" type=\"text\" inputmode=\"numeric\" autocomplete=\"off\" aria-label=\"Gewenst leenbedrag in euro\"><button type=\"button\" data-s=\"bedrag\" data-d=\"1\" aria-label=\"Hoger\">+</button></div></div><input type=\"range\" data-dc=\"bedrag\" min=\"100000\" max=\"5000000\" step=\"25000\" value=\"850000\" aria-label=\"Gewenst leenbedrag\"><div class=\"dc-scale\"><span data-dc=\"minL\">&euro; 100.000</span><span data-dc=\"maxL\">max. &euro; 5.000.000</span></div><p class=\"dc-hint dc-hintline\" aria-live=\"polite\"><span data-dc=\"bHint\"></span><span class=\"dc-lim\" data-dc=\"limitErr\" hidden></span></p></div><div class=\"dc-nav\" style=\"justify-content:flex-end\"><button type=\"button\" class=\"dc-btn\" data-dc=\"toStep2\">Volgende &rarr;</button></div></section><section data-step=\"2\" hidden><div class=\"dc-sl\"><div class=\"dc-slh\"><span class=\"dc-lbl\">Gewenste looptijd</span><span class=\"dc-val\" data-dc=\"lOut\"></span></div><input type=\"range\" data-dc=\"looptijd\" min=\"0\" max=\"6\" step=\"1\" value=\"6\" aria-label=\"Gewenste looptijd\"><p class=\"dc-note\" data-dc=\"lHint\" aria-live=\"polite\"></p></div><div class=\"dc-calc\"><div class=\"r\"><span>Aflossingsvrij</span><b data-dc=\"cVrij\"></b></div><div class=\"r\"><span>Verplichte aflossing</span><b data-dc=\"cAfl\"></b></div><p class=\"dc-hint\" data-dc=\"cRule\"></p></div><span class=\"dc-lbl\">Hoe gebruik je het pand?</span><div class=\"dc-grid sm three\" data-g=\"gebruik\"><button type=\"button\" class=\"dc-opt col\" data-v=\"verhuur\" data-i=\"users\">Verhuurd</button><button type=\"button\" class=\"dc-opt col\" data-v=\"eigen\" data-i=\"user\">Eigen gebruik</button><button type=\"button\" class=\"dc-opt col\" data-v=\"combi\" data-i=\"split\">Combinatie</button></div><span class=\"dc-lbl\">Je leent als</span><div class=\"dc-grid sm\" data-g=\"aanvrager\"><button type=\"button\" class=\"dc-opt col\" data-v=\"onderneming\" data-i=\"building\">Onderneming</button><button type=\"button\" class=\"dc-opt col\" data-v=\"prive\" data-i=\"user\">Priv&eacute; (box 3)</button></div><div data-dc=\"box3w\" hidden><span class=\"dc-lbl\">Minimaal drie verhuurde panden en drie huurcontracten, en huur minimaal 25% van het totale inkomen?</span><div class=\"dc-grid sm\" data-g=\"box3\"><button type=\"button\" class=\"dc-opt\" data-v=\"ja\" style=\"justify-content:center\">Ja</button><button type=\"button\" class=\"dc-opt\" data-v=\"nee\" style=\"justify-content:center\">Nee</button></div></div><span class=\"dc-lbl\" style=\"margin-bottom:2px\">Welke stukken heb je al? Tik aan.</span><p class=\"dc-hint\" style=\"margin:0 0 10px\">Je uploadt hier niets. Na het indienen van je aanvraag stuur je ze naar <span data-dc=\"cName1\">Rients</span>.</p><div class=\"dc-chips\" data-dc=\"docs\"></div><div class=\"dc-nav\"><button type=\"button\" class=\"dc-btn ghost back\" data-go=\"1\" aria-label=\"Terug\">&larr;<span> Terug</span></button><p class=\"dc-navmsg\" data-dc=\"koMsg2\" aria-live=\"polite\" hidden></p><button type=\"button\" class=\"dc-btn\" data-go=\"3\" data-dc=\"toStep3\">Volgende &rarr;</button></div></section><section data-step=\"3\" hidden><span class=\"dc-lbl\">Is jouw bedrijf of je huurder actief in seks, wapens of drugs, of exploiteer je zelf een casino?</span><div class=\"dc-grid sm\" data-g=\"excl\"><button type=\"button\" class=\"dc-opt\" data-v=\"nee\" data-i=\"check\">Nee</button><button type=\"button\" class=\"dc-opt da\" data-v=\"ja\" data-i=\"ban\">Ja</button></div><span class=\"dc-lbl\">Eigendomssituatie</span><div class=\"dc-grid sm three\" data-g=\"eig\"><button type=\"button\" class=\"dc-opt col\" data-v=\"vol\" data-i=\"home\">Volle eigendom</button><button type=\"button\" class=\"dc-opt col\" data-v=\"erfpacht\" data-i=\"cal\">Erfpacht</button><button type=\"button\" class=\"dc-opt col da\" data-v=\"opstal\" data-i=\"ban\">Recht van opstal</button></div><label class=\"dc-lbl\" for=\"dc-bz\">Bijzonderheden (optioneel)</label><textarea class=\"dc-in\" id=\"dc-bz\" data-dc=\"bijzTxt\" placeholder=\"Bijvoorbeeld: &quot;Ik ben eerder failliet gegaan&quot; of &quot;Ik ben een starter&quot;\" style=\"margin-bottom:20px\"></textarea><span class=\"dc-lbl\">Wanneer moet het rond zijn?<span class=\"dc-req\" aria-hidden=\"true\">*</span></span><div class=\"dc-grid\" data-g=\"urg\"><button type=\"button\" class=\"dc-opt\" data-v=\"2_weken\" style=\"justify-content:center;text-align:center\">Binnen 2 weken</button><button type=\"button\" class=\"dc-opt\" data-v=\"1_maand\" style=\"justify-content:center;text-align:center\">Binnen 1 maand</button><button type=\"button\" class=\"dc-opt\" data-v=\"3_maanden\" style=\"justify-content:center;text-align:center\">Binnen 3 maanden</button><button type=\"button\" class=\"dc-opt\" data-v=\"orienterend\" style=\"justify-content:center;text-align:center\">Ori&euml;nterend</button></div><p class=\"dc-err\" data-dc=\"urgErr\" style=\"margin:-12px 0 16px\"></p><div class=\"dc-nav\"><button type=\"button\" class=\"dc-btn ghost back\" data-go=\"2\" aria-label=\"Terug\">&larr;<span> Terug</span></button><p class=\"dc-navmsg\" data-dc=\"koMsg3\" aria-live=\"polite\" hidden></p><button type=\"button\" class=\"dc-btn\" data-dc=\"toResult\">Bekijk uitkomst &rarr;</button></div></section><section data-step=\"4\" hidden><div class=\"dc-out\" data-dc=\"oBox\"><span data-dc=\"oIcon\"></span><div><p class=\"t\" data-dc=\"oTitle\"></p><p data-dc=\"oText\"></p></div></div><div data-dc=\"koBox\" hidden><button type=\"button\" class=\"dc-btn ghost\" data-go=\"3\">&larr; Terug naar de check</button></div><div data-dc=\"detail\" hidden><div class=\"dc-box\"><div style=\"display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px\"><h3 style=\"margin:0\">Jouw financiering</h3><button type=\"button\" class=\"dc-btn ghost\" style=\"min-height:36px;padding:6px 12px;font-size:13px\" data-go=\"1\">Aanpassen</button></div><div class=\"dc-case\"><div><p class=\"k\" style=\"margin:0\">Leensom</p><p class=\"v\" style=\"margin:0\" data-dc=\"cLeen\"></p></div><div><p class=\"k\" style=\"margin:0\">Waarde pand</p><p class=\"v\" style=\"margin:0\" data-dc=\"cWaarde\"></p></div><div><p class=\"k\" style=\"margin:0\">Looptijd</p><p class=\"v\" style=\"margin:0\" data-dc=\"cLoop\"></p></div></div><p class=\"dc-hint\" style=\"margin-top:10px\" data-dc=\"cMeta\"></p></div><div class=\"dc-tiles\"><div class=\"dc-tile\"><p class=\"k\">Indicatieve rente</p><p class=\"v\" data-dc=\"dRente\"></p></div><div class=\"dc-tile\"><p class=\"k\">Maandlast jaar 1</p><p class=\"v\" data-dc=\"dMnd\"></p></div><div class=\"dc-tile\"><p class=\"k\">Aflossing per jaar</p><p class=\"v\" data-dc=\"dAfl\"></p></div><div class=\"dc-tile\"><p class=\"k\">Financieringsfee</p><p class=\"v\" data-dc=\"dFee\"></p></div></div><div class=\"dc-box peach\" data-dc=\"caseWrap\"><h3>Aanvraag indienen</h3><p class=\"dc-hint\" style=\"margin:-4px 0 14px\">Na het indienen stuur je je stukken naar <span data-dc=\"cName2\">Rients</span>. Dan maakt hij een indicatief voorstel (term sheet) voor je.</p><div data-dc-slot=\"case\"><form data-dc-form=\"case\" novalidate><div class=\"dc-f2\"><div><label class=\"dc-lbl\" for=\"dc-fn\">Voornaam<span class=\"dc-req\" aria-hidden=\"true\">*</span></label><input class=\"dc-in\" id=\"dc-fn\" name=\"firstname\" type=\"text\" placeholder=\"Sanne\" autocomplete=\"given-name\" required></div><div><label class=\"dc-lbl\" for=\"dc-ln\">Achternaam<span class=\"dc-req\" aria-hidden=\"true\">*</span></label><input class=\"dc-in\" id=\"dc-ln\" name=\"lastname\" type=\"text\" placeholder=\"de Vries\" autocomplete=\"family-name\" required></div></div><div class=\"dc-f2\"><div><label class=\"dc-lbl\" for=\"dc-em\">E-mailadres<span class=\"dc-req\" aria-hidden=\"true\">*</span></label><input class=\"dc-in\" id=\"dc-em\" name=\"email\" type=\"email\" placeholder=\"sanne@bedrijf.nl\" autocomplete=\"email\" inputmode=\"email\" required></div><div><label class=\"dc-lbl\" for=\"dc-ph\">Telefoonnummer<span class=\"dc-req\" aria-hidden=\"true\">*</span></label><input class=\"dc-in\" id=\"dc-ph\" name=\"phone\" type=\"tel\" placeholder=\"06 12345678\" autocomplete=\"tel\" inputmode=\"tel\" required></div></div><div style=\"margin-bottom:16px\"><label class=\"dc-lbl\" for=\"dc-co\">Bedrijfsnaam (optioneel)</label><input class=\"dc-in\" id=\"dc-co\" name=\"company\" type=\"text\" placeholder=\"De Vries Vastgoed BV\" autocomplete=\"organization\"></div><label class=\"dc-lbl\" for=\"dc-adr\">Adres van je pand<span class=\"dc-req\" aria-hidden=\"true\">*</span></label><input class=\"dc-in\" id=\"dc-adr\" name=\"address\" type=\"text\" placeholder=\"Straatnaam en huisnummer\" autocomplete=\"off\" required><div class=\"dc-f2\" style=\"margin-top:14px\"><div><label class=\"dc-lbl\" for=\"dc-pc\">Postcode<span class=\"dc-req\" aria-hidden=\"true\">*</span></label><input class=\"dc-in\" id=\"dc-pc\" name=\"postcode_vastgoed\" type=\"text\" placeholder=\"1234 AB\" required></div><div><label class=\"dc-lbl\" for=\"dc-pl\">Plaats</label><input class=\"dc-in\" id=\"dc-pl\" name=\"plaatsnaam_vastgoed\" type=\"text\" placeholder=\"Utrecht\"></div></div><label class=\"dc-lbl\" for=\"dc-nt\">Toelichting (optioneel)</label><textarea class=\"dc-in\" id=\"dc-nt\" name=\"dc_notes\" placeholder=\"Bijvoorbeeld: de koopakte moet voor 1 maart passeren.\"></textarea><input type=\"hidden\" name=\"straatnaam_vastgoed\"><input type=\"hidden\" name=\"huisnummer_vastgoed\"><input type=\"hidden\" name=\"huisnummer_toevoeging_los\"><input class=\"dc-hp\" type=\"text\" name=\"dc_website\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><label class=\"dc-cbx\"><input type=\"checkbox\" name=\"marketing_consent\" value=\"true\"> Ik ontvang graag kennis en updates van Briqwise voor ondernemers.</label><p class=\"dc-err\" data-dc-err></p><button type=\"submit\" class=\"dc-btn full\" style=\"margin-top:10px\">Aanvraag indienen &rarr;</button><p class=\"dc-small\" style=\"text-align:center\">We gebruiken je gegevens volgens onze <a href=\"/privacyverklaring\" style=\"color:inherit\">privacyverklaring</a>.</p></form></div></div><a class=\"dc-btn dc-line full\" data-dc=\"meetLink\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span>Liever eerst bellen? Plan een call met <span data-dc=\"cName3\">Rients</span></span></a><div class=\"dc-box green\" data-dc=\"caseDone\" hidden style=\"margin-top:20px\"><h3>Aanvraag ontvangen</h3><p style=\"margin:0 0 10px;font-size:14px\">Stuur nu je stukken naar <b data-dc=\"cName4\">Rients</b>. Dan maakt hij een indicatief voorstel (term sheet) voor je. Je kunt ze ook meesturen als antwoord op de bevestigingsmail.</p><ul class=\"dc-list\" data-dc=\"dSend\"></ul><p class=\"dc-hint\" data-dc=\"dNote\"></p><a class=\"dc-btn full\" data-dc=\"mailDocs\" data-i=\"mail\" href=\"#\" style=\"margin-top:10px\"><span>Mail je stukken naar <span data-dc=\"cName5\">Rients</span></span></a><div class=\"dc-mailalt\"><p class=\"dc-hint\" style=\"margin:0 0 6px\">Werkt de knop niet? Mail dan zelf naar:</p><div class=\"dc-addr\"><span data-dc=\"cMail\">rients@briqwise.com</span><button type=\"button\" class=\"dc-copy\" data-dc=\"copyMail\" data-i=\"copy\" aria-label=\"Kopieer e-mailadres\" title=\"Kopieer e-mailadres\"><span>Kopieer</span></button></div><div class=\"dc-webmail\"><a class=\"dc-btn ghost\" data-dc=\"gmailDocs\" data-i=\"ext\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span>Open in Gmail</span></a><a class=\"dc-btn ghost\" data-dc=\"outlookDocs\" data-i=\"ext\" href=\"#\" target=\"_blank\" rel=\"noopener\"><span>Open in Outlook</span></a></div></div></div><p class=\"dc-small\">Indicatief, geen aanbod. Zekerheden: eerste hypotheek, verpanding huurpenningen en opstalpolis. Een financiering is pas zeker zodra een investeerder het acceptatieformulier heeft ondertekend.</p></div></section></div>";

  function merge(a, b) {
    var o = {}, k;
    for (k in a) o[k] = a[k];
    for (k in (b || {})) o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') ? merge(a[k], b[k]) : b[k];
    return o;
  }
  function rulesUrl() {
    var attr = SCRIPT && SCRIPT.getAttribute('data-rules');
    if (attr) return attr;
    return SCRIPT && SCRIPT.src ? SCRIPT.src.replace(/[^\/]*$/, '') + '../rules.json' : '';
  }
  function boot() {
    var host = document.getElementById('bw-dc');
    if (!host || host.getAttribute('data-dc-ready')) return;
    host.setAttribute('data-dc-ready', '1');
    if (!host.hasAttribute('data-dc-root')) {
      if (!document.getElementById('bw-dc-css')) { var st = document.createElement('style'); st.id = 'bw-dc-css'; st.textContent = UI_CSS; document.head.appendChild(st); }
      host.innerHTML = UI_HTML; host.setAttribute('data-dc-root', '');
    }
    var url = rulesUrl(), done = false;
    function start(remote) { if (done) return; done = true; main(merge(DEFAULTS, remote || {}), !!remote); }
    if (!url || !window.fetch) return start(null);
    var timer = setTimeout(function () { start(null); }, 2500); // never let the tool wait on the CDN
    fetch(url).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { clearTimeout(timer); start(j); })
      .catch(function () { clearTimeout(timer); start(null); });
  }

  function main(RU, remoteRules) {
  var CONFIG = {
    portalId: RU.hubspot.portalId,
    forms: RU.hubspot.forms,
    loanDurationUnit: RU.hubspot.loanDurationUnit || 'months',
    endpoint: 'https://api.hsforms.com/submissions/v3/integration/submit/',
    dryRun: /[?&]dc-dry=1/.test(location.search) || !!(SCRIPT && SCRIPT.hasAttribute('data-dry-run')),
    blockFreeMail: RU.email.blockFreeMail,
    mxCheck: RU.email.mxCheck,
    extraBlocked: RU.email.extraBlockedDomains || [],
    meetingUrl: RU.ui.meetingUrl,
    meetingModalMinWidth: RU.ui.meetingModalMinWidth || 768,
    phone: RU.ui.phone,
    contactName: RU.ui.contactName || 'Rients Teernstra',
    contactEmail: RU.ui.contactEmail || 'rients@briqwise.com',
    googleMapsKey: 'AIzaSyAvGTcXSgj4Zp2y-5ldz0UPNzWZ6qYb2cA', // same key as /lenen/stap-1
    objects: { contact: '0-1', company: '0-2', loan: '2-138893726', collateral: '2-139157927' },
    rules: {
      min: RU.loan.min, max: RU.loan.max, ltvMax: RU.loan.ltvMax, ltvRateUp: RU.loan.ltvHigherRate, sweet: RU.loan.sweetspotMax, good: RU.loan.goodMax,
      ltvFree: RU.repayment.interestOnlyLtv, ltvFreeShort: RU.repayment.shortTermInterestOnlyLtv, shortTerm: RU.repayment.shortTermMonths, linearYears: RU.repayment.linearYears,
      terms: RU.loan.termOptionsMonths || [3, 6, 12, 24, 36, 48, 60],
      fee: RU.costs.financingFee, feeMinBase: RU.costs.financingFeeMinBase, mgmt: RU.costs.managementFee,
      borgLowLtv: RU.guarantee.lowLtv, borgLowPct: RU.guarantee.lowLtvPct,
      rateMin: RU.rate.min, rateMax: RU.rate.max, surcharges: (RU.rate.termSurcharges || []).slice().sort(function (a, b) { return b.fromMonths - a.fromMonths; })
    },
  };

  var root = document.querySelector('[data-dc-root]');
  if (!root) return;
  var R = CONFIG.rules;

  /* ================= helpers ================= */
  function $(k) { return root.querySelector('[data-dc="' + k + '"]'); }
  function $$(s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
  function eur(n) { return '€ ' + Math.round(n).toLocaleString('nl-NL'); }
  function pc(n) { return n.toFixed(2).replace('.', ',') + '%'; }
  function pctL(f) { return (Math.round(f * 1000) / 10).toString().replace('.', ',') + '%'; }
  function lt(m) { return m < 12 ? m + ' maanden' : (m % 12 ? (m / 12).toFixed(1).replace('.', ',') : m / 12) + ' jaar'; }
  function track(action, extra) {
    try { window.dataLayer = window.dataLayer || []; var e = { event: 'financieringscheck', dc_action: action }; for (var k in (extra || {})) e[k] = extra[k]; window.dataLayer.push(e); } catch (x) {}
  }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (x) { return null; } }

  var ICON = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M10.8 12.2 20 3m-3 3 2 2m-5 1 2 2"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.8-4M4 4v4h4M4 13a8 8 0 0 0 14.8 4M20 20v-4h-4"/>',
    hammer: '<path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9m3 3 2-2m-5-1 5-5 4 4-5 5z"/>',
    crane: '<path d="M6 21V3l12 4H6m4 14V7m-6 14h10m4-14v5m-1 0h2v3h-2z"/>',
    'case': '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    warehouse: '<path d="M3 21V8l9-5 9 5v13M7 21v-8h10v8M7 17h10"/>',
    store: '<path d="M3 21h18M4 21V10m16 11V10M3 7l2-4h14l2 4H3zm0 0a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 21v-6h6v6"/>',
    home: '<path d="M4 11 12 4l8 7v9a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
    bag: '<path d="M5 8h14l-1 13H6zm4 0V6a3 3 0 0 1 6 0v2"/>',
    tent: '<path d="M3 20 12 4l9 16H3zm9-16v16m-3 0 3-6 3 6"/>',
    leaf: '<path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16zm0 0 8-8"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0m1-12a3 3 0 1 1 0 6m5 6a6 6 0 0 0-4-5.6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    split: '<path d="M12 21v-8L5 6m7 7 7-7M5 10V6h4m10 4V6h-4"/>',
    building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16m0-10h2a2 2 0 0 1 2 2v8M3 21h18M8 7h4m-4 4h4m-4 4h4"/>',
    badge: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
    pie: '<path d="M12 3v9h9a9 9 0 1 1-9-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 5h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
    pin: '<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    bank: '<path d="M3 21h18M4 10h16L12 4zM6 10v8m4-8v8m4-8v8m4-8v8"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    ok: '<path d="m5 12 5 5 9-10"/>',
    alert: '<path d="M12 4 2 20h20zm0 6v4m0 3h.01"/>',
    msg: '<path d="M4 5h16v11H8l-4 4z"/>',
    file: '<path d="M14 3H6v18h12V7zm0 0v4h4M9 13h6m-6 4h4"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[k] || '') + '</svg>'; }
  $$('[data-i]').forEach(function (b) { b.insertAdjacentHTML('afterbegin', svg(b.getAttribute('data-i'))); });

  /* ================= state ================= */
  var S = { doel: 'aankoop', type: 'bedrijfsruimte', gebruik: 'verhuur', aanvrager: 'onderneming', box3: '', excl: 'nee', eig: 'vol', urg: '' };
  /* the exact amounts: typed values are kept as-is, the sliders show them clamped to their range */
  var VAL = { waarde: 0, bedrag: 0 };
  var done = { kvk: true, ib: true };
  var startedAt = Date.now(), booted = false;
  var lastResult = null;
  var URG = { '2_weken': 'Binnen 2 weken', '1_maand': 'Binnen 1 maand', '3_maanden': 'Binnen 3 maanden', orienterend: 'Oriënterend' };
  var LBL = {
    doel: { aankoop: 'Aankoop', herfin: 'Herfinanciering', verbouw: 'Verbouwing', project: 'Nieuwbouw of transformatie', bedrijf: 'Bedrijfsfinanciering' },
    type: { bedrijfsruimte: 'Bedrijfsruimte', combi: 'Bedrijf + woning', woning: 'Woning', winkel: 'Winkel of horeca', recreatie: 'Recreatie', grond: 'Agrarisch of grond' },
    gebruik: { verhuur: 'Verhuurd', eigen: 'Eigen gebruik', combi: 'Combinatie' },
    aanvrager: { onderneming: 'Onderneming', prive: 'Privé (box 3)' }
  };
  /* HubSpot option values of existing properties */
  var HS_DOEL = { aankoop: 'Ik wil vastgoed aankopen', herfin: 'Ik wil mijn vastgoed herfinancieren', verbouw: 'Ik wil mijn vastgoed verbouwen', project: 'Ik wil een vastgoed ontwikkelproject financieren', bedrijf: 'Ik wil een bedrijfsfinanciering afsluiten met vastgoed als onderpand' };
  var FIN_TYPE = { aankoop: 'purchase', herfin: 'refinance', verbouw: 'project', project: 'project', bedrijf: 'refinance' };
  var USAGE = { woning: 'residential', combi: 'mixed', bedrijfsruimte: 'commercial', winkel: 'commercial', recreatie: 'commercial', grond: 'commercial' };
  var HS_TYPE = { bedrijfsruimte: 'Bedrijfsruimte', combi: 'Bedrijfsruimte + woning/appartement', woning: 'Woning / appartement', winkel: 'Winkel', recreatie: 'Recreatie', grond: 'Agrarisch / grond' };

  /* ================= prefill from the URL (e-mail links, e.g. the reactivation flow) =================
     ?waarde=800000&bedrag=500000&looptijd=120&doel=herfin&type=winkel
     looptijd in months (snaps to the nearest term option); doel/type use the keys of LBL. */
  var PRE = (function () {
    var o = {};
    try {
      var q = new URLSearchParams(location.search), n = function (k) { var v = parseInt(String(q.get(k) || '').replace(/[^0-9]/g, ''), 10); return v > 0 ? v : 0; };
      if (n('waarde')) o.waarde = n('waarde');
      if (n('bedrag')) o.bedrag = n('bedrag');
      if (n('looptijd')) o.looptijd = n('looptijd');
      if (LBL.doel[q.get('doel')]) o.doel = S.doel = q.get('doel');
      if (LBL.type[q.get('type')]) o.type = S.type = q.get('type');
    } catch (x) {}
    return o;
  })();

  /* ================= option groups ================= */
  $$('[data-g]').forEach(function (g) {
    var k = g.getAttribute('data-g');
    var btns = Array.prototype.slice.call(g.querySelectorAll('.dc-opt'));
    function draw() { btns.forEach(function (b) { b.classList.toggle('on', S[k] === b.getAttribute('data-v')); b.setAttribute('aria-pressed', S[k] === b.getAttribute('data-v')); }); }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        S[k] = b.getAttribute('data-v'); draw();
        if (k === 'aanvrager') $('box3w').hidden = S.aanvrager !== 'prive';
        if (k === 'urg') $('urgErr').textContent = '';
        if (['doel', 'type', 'gebruik', 'aanvrager', 'eig'].indexOf(k) > -1) renderDocs();
        upd();
      });
    });
    draw();
  });

  $$('[data-s]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-s'), st = k === 'waarde' ? 50000 : 25000;
      setVal(k, Math.max(0, Math.round((VAL[k] + st * (+b.getAttribute('data-d'))) / st) * st)); upd();
    });
  });
  var NUM_IN = { waarde: 'wIn', bedrag: 'bIn' };
  function parseEur(v) { var n = parseInt(String(v || '').replace(/[^0-9]/g, ''), 10); return n > 0 ? n : 0; }
  function fmtNum(n) { return n ? '€ ' + Math.round(n).toLocaleString('nl-NL') : ''; }
  /* set an amount from the slider, the +/- buttons, a prefill or typing (typing keeps the field as typed until blur) */
  function setVal(k, n, typing) {
    VAL[k] = n; var r = $(k); r.value = Math.min(+r.max, Math.max(+r.min, n || +r.min));
    if (!typing) $(NUM_IN[k]).value = fmtNum(n);
  }
  ['waarde', 'bedrag'].forEach(function (k) {
    $(k).addEventListener('input', function () { setVal(k, +$(k).value); });
    var inp = $(NUM_IN[k]);
    inp.addEventListener('input', function () { setVal(k, parseEur(inp.value), true); upd(); });
    inp.addEventListener('blur', function () { inp.value = fmtNum(VAL[k]); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } });
  });
  function fill(r) { r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); }

  function docList() {
    var d = [['taxatie', 'Taxatierapport (max. 9 maanden)']];
    if (S.doel === 'aankoop') d.push(['koopcontract', 'Koopcontract']);
    if (S.gebruik !== 'eigen') d.push(['huurcontracten', 'Huurcontracten']);
    if (S.aanvrager !== 'prive') d.push(['kvk', 'KvK-uittreksel'], ['jaarcijfers', 'Jaarcijfers']);
    d.push(['ib', 'IB-aangifte UBO'], ['bkr', 'BKR-uittreksel']);
    if (S.aanvrager === 'prive') d.push(['portefeuille', 'Overzicht vastgoedportefeuille']);
    if (S.doel === 'project' || S.doel === 'verbouw') d.push(['begroting', 'Begroting of offerte aannemer'], ['omgevingsvergunning', 'Omgevingsvergunning']);
    if (S.eig === 'erfpacht') d.push(['erfpachtcontract', 'Erfpachtcontract']);
    if (S.type === 'recreatie' && S.gebruik !== 'eigen') d.push(['exploitatieovereenkomst', 'Exploitatieovereenkomst']);
    return d;
  }
  function chips(el, list, state, cls, onIcon) {
    el.innerHTML = list.map(function (x) { return '<button type="button" class="dc-opt ' + cls + (state[x[0]] ? ' on' : '') + '" data-k="' + x[0] + '" aria-pressed="' + !!state[x[0]] + '">' + svg(state[x[0]] ? onIcon : 'plus') + x[1] + '</button>'; }).join('');
    Array.prototype.slice.call(el.querySelectorAll('.dc-opt')).forEach(function (c) {
      c.addEventListener('click', function () { var k = c.getAttribute('data-k'); state[k] = !state[k]; chips(el, list, state, cls, onIcon); upd(); });
    });
  }
  function renderDocs() { chips($('docs'), docList(), done, 'ok', 'ok'); }

  /* ================= calculations ================= */
  function aflossing(b, w, m) {
    var kort = m <= R.shortTerm, grens = (kort ? R.ltvFreeShort : R.ltvFree) * w, vrij = Math.min(b, grens), rest = b - vrij;
    return { vrij: vrij, rest: rest, perJaar: rest <= 0 ? 0 : kort ? rest / (m / 12) : rest / R.linearYears, kort: kort };
  }
  function opslag(m) { for (var i = 0; i < R.surcharges.length; i++) if (m >= R.surcharges[i].fromMonths) return R.surcharges[i].pct; return 0; }
  function calc(wAdj) {
    var w = VAL.waarde * (1 + (wAdj || 0) / 100), b = VAL.bedrag, m = termAt($('looptijd').value), l = b / w;
    var dl = docList(), have = dl.filter(function (d) { return done[d[0]]; });
    var pct = Math.round(have.length / dl.length * 100);
    w = w || 1;
    var ko = S.excl === 'ja' ? 'branche' : S.eig === 'opstal' ? 'opstal' : (S.aanvrager === 'prive' && S.gebruik === 'eigen') ? 'consument' : '';
    var fit = b >= R.min && b <= R.max && l <= R.ltvMax;
    /* free-text bijzonderheden do not change the outcome; they go to the account manager */
    var twijfel = S.aanvrager === 'prive' && S.box3 === 'nee';
    var a = aflossing(b, w, m), ops = opslag(m), maxF = Math.min(w * R.ltvMax, R.max);
    return {
      w: w, b: b, m: m, l: l, pct: pct, fit: fit, ko: ko, twijfel: twijfel, a: a, ops: ops, maxF: maxF,
      o: ko ? 'knockout' : (!fit || twijfel) ? 'maatwerk' : pct >= 80 ? 'term_sheet' : 'dossier_aanvullen',
      have: have, miss: dl.filter(function (d) { return !done[d[0]]; }),
      fee: R.fee * Math.max(b, R.feeMinBase), mgmt: b * R.mgmt,
      rLo: R.rateMin + ops, rHi: R.rateMax + ops
    };
  }
  /* the slider moves over an index; the months come from rules.loan.termOptionsMonths */
  function termAt(i) { var t = R.terms; return t[Math.max(0, Math.min(t.length - 1, +i))]; }
  function monthly(r, rate) { return (r.b * rate / 100 + r.a.perJaar) / 12; }

  var ST = { knockout: ['da', 'Niet mogelijk'], term_sheet: ['ok', 'Kansrijk'], dossier_aanvullen: ['ok', 'Kansrijk'], maatwerk: ['mw', 'Maatwerk'] };
  var COL = { ok: ['#067647', '#ecfdf3', '#abefc6'], wa: ['#b54708', '#fffaeb', '#fedf89'], da: ['#c01048', '#fff1f3', '#fecdd6'], mw: ['#493379', '#f4f1fa', '#d9d1ea'] };

  /* hard limits on step 1: amount within min-max and LTV within the maximum */
  function limitMsg(r) {
    if (!VAL.waarde) return 'Vul de waarde van je pand in.';
    if (!VAL.bedrag) return 'Vul het bedrag in dat je wilt lenen.';
    if (r.b < R.min) return 'We financieren vanaf ' + eur(R.min) + '.';
    if (r.b > R.max) return 'We financieren tot maximaal ' + eur(R.max) + '.';
    if (r.l > R.ltvMax) return 'Boven ' + pctL(R.ltvMax) + ' LTV financieren we niet. Bij deze waarde leen je maximaal ' + eur(r.maxF) + '.';
    return '';
  }
  function upd() {
    $$('input[type=range]').forEach(fill);
    var r = calc();
    $('bHint').textContent = r.b <= R.sweet ? 'Sweetspot: hier kunnen we het snelst schakelen.' : r.b <= R.good ? 'Goed mogelijk.' : 'Mogelijk, maar dan moet alles kloppen.';
    /* the limit message replaces the hint on the same line and the button greys out, so nothing shifts */
    var lm = limitMsg(r), le = $('limitErr'); le.hidden = !lm; le.textContent = lm; $('bHint').hidden = !!lm;
    var nb = $('toStep2'); nb.disabled = !!lm; nb.classList.toggle('dc-off', !!lm);
    trackLimit(VAL.waarde && VAL.bedrag ? (r.b < R.min ? 'amount_low' : r.b > R.max ? 'amount_high' : r.l > R.ltvMax ? 'ltv_high' : '') : '', r);
    $('bIn').classList.toggle('bad', !!lm && !!VAL.bedrag && (r.b < R.min || r.b > R.max || r.l > R.ltvMax));
    var bar = $('ltvBar'); bar.style.width = Math.min(r.l * 100, 100) + '%';
    bar.style.background = r.l <= R.ltvRateUp ? '#067647' : r.l <= R.ltvMax ? '#f79009' : '#c01048';
    $('ltvTxt').textContent = VAL.waarde ? (r.l * 100).toFixed(1).replace('.', ',') + '%' : '';
    $('ring').setAttribute('stroke-dashoffset', (113.1 * (1 - r.pct / 100)).toFixed(1));
    $('docPct').textContent = r.pct + '%';
    var st = !r.ko && lm && VAL.waarde && VAL.bedrag ? ['da', r.l > R.ltvMax && r.b >= R.min && r.b <= R.max ? 'LTV te hoog' : 'Buiten de grenzen'] : ST[r.o];
    var c = COL[st[0]], p = $('stat'); p.textContent = st[1]; p.style.color = c[0];
    $('statWhy').textContent = r.ko ? KO_SHORT[r.ko] : '';
    $('meter').classList.toggle('ko', !!r.ko);
    /* knock-outs: short reason next to the button, which greys out; nothing above it moves */
    var k2 = KO_ON.consument() ? 'consument' : '', k3 = KO_ON.branche() ? 'branche' : KO_ON.opstal() ? 'opstal' : k2;
    koBlock('koMsg2', 'toStep3', k2); koBlock('koMsg3', 'toResult', k3);
    $('lOut').textContent = lt(r.m);
    var lh = $('lHint');
    if (r.ops) { lh.className = 'dc-note wa'; lh.innerHTML = svg('alert') + '<span><b>Renteopslag van +' + pc(r.ops) + '</b> bij deze looptijd. Investeerders hebben een voorkeur voor 60 maanden.</span>'; }
    else if (r.m === 60) { lh.className = 'dc-note ok'; lh.innerHTML = svg('ok') + '<span><b>Voorkeurslooptijd</b> van investeerders.</span>'; }
    else { lh.className = 'dc-note'; lh.innerHTML = '<span>Investeerders hebben een voorkeur voor 60 maanden.</span>'; }
    $('cVrij').textContent = eur(r.a.vrij);
    $('cAfl').textContent = r.a.perJaar ? eur(r.a.perJaar) + ' per jaar' : 'Geen';
    $('cRule').textContent = r.a.kort ? 'Looptijd tot ' + R.shortTerm + ' maanden: aflossingsvrij tot ' + pctL(R.ltvFreeShort) + ' LTV, het meerdere los je af binnen de looptijd.' : 'Tot ' + pctL(R.ltvFree) + ' LTV aflossingsvrij, het meerdere los je lineair af in ' + R.linearYears + ' jaar.';
    return r;
  }
  ['waarde', 'bedrag', 'looptijd'].forEach(function (k) { $(k).addEventListener('input', upd); });
  $('toStep2').addEventListener('click', function () { if (!limitMsg(calc())) go(2); });
  /* measured once per reason per page view, and only when the block stays for 1.5 s (not while someone is still typing or sliding) */
  var sentOnce = {}, limitTimer = null;
  function once(action, reason, extra) {
    if (sentOnce[action + reason]) return; sentOnce[action + reason] = 1;
    var e = { dc_reason: reason }; for (var k in (extra || {})) e[k] = extra[k]; track(action, e);
  }
  function trackLimit(reason, r) {
    clearTimeout(limitTimer); if (!reason) return;
    limitTimer = setTimeout(function () { once('limit_block', reason, { dc_ltv: Math.round(r.l * 1000) / 10, dc_amount: r.b }); }, 1500);
  }

  /* ================= navigation ================= */
  var steps = $$('section[data-step]');
  var STEP_TXT = {
    1: ['Kun je financieren op je pand?', 'Begin met je pand en het bedrag dat je wilt lenen.'],
    2: ['Looptijd, aanvrager en stukken', 'Kies de looptijd en op wiens naam je leent, en tik aan welke stukken je al hebt.'],
    3: ['Eigendom en bijzonderheden', 'Nog een paar vragen. Daarna zie je de uitkomst.'],
    4: ['De uitkomst van je check', 'Op basis van wat je hebt ingevuld.']
  };
  var stepNow = 1, stepper = $$('[data-dc="stepper"] li');
  function paintSteps(n) {
    stepper.forEach(function (li) {
      var k = +li.getAttribute('data-sn'), b = li.querySelector('button'), num = li.querySelector('.n');
      li.className = k < n ? 'done' : k === n ? 'on' : '';
      num.innerHTML = k < n ? '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : String(k);
      b.tabIndex = k < n && k < 4 ? 0 : -1;
      if (k === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.setAttribute('aria-label', 'Stap ' + k + ': ' + li.querySelector('.t').textContent + (k < n ? ' (afgerond, ga terug)' : ''));
    });
  }
  stepper.forEach(function (li) {
    li.querySelector('button').addEventListener('click', function () { var k = +li.getAttribute('data-sn'); if (k < stepNow && k < 4) go(k); });
  });
  var HIST = !!(window.history && history.pushState);
  function go(n, fromHistory) {
    if (HIST && !fromHistory && n !== stepNow) { try { history.pushState(Object.assign({}, history.state, { dcStep: n }), ''); } catch (e) {} }
    steps.forEach(function (s) {
      var on = s.getAttribute('data-step') === String(n); s.hidden = !on;
      s.classList.remove('dc-enter'); if (on && n !== stepNow) { void s.offsetWidth; s.classList.add('dc-enter'); }
    });
    stepNow = n; paintSteps(n);
    $('stepLbl').textContent = n < 4 ? 'Stap ' + n + ' van 3' : 'Uitkomst';
    $('stepTitle').textContent = STEP_TXT[n][0]; $('stepIntro').textContent = STEP_TXT[n][1];
    $('prevBtn').hidden = n < 2;
    if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    track('step', { dc_step: n });
  }
  $('prevBtn').addEventListener('click', function () { if (stepNow > 1) go(stepNow - 1); });
  if (HIST) {
    try { history.replaceState(Object.assign({}, history.state, { dcStep: 1 }), ''); } catch (e) {}
    window.addEventListener('popstate', function (e) { var k = e.state && e.state.dcStep; if (k && k !== stepNow) go(k, true); });
  }
  $$('[data-go]').forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-go')); }); });

  var KO_ON = { branche: function () { return S.excl === 'ja'; }, opstal: function () { return S.eig === 'opstal'; }, consument: function () { return S.aanvrager === 'prive' && S.gebruik === 'eigen'; } };
  var KO_NAV = {
    branche: 'Seks, wapens, drugs of een casino in eigen beheer financieren we niet. Is alleen je huurder een casino? Kies Nee en vermeld het bij bijzonderheden.',
    opstal: 'Recht van opstal accepteren we niet als onderpand. Erfpacht kan wel.',
    consument: 'Privé lenen voor een pand dat je zelf gebruikt bieden we niet aan (Wft). Lenen voor verhuur vanuit box 3 kan wel.'
  };
  function koBlock(msgK, btnK, k) {
    var m = $(msgK), b = $(btnK); m.hidden = !k; m.textContent = k ? KO_NAV[k] : '';
    b.disabled = !!k; b.classList.toggle('dc-off', !!k);
    if (k && booted) once('knockout', k);
  }
  var KO_SHORT = { branche: 'Uitgesloten sector', opstal: 'Recht van opstal', consument: 'Consumentenfinanciering' };
  var KO = {
    branche: 'Briqwise financiert geen ondernemers of huurders die actief zijn in seks, wapens of drugs, en geen casino in eigen beheer. Ook niet als maatwerk. Is alleen je huurder een casino? Kies dan Nee en vermeld het bij bijzonderheden.',
    opstal: 'Een recht van opstal accepteren we niet als onderpand, ook niet als maatwerk. Erfpacht kan wel.',
    consument: 'Privé lenen voor een pand dat je zelf gebruikt is een consumentenfinanciering in de zin van de Wft. Die bieden we niet aan op ons platform. Lenen voor verhuur vanuit box 3 kan wel.'
  };
  function outcome(r) {
    if (r.ko) return ['da', 'ban', 'Dit kunnen we helaas niet financieren', KO[r.ko]];
    var hr = r.l > R.ltvRateUp ? ' Een LTV boven ' + pctL(R.ltvRateUp) + ' betekent doorgaans een hogere rente.' : '';
    if (r.o === 'maatwerk') return ['mw', 'msg', 'Maatwerk: ' + firstName() + ' bespreekt je situatie met je', 'Je leent privé, maar voldoet nog niet aan de voorwaarden voor box 3. Dien je aanvraag hieronder in, dan neemt ' + firstName() + ' contact met je op om te kijken wat wel kan.'];
    return ['ok', 'check', 'Kansrijk: we nemen je aanvraag graag in behandeling', 'Je financiering past binnen onze voorwaarden. Dien je aanvraag hieronder in en stuur je stukken naar ' + firstName() + '. Dan maakt hij een indicatief voorstel (term sheet) voor je.' + hr];
  }
  function firstName() { return String(CONFIG.contactName).split(' ')[0]; }
  $('toResult').addEventListener('click', function () {
    if (!S.urg) { $('urgErr').textContent = 'Kies wanneer het rond moet zijn.'; return; }
    var r = upd(); lastResult = r; var t = outcome(r), c = COL[t[0]], bx = $('oBox');
    bx.style.color = c[0]; bx.style.background = c[1]; bx.style.borderColor = c[2];
    $('oIcon').innerHTML = svg(t[1]); $('oTitle').textContent = t[2]; $('oText').textContent = t[3];
    $('koBox').hidden = !r.ko;
    $('detail').hidden = !!r.ko;
    if (!r.ko) renderResult(r);
    go(4);
    track('outcome', { dc_outcome: r.o, dc_ltv: Math.round(r.l * 1000) / 10, dc_amount: r.b });
  });

  /* ================= result ================= */
  function renderResult(r) {
    $('cLeen').textContent = eur(r.b); $('cWaarde').textContent = eur(r.w);
    $('cLoop').textContent = lt(r.m) + (r.m >= 12 ? ' (' + r.m + ' mnd)' : '');
    $('cMeta').textContent = [LBL.doel[S.doel], LBL.type[S.type], LBL.gebruik[S.gebruik], LBL.aanvrager[S.aanvrager], 'LTV ' + (r.l * 100).toFixed(1).replace('.', ',') + '%'].join(' · ');
    $('dRente').textContent = pc(r.rLo) + ' – ' + pc(r.rHi);
    $('dMnd').textContent = eur(monthly(r, r.rLo)) + ' – ' + eur(monthly(r, r.rHi));
    $('dAfl').textContent = r.a.perJaar ? eur(r.a.perJaar) : 'Geen';
    $('dFee').textContent = eur(r.fee);
    $('dSend').innerHTML = docList().map(function (d) { return '<li>' + d[1] + '</li>'; }).join('');
    $('dNote').textContent = S.eig === 'erfpacht' ? 'Erfpacht: de einddatum moet minimaal 10 jaar na het einde van de financiering liggen.' : '';
    $('meetLink').href = CONFIG.meetingUrl;
  }

  /* ================= business e-mail validation ================= */
  var FREE = 'gmail.com googlemail.com hotmail.com hotmail.nl hotmail.be outlook.com outlook.nl outlook.be live.com live.nl live.be msn.com icloud.com me.com mac.com yahoo.com yahoo.nl ymail.com aol.com gmx.com gmx.net gmx.de web.de mail.com proton.me protonmail.com pm.me zoho.com yandex.com ziggo.nl kpnmail.nl kpnplanet.nl planet.nl home.nl hetnet.nl chello.nl upcmail.nl casema.nl quicknet.nl zeelandnet.nl tele2.nl online.nl caiway.nl telfort.nl versatel.nl xs4all.nl solcon.nl hccnet.nl telenet.be skynet.be scarlet.be'.split(' ');
  var DISPOSABLE = /(mailinator|yopmail|guerrillamail|sharklasers|10minutemail|temp-?mail|trashmail|getnada|maildrop|dispostable|throwaway|fakeinbox|mintemail|mailnesia|moakt|emailondeck|spamgourmet|tempr\.email|burnermail|mohmal|mailcatch|inboxkitten|tmail|tmpmail)/i;
  var JUNK = /^(test|tests|example|voorbeeld|asdf?|asd|qwerty|azerty|abc|abcd|xxx+|aaa+|foo|bar|blabla|nvt|geen|none|noreply|no-reply|nep|fake)$/i;
  var mxCache = {};
  function dohLookup(domain, type) {
    var ctl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctl) ctl.abort(); }, 3500);
    return fetch('https://dns.google/resolve?name=' + encodeURIComponent(domain) + '&type=' + type, { signal: ctl ? ctl.signal : undefined, headers: { accept: 'application/dns-json' } })
      .then(function (r) { clearTimeout(t); return r.json(); });
  }
  function domainAccepts(domain) {
    if (!CONFIG.mxCheck) return Promise.resolve(true);
    if (domain in mxCache) return Promise.resolve(mxCache[domain]);
    return dohLookup(domain, 'MX').then(function (j) {
      if (j.Status === 3) return false; // NXDOMAIN
      if ((j.Answer || []).some(function (a) { return a.type === 15; })) return true;
      return dohLookup(domain, 'A').then(function (a) { return (a.Answer || []).some(function (x) { return x.type === 1; }); });
    }).then(function (ok) { mxCache[domain] = ok; return ok; })
      .catch(function () { return true; }); // fail open: never block a real lead because DNS lookup failed
  }
  function validateEmail(raw) {
    var email = String(raw || '').trim().toLowerCase();
    if (!/^[^\s@]+@([a-z0-9-]+\.)+[a-z]{2,}$/.test(email)) return Promise.resolve('Vul een geldig e-mailadres in.');
    var local = email.split('@')[0], domain = email.split('@')[1], label = domain.split('.').slice(-2, -1)[0] || '';
    if (CONFIG.blockFreeMail && (FREE.indexOf(domain) > -1 || CONFIG.extraBlocked.indexOf(domain) > -1)) return Promise.resolve('Gebruik je zakelijke e-mailadres. Gmail, Hotmail, Ziggo en vergelijkbare adressen accepteren we niet.');
    if (DISPOSABLE.test(domain)) return Promise.resolve('Tijdelijke e-mailadressen accepteren we niet.');
    if (JUNK.test(label) || JUNK.test(local) || /^(.{2,5})\1+$/.test(label) || (label.length >= 5 && !/[aeiouy]/.test(label))) return Promise.resolve('Dit lijkt geen echt e-mailadres. Controleer je e-mailadres.');
    return domainAccepts(domain).then(function (ok) { return ok ? '' : 'Het domein ' + domain + ' kan geen e-mail ontvangen. Controleer je e-mailadres.'; });
  }

  /* ================= HubSpot Forms API connector ================= */
  var TRACK_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'gclid', 'gbraid', 'wbraid', 'fbclid', 'li_fat_id'];
  (function captureAttribution() {
    try {
      var q = new URLSearchParams(location.search);
      TRACK_KEYS.forEach(function (k) { if (q.get(k)) ss('dc_' + k, q.get(k)); });
      if (!ss('dc_prev') && document.referrer) ss('dc_prev', document.referrer);
    } catch (x) {}
  })();
  function cookie(n) { var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=([^;]*)')); return m ? decodeURIComponent(m[1]) : undefined; }
  function F(name, value, obj) { return { objectTypeId: obj || CONFIG.objects.contact, name: name, value: value == null ? '' : String(value) }; }

  function caseFields(r) {
    var C = CONFIG.objects.contact;
    var f = [
      F('contact_type', 'Debtor'), // API submissions do not apply a form's hidden default, so the tool sends it
      F('bw_business_unit', '_briqwise b.v.'),
      F('doel_financiering', HS_DOEL[S.doel]),
      F('type_bestemming', HS_TYPE[S.type]),
      F('dc_loan_amount', r.b), F('dc_property_value', Math.round(r.w)), F('dc_term_months', r.m),
      F('dc_ltv', Math.round(r.l * 1000) / 10),
      F('dc_usage', S.gebruik), F('dc_applicant_type', S.aanvrager), F('dc_box3_criteria', S.aanvrager === 'prive' ? (S.box3 || 'onbekend') : 'nvt'),
      F('dc_ownership', S.eig), F('dc_urgency', S.urg),
      F('dc_special_circumstances_text', bijz()),
      F('dc_documents_ready', r.have.map(function (d) { return d[0]; }).join(';')),
      F('dc_documents_missing', r.miss.map(function (d) { return d[0]; }).join(';')),
      F('dc_documents_missing_text', r.miss.map(function (d) { return d[1]; }).join(', ') || 'niets, je hebt alle stukken al klaarliggen'),
      F('dc_dossier_completeness', r.pct),
      F('dc_outcome', r.o),
      F('dc_max_financing', Math.round(r.maxF)), F('dc_annual_repayment', Math.round(r.a.perJaar)),
      F('dc_financing_fee', Math.round(r.fee)),
      F('dc_rate_surcharge', r.ops), F('dc_monthly_low', Math.round(monthly(r, r.rLo))), F('dc_monthly_high', Math.round(monthly(r, r.rHi))),
      F('dc_report_summary', summary(r))
    ];
    TRACK_KEYS.forEach(function (k) { var v = ss('dc_' + k); if (v) f.push(F(k, v)); });
    var prev = ss('dc_prev'); if (prev) f.push(F('previous_page_before_conversion', prev));
    return f.filter(function (x) { return x.objectTypeId !== C || x.value !== ''; });
  }
  function bijz() { return ($('bijzTxt').value || '').trim(); }
  function summary(r) {
    return [
      'Leensom ' + eur(r.b) + ' | Waarde ' + eur(r.w) + ' | LTV ' + (r.l * 100).toFixed(1).replace('.', ',') + '% | Looptijd ' + r.m + ' mnd',
      LBL.doel[S.doel] + ' | ' + LBL.type[S.type] + ' | ' + LBL.gebruik[S.gebruik] + ' | ' + LBL.aanvrager[S.aanvrager] + ' | ' + (S.eig === 'vol' ? 'Volle eigendom' : S.eig === 'erfpacht' ? 'Erfpacht' : 'Opstal'),
      'Max. financiering ' + eur(r.maxF) + ' | Aflossing ' + eur(r.a.perJaar) + ' p/j | Indicatie maandlast ' + eur(monthly(r, r.rLo)) + ' - ' + eur(monthly(r, r.rHi)),
      'Financieringsfee ' + eur(r.fee) + ' | Beheer ' + eur(r.mgmt) + ' p/j | Rente indicatief ' + pc(r.rLo) + ' - ' + pc(r.rHi),
      'Stukken ' + r.pct + '% compleet | Ontbreekt: ' + (r.miss.map(function (d) { return d[1]; }).join(', ') || 'niets'),
      'Bijzonderheden: ' + (bijz() || 'geen') + ' | Rond: ' + (URG[S.urg] || 'onbekend')
    ].join('\n');
  }

  function hsSubmit(formKey, fields) {
    var guid = CONFIG.forms[formKey];
    var body = { fields: fields, context: { pageUri: location.href, pageName: document.title } };
    var hutk = cookie('hubspotutk'); if (hutk) body.context.hutk = hutk;
    if (CONFIG.dryRun || /REPLACE/.test(guid)) {
      if (window.console) console.info('[financieringscheck] dry run', formKey, body);
      return new Promise(function (res) { setTimeout(function () { res({ ok: true }); }, 600); });
    }
    return fetch(CONFIG.endpoint + CONFIG.portalId + '/' + guid, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          if (res.ok) return { ok: true };
          var types = (j.errors || []).map(function (e) { return e.errorType; });
          if (window.console) console.warn('[financieringscheck] HubSpot error', res.status, j);
          if (types.indexOf('BLOCKED_EMAIL') > -1 || types.indexOf('INVALID_EMAIL') > -1 || types.indexOf('INVALID_DOMAIN') > -1) return { ok: false, msg: 'Dit e-mailadres accepteren we niet. Controleer je e-mailadres.' };
          return { ok: false, msg: 'Versturen lukte niet. Probeer het opnieuw of bel ons op ' + CONFIG.phone + '.' };
        });
      })
      .catch(function () { return { ok: false, msg: 'Geen verbinding. Probeer het opnieuw.' }; });
  }

  /* Adopt native Webflow forms (data-dc-form="report" / "case") if the designer placed them; otherwise use the fallback forms in the embed. */
  function adopt(key) {
    var slot = root.querySelector('[data-dc-slot="' + key + '"]');
    var ext = Array.prototype.slice.call(document.querySelectorAll('form[data-dc-form="' + key + '"]')).filter(function (f) { return !root.contains(f); })[0];
    if (ext && slot) {
      var wrap = ext.closest('.w-form') || ext; slot.innerHTML = ''; slot.appendChild(wrap);
      if (!ext.querySelector('[data-dc-err]')) ext.insertAdjacentHTML('beforeend', '<p class="dc-err" data-dc-err></p>');
      return ext;
    }
    return root.querySelector('form[data-dc-form="' + key + '"]');
  }
  var forms = { caseSubmit: adopt('case') };
  function setErr(key, msg) { var f = forms[key]; var e = f && f.querySelector('[data-dc-err]'); if (e) e.textContent = msg; if (msg) track('form_error', { dc_form: key, dc_error: msg }); }
  function val(f, n) { var el = f.querySelector('[name="' + n + '"]'); if (!el) return ''; if (el.type === 'checkbox') return el.checked ? 'true' : ''; return (el.value || '').trim(); }
  function busy(f, on) { var b = f.querySelector('[type=submit]'); if (b) { b.disabled = on; if (on) { b.dataset.t = b.textContent; b.textContent = 'Even geduld…'; } else if (b.dataset.t) b.textContent = b.dataset.t; } }
  function isBot(f) { return val(f, 'dc_website') !== '' || Date.now() - startedAt < 4000; }

  /* ================= aanvraag indienen ================= */
  var em = forms.caseSubmit && forms.caseSubmit.querySelector('[name="email"]');
  /* the blur check only clears its own message, never another field's error */
  if (em) em.addEventListener('blur', function () { if (!em.value) return; validateEmail(em.value).then(function (m) { em.classList.toggle('bad', !!m); if (m) setErr('caseSubmit', m); else if (em.dataset.err) setErr('caseSubmit', ''); em.dataset.err = m ? '1' : ''; }); });
  if (em) em.addEventListener('input', function () { em.classList.remove('bad'); setErr('caseSubmit', ''); });
  if (forms.caseSubmit) forms.caseSubmit.addEventListener('focusin', function () { once('form_start', 'case', { dc_outcome: lastResult ? lastResult.o : '' }); });
  var adr = forms.caseSubmit && forms.caseSubmit.querySelector('[name="address"]');
  if (adr) adr.addEventListener('focus', loadPlaces);

  function loadPlaces() {
    var input = forms.caseSubmit && forms.caseSubmit.querySelector('[name="address"]');
    if (!input || input.dataset.ac) return;
    function bind() {
      if (!(window.google && google.maps && google.maps.places)) return;
      input.dataset.ac = '1';
      var ac = new google.maps.places.Autocomplete(input, { types: ['address'], componentRestrictions: { country: ['nl'] }, fields: ['address_components'] });
      ac.addListener('place_changed', function () {
        var p = ac.getPlace(); if (!p || !p.address_components) return;
        var get = function (t) { var c = p.address_components.filter(function (x) { return x.types.indexOf(t) > -1; })[0]; return c ? c.long_name : ''; };
        var nr = get('street_number'), m = nr.match(/^(\d+)(.*)$/);
        setV('straatnaam_vastgoed', get('route'));
        setV('huisnummer_vastgoed', m ? m[1] : nr);
        setV('huisnummer_toevoeging_los', m ? m[2].trim().replace(/^[-\s]+/, '') : '');
        setV('postcode_vastgoed', get('postal_code'));
        setV('plaatsnaam_vastgoed', get('locality') || get('postal_town'));
      });
    }
    if (window.google && google.maps && google.maps.places) return bind();
    if (document.getElementById('dc-gmaps')) return;
    var s = document.createElement('script'); s.id = 'dc-gmaps'; s.async = true;
    s.src = 'https://maps.googleapis.com/maps/api/js?libraries=places&key=' + CONFIG.googleMapsKey;
    s.onload = bind; document.head.appendChild(s);
  }
  function setV(n, v) { var el = forms.caseSubmit.querySelector('[name="' + n + '"]'); if (el) el.value = v || ''; }
  function loanId() { var s = 'F'; for (var i = 0; i < 12; i++) s += Math.floor(Math.random() * 10); return s; }

  if (forms.caseSubmit) {
    forms.caseSubmit.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopImmediatePropagation();
      var f = forms.caseSubmit, r = lastResult || calc(), L = CONFIG.objects.loan, K = CONFIG.objects.collateral;
      var pcode = val(f, 'postcode_vastgoed').toUpperCase().replace(/\s+/g, '');
      if (!val(f, 'firstname')) return setErr('caseSubmit', 'Vul je voornaam in.');
      if (!val(f, 'lastname')) return setErr('caseSubmit', 'Vul je achternaam in.');
      if (!val(f, 'email')) return setErr('caseSubmit', 'Vul je e-mailadres in.');
      if (val(f, 'phone').replace(/\D/g, '').length < 10) return setErr('caseSubmit', 'Vul een geldig telefoonnummer in.');
      if (!val(f, 'address')) return setErr('caseSubmit', 'Vul het adres van je pand in.');
      if (!/^\d{4}[A-Z]{2}$/.test(pcode)) return setErr('caseSubmit', 'Vul een geldige postcode in, bijvoorbeeld 1234AB.');
      setErr('caseSubmit', ''); busy(f, true);
      validateEmail(val(f, 'email')).then(function (m) {
      if (m) { busy(f, false); if (em) em.classList.add('bad'); return setErr('caseSubmit', m); }
      if (isBot(f)) return done_();
      var email = val(f, 'email').toLowerCase();
      var street = val(f, 'straatnaam_vastgoed'), nr = val(f, 'huisnummer_vastgoed'), add = val(f, 'huisnummer_toevoeging_los'), city = val(f, 'plaatsnaam_vastgoed');
      var full = street ? (street + ' ' + nr + add + (city ? ', ' + city : '')) : val(f, 'address');
      var fields = [
        F('firstname', val(f, 'firstname')), F('lastname', val(f, 'lastname')), F('email', email), F('phone', val(f, 'phone')), F('company', val(f, 'company')),
        F('marketing_consent', val(f, 'marketing_consent')),
        F('dc_notes', val(f, 'dc_notes')),
        F('appraisal_value', Math.round(r.w)), F('desired_loan_amount', r.b), F('ltv', (r.l * 100).toFixed(2)),
        F('dc_case_submitted', 'true'),
        F('straatnaam_vastgoed', street), F('huisnummer_vastgoed', nr), F('huisnummer_toevoeging_los', add),
        F('postcode_vastgoed', pcode), F('plaatsnaam_vastgoed', city),
        F('collateral_address_full', full, K), F('collateral_street', street, K), F('collateral_house_number', nr, K),
        F('collateral_house_number_addition', add, K), F('collateral_postal_code', pcode, K), F('collateral_city', city, K),
        F('collateral_country_code', 'nl', K), F('collateral_appraisal_value', Math.round(r.w), K),
        F('collateral_financing_type', FIN_TYPE[S.doel], K), F('collateral_usage', USAGE[S.type], K),
        F('loan_amount', r.b, L), F('loan_duration_imp', CONFIG.loanDurationUnit === 'years' ? Math.round(r.m / 12 * 10) / 10 : r.m, L),
        F('loan_status', 'new', L), F('bi_loans_id', loanId(), L), F('loan_country', 'nl', L)
      ].concat(caseFields(r)).filter(function (x) { return x.value !== ''; });
      /* the business as Company, only when a name was given */
      if (val(f, 'company')) fields.push(F('name', val(f, 'company'), CONFIG.objects.company));
      hsSubmit('caseSubmit', fields).then(function (res) {
        if (!res.ok) { busy(f, false); return setErr('caseSubmit', res.msg); }
        track('case_submit', { dc_outcome: r.o, dc_amount: r.b });
        track('generate_lead', { dc_form: 'case', dc_outcome: r.o, dc_prefilled: PRE_ON ? 1 : 0 });
        done_();
      });
      });
      function done_() {
        var where = val(f, 'address') + (val(f, 'plaatsnaam_vastgoed') ? ', ' + val(f, 'plaatsnaam_vastgoed') : '');
        setMailLinks('Stukken financieringsaanvraag ' + where);
        $('caseWrap').hidden = true; $('meetLink').hidden = true; $('caseDone').hidden = false;
        $('caseDone').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, true);
  }

  /* sending the documents: mailto for a mail app, plus fallbacks for people who mail in the browser
     (copy the address, or open a new message in Gmail or Outlook on the web) */
  function setMailLinks(subject) {
    var to = CONFIG.contactEmail, su = encodeURIComponent(subject);
    $('mailDocs').href = 'mailto:' + to + '?subject=' + su;
    $('gmailDocs').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '&su=' + su;
    $('outlookDocs').href = 'https://outlook.office.com/mail/deeplink/compose?to=' + encodeURIComponent(to) + '&subject=' + su;
  }
  function copyText(t) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t);
    return new Promise(function (ok, no) {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : no(); } catch (e) { no(e); } finally { document.body.removeChild(ta); }
    });
  }
  (function () {
    var c = $('copyMail'), t = null;
    function show(icon, text) { c.innerHTML = svg(icon) + '<span>' + text + '</span>'; }
    c.addEventListener('click', function () {
      copyText(CONFIG.contactEmail).then(function () {
        c.classList.add('ok'); show('check', 'Gekopieerd');
        clearTimeout(t); t = setTimeout(function () { c.classList.remove('ok'); show('copy', 'Kopieer'); }, 2000);
      }, function () {
        var rg = document.createRange(); rg.selectNodeContents($('cMail')); var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(rg);
      });
      track('docs_mail', { dc_via: 'copy' });
    });
    [['mailDocs', 'mailto'], ['gmailDocs', 'gmail'], ['outlookDocs', 'outlook']].forEach(function (x) {
      $(x[0]).addEventListener('click', function () { track('docs_mail', { dc_via: x[1] }); });
    });
  })();

  /* "Plan een call" opens the site's own meeting modal when the page has its trigger, else the meeting URL */
  /* "Plan een call": on desktop the tool's own pop-up with the HubSpot meeting page embedded
     (the site's Webflow modal does not open reliably from code); on small screens the meeting page itself */
  var meetBox = null;
  function closeMeeting() { if (meetBox) { meetBox.style.display = 'none'; document.documentElement.style.overflow = ''; } }
  function openMeeting(url) {
    if (!meetBox) {
      meetBox = document.createElement('div');
      meetBox.setAttribute('data-dc-meeting', '');
      meetBox.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(28,0,87,.55);display:none;align-items:center;justify-content:center;padding:24px;box-sizing:border-box';
      meetBox.innerHTML = '<div style="position:relative;background:#fff;border-radius:16px;width:100%;max-width:760px;height:min(720px,90vh);overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.25)">' +
        '<button type="button" aria-label="Sluiten" data-dc-close style="position:absolute;top:10px;right:10px;z-index:1;width:36px;height:36px;border-radius:50%;border:0;background:#fff;color:#1c0057;font:600 22px/36px sans-serif;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.2);padding:0">&times;</button>' +
        '<iframe title="Plan een call" style="width:100%;height:100%;border:0;display:block" loading="lazy"></iframe></div>';
      meetBox.addEventListener('click', function (e) { if (e.target === meetBox || e.target.hasAttribute('data-dc-close')) closeMeeting(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMeeting(); });
      document.body.appendChild(meetBox);
    }
    var f = meetBox.querySelector('iframe'), src = url + (url.indexOf('?') > -1 ? '&' : '?') + 'embed=true';
    if (f.getAttribute('src') !== src) f.setAttribute('src', src);
    meetBox.style.display = 'flex'; document.documentElement.style.overflow = 'hidden';
  }
  $('meetLink').addEventListener('click', function (e) {
    var small = window.matchMedia && window.matchMedia('(max-width: ' + (CONFIG.meetingModalMinWidth - 1) + 'px)').matches;
    var embeddable = /meetings(-eu1)?\.hubspot\.com\//.test(CONFIG.meetingUrl);
    track('meeting_click', { dc_via: !small && embeddable ? 'modal' : 'link' });
    if (!small && embeddable) { e.preventDefault(); openMeeting(CONFIG.meetingUrl); }
  });


  var PRE_ON = !!(PRE.waarde || PRE.bedrag || PRE.looptijd || PRE.doel || PRE.type);

  /* ================= rule-driven UI ================= */
  (function applyRules() {
    var b = $('bedrag'); b.min = R.min; b.max = R.max;
    var lt = $('looptijd'), i60 = R.terms.indexOf(60); lt.max = R.terms.length - 1; lt.value = i60 > -1 ? i60 : Math.floor(R.terms.length / 2);
    $('minL').textContent = eur(R.min); $('maxL').textContent = 'max. ' + eur(R.max);
    $('tickMax').style.left = $('tickMaxL').style.left = (R.ltvMax * 100) + '%'; $('tickMaxL').textContent = 'max ' + pctL(R.ltvMax);
    $('tickFree').style.left = $('tickFreeL').style.left = (R.ltvFree * 100) + '%'; $('tickFreeL').textContent = pctL(R.ltvFree);
    /* prefill: clamp to the sliders; the term snaps to the nearest option */
    setVal('waarde', PRE.waarde || +$('waarde').value);
    setVal('bedrag', PRE.bedrag || Math.min(R.max, Math.max(R.min, +b.value)));
    if (PRE.looptijd) { var bi = 0; R.terms.forEach(function (t, i) { if (Math.abs(t - PRE.looptijd) < Math.abs(R.terms[bi] - PRE.looptijd)) bi = i; }); lt.value = bi; }
    if (PRE_ON) { var pf = $('prefill'); pf.innerHTML = svg('ok') + '<span>We hebben je gegevens van eerder alvast ingevuld. Klopt het nog? Pas aan wat veranderd is.</span>'; pf.hidden = false; }
    ['cName1', 'cName2', 'cName3', 'cName4', 'cName5'].forEach(function (k) { if ($(k)) $(k).textContent = firstName(); });
    $('cMail').textContent = CONFIG.contactEmail; setMailLinks('Stukken financieringsaanvraag');
    root.setAttribute('data-dc-rules', remoteRules ? 'remote' : 'built-in');
  })();

  /* ================= init ================= */
  renderDocs(); upd(); go(1);
  steps[0].hidden = false;
  track('view', PRE_ON ? { dc_prefilled: 1 } : {});
  booted = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
