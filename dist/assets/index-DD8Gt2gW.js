import{r as c,a as pe}from"./vendor-SIwY82C9.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const p of i.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&r(p)}).observe(document,{childList:!0,subtree:!0});function l(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(a){if(a.ep)return;a.ep=!0;const i=l(a);fetch(a.href,i)}})();var ie={exports:{}},ee={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var me=c,xe=Symbol.for("react.element"),ue=Symbol.for("react.fragment"),he=Object.prototype.hasOwnProperty,ge=me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,fe={key:!0,ref:!0,__self:!0,__source:!0};function oe(o,t,l){var r,a={},i=null,p=null;l!==void 0&&(i=""+l),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(p=t.ref);for(r in t)he.call(t,r)&&!fe.hasOwnProperty(r)&&(a[r]=t[r]);if(o&&o.defaultProps)for(r in t=o.defaultProps,t)a[r]===void 0&&(a[r]=t[r]);return{$$typeof:xe,type:o,key:i,ref:p,props:a,_owner:ge.current}}ee.Fragment=ue;ee.jsx=oe;ee.jsxs=oe;ie.exports=ee;var e=ie.exports,ce,ne=pe;ce=ne.createRoot,ne.hydrateRoot;const s={navy:"#0A1628",navyLight:"#112240",navyCard:"#0D1F3C",accent:"#00D4FF",accentGlow:"#00D4FF33",green:"#00E5A0",red:"#FF4D6A",yellow:"#FFD166",text:"#E8F0FE",muted:"#8899BB",border:"#1E3A5F"},be=`
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: ${s.navy}; color: ${s.text}; min-height: 100vh;
  }

  /* ── BACKGROUND ── */
  .grid-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(${s.border}55 1px, transparent 1px),
      linear-gradient(90deg, ${s.border}55 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .orb {
    position: fixed; border-radius: 50%; filter: blur(90px);
    pointer-events: none; z-index: 0;
  }
  .orb1 { width:420px; height:420px; background:${s.accentGlow}; top:-120px; right:-120px; }
  .orb2 { width:320px; height:320px; background:#7C3AED1A; bottom:-60px; left:-80px; }

  /* ── AUTH ── */
  .auth-wrap {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    padding: 24px; position: relative; z-index: 1;
  }
  .auth-card {
    background: ${s.navyCard}; border: 1px solid ${s.border}; border-radius: 20px;
    width: 100%; max-width: 480px; padding: 40px 38px;
    box-shadow: 0 24px 80px #00000070; position: relative; overflow: hidden;
  }
  .auth-card::before {
    content: ''; position: absolute; inset: 0 0 auto 0; height: 3px;
    background: linear-gradient(90deg, ${s.accent}, #7C3AED, ${s.green});
  }

  /* brand */
  .brand { display:flex; align-items:center; gap:10px; margin-bottom:24px; }
  .brand-icon {
    width:38px; height:38px; border-radius:9px;
    background: linear-gradient(135deg, ${s.accent}, #7C3AED);
    display:flex; align-items:center; justify-content:center; font-size:17px;
  }
  .brand-name {
    font-family:'Syne',sans-serif; font-weight:800; font-size:19px;
    background: linear-gradient(90deg, ${s.accent}, #A78BFA);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }

  /* step bar */
  .step-bar { display:flex; align-items:flex-start; margin-bottom:26px; }
  .step-col { display:flex; flex-direction:column; align-items:center; }
  .step-circle {
    width:28px; height:28px; border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    font-size:11px; font-weight:700; flex-shrink:0;
    border:2px solid ${s.border}; color:${s.muted}; background:${s.navyLight};
    transition:all .3s;
  }
  .step-circle.done  { background:${s.green};  border-color:${s.green};  color:${s.navy}; }
  .step-circle.active{ background:${s.accent}; border-color:${s.accent}; color:${s.navy}; }
  .step-lbl { font-size:9px; color:${s.muted}; margin-top:3px; white-space:nowrap; }
  .step-line { flex:1; height:2px; background:${s.border}; margin:13px 5px 0; transition:background .3s; }
  .step-line.done { background:${s.green}; }

  /* headings */
  .auth-title { font-family:'Syne',sans-serif; font-weight:700; font-size:22px; margin-bottom:3px; }
  .auth-sub   { color:${s.muted}; font-size:13px; margin-bottom:22px; line-height:1.5; }

  /* tabs */
  .tab-row {
    display:flex; background:${s.navyLight}; border-radius:10px; padding:4px; margin-bottom:18px;
  }
  .tab-btn {
    flex:1; padding:8px; border:none; border-radius:7px;
    font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500;
    cursor:pointer; transition:all .2s; background:transparent; color:${s.muted};
  }
  .tab-btn.active { background:${s.accent}; color:${s.navy}; font-weight:600; }

  /* role cards */
  .role-row { display:flex; gap:8px; margin-bottom:18px; }
  .role-card {
    flex:1; padding:10px 6px; border-radius:10px; cursor:pointer;
    border:1.5px solid ${s.border}; background:transparent;
    transition:all .2s; text-align:center;
  }
  .role-card.active { border-color:${s.accent}; background:${s.accentGlow}; }
  .role-icon  { font-size:20px; margin-bottom:3px; }
  .role-label { font-size:11px; font-weight:600; color:${s.muted}; font-family:'Syne',sans-serif; }
  .role-card.active .role-label { color:${s.accent}; }

  /* fields */
  .field { margin-bottom:14px; }
  .field label {
    display:block; font-size:11px; font-weight:600; color:${s.muted};
    margin-bottom:6px; letter-spacing:.5px; text-transform:uppercase;
  }
  .field input {
    width:100%; padding:11px 13px; border-radius:9px;
    background:${s.navyLight}; border:1.5px solid ${s.border};
    color:${s.text}; font-family:'DM Sans',sans-serif; font-size:14px;
    outline:none; transition:border-color .2s;
  }
  .field input:focus { border-color:${s.accent}; }
  .field input::placeholder { color:${s.muted}; }
  .field input.err { border-color:${s.red}; }

  /* password wrapper */
  .pw-wrap { position:relative; }
  .pw-wrap input { padding-right:42px; }
  .pw-eye {
    position:absolute; right:12px; top:50%; transform:translateY(-50%);
    background:none; border:none; cursor:pointer; color:${s.muted};
    font-size:16px; padding:2px; line-height:1;
  }
  .pw-eye:hover { color:${s.accent}; }

  /* password strength */
  .pw-bars { display:flex; gap:4px; margin-top:6px; }
  .pw-bar  { flex:1; height:3px; border-radius:2px; background:${s.border}; transition:all .3s; }
  .pw-bar.w { background:${s.red}; }
  .pw-bar.m { background:${s.yellow}; }
  .pw-bar.s { background:${s.green}; }
  .pw-hint  { font-size:11px; margin-top:3px; }

  /* error + info */
  .err-msg  { font-size:11px; color:${s.red};   margin-top:4px; }
  .info-msg { font-size:11px; color:${s.green}; margin-top:4px; }

  /* otp inline row */
  .otp-inline { display:flex; gap:8px; align-items:flex-end; }
  .otp-inline .field { flex:1; margin-bottom:0; }
  .send-btn {
    padding:11px 13px; border-radius:9px; white-space:nowrap;
    background:transparent; border:1.5px solid ${s.accent};
    color:${s.accent}; font-size:12px; font-weight:600;
    cursor:pointer; transition:all .2s; font-family:'DM Sans',sans-serif; flex-shrink:0;
  }
  .send-btn:hover:not(:disabled) { background:${s.accentGlow}; }
  .send-btn:disabled { opacity:.4; cursor:not-allowed; }

  /* OTP digit boxes */
  .otp-digits { display:flex; gap:8px; justify-content:center; margin:6px 0 18px; }
  .otp-digit {
    width:44px; height:52px; border-radius:10px; text-align:center;
    background:${s.navyLight}; border:2px solid ${s.border};
    color:${s.text}; font-size:20px; font-weight:700;
    font-family:'Syne',sans-serif; outline:none; transition:all .2s;
  }
  .otp-digit:focus { border-color:${s.accent}; box-shadow:0 0 0 3px ${s.accentGlow}; }
  .otp-digit.filled { border-color:${s.green}; }

  .resend-row { text-align:center; font-size:12px; color:${s.muted}; margin-bottom:6px; }
  .resend-link { color:${s.accent}; cursor:pointer; font-weight:600; }
  .resend-link:hover { text-decoration:underline; }

  /* buttons */
  .submit-btn {
    width:100%; padding:13px; border-radius:11px; border:none;
    background: linear-gradient(90deg, ${s.accent}, #7C3AED);
    color:#fff; font-family:'Syne',sans-serif; font-weight:700;
    font-size:14px; cursor:pointer; margin-top:6px;
    transition:opacity .2s; letter-spacing:.3px;
    display:flex; align-items:center; justify-content:center; gap:8px;
  }
  .submit-btn:hover:not(:disabled) { opacity:.88; }
  .submit-btn:disabled { opacity:.5; cursor:not-allowed; }
  .spin { width:16px; height:16px; border:2px solid #fff4; border-top-color:#fff; border-radius:50%; animation:spin .7s linear infinite; }
  @keyframes spin { to { transform:rotate(360deg); } }

  .back-btn {
    width:100%; padding:10px; border-radius:11px;
    background:transparent; border:1.5px solid ${s.border};
    color:${s.muted}; font-family:'Syne',sans-serif; font-weight:600;
    font-size:13px; cursor:pointer; margin-top:8px; transition:all .2s;
  }
  .back-btn:hover { border-color:${s.accent}; color:${s.accent}; }

  .switch-row { text-align:center; margin-top:18px; font-size:13px; color:${s.muted}; }
  .switch-link { color:${s.accent}; cursor:pointer; font-weight:600; }
  .switch-link:hover { text-decoration:underline; }

  .forgot-link {
    display:block; text-align:right; font-size:12px;
    color:${s.muted}; cursor:pointer; margin-top:-8px; margin-bottom:14px;
  }
  .forgot-link:hover { color:${s.accent}; }

  /* success */
  .success-icon  { font-size:54px; text-align:center; margin-bottom:14px; }
  .success-title { font-family:'Syne',sans-serif; font-weight:800; font-size:21px; text-align:center; margin-bottom:6px; color:${s.green}; }
  .success-sub   { text-align:center; color:${s.muted}; font-size:13px; line-height:1.6; margin-bottom:22px; }

  /* ── NAV ── */
  .topnav {
    display:flex; align-items:center; justify-content:space-between;
    padding:14px 28px; border-bottom:1px solid ${s.border};
    background:${s.navyCard}; position:sticky; top:0; z-index:10;
  }
  .nav-brand { display:flex; align-items:center; gap:9px; }
  .nav-brand-icon {
    width:32px; height:32px; border-radius:7px;
    background:linear-gradient(135deg,${s.accent},#7C3AED);
    display:flex; align-items:center; justify-content:center; font-size:14px;
  }
  .nav-brand-name {
    font-family:'Syne',sans-serif; font-weight:800; font-size:16px;
    background:linear-gradient(90deg,${s.accent},#A78BFA);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }
  .nav-right { display:flex; align-items:center; gap:12px; }
  .nav-role  { font-size:11px; font-weight:600; padding:3px 10px; border-radius:20px;
               background:${s.accentGlow}; color:${s.accent}; text-transform:uppercase; letter-spacing:.5px; }
  .nav-avatar {
    width:34px; height:34px; border-radius:50%;
    background:linear-gradient(135deg,${s.accent},#7C3AED);
    display:flex; align-items:center; justify-content:center;
    font-weight:700; font-size:13px; color:${s.navy};
  }
  .nav-name   { font-size:13px; font-weight:500; color:${s.muted}; }
  .logout-btn {
    padding:6px 13px; border-radius:7px; border:1px solid ${s.border};
    background:transparent; color:${s.muted}; font-size:12px;
    cursor:pointer; font-family:'DM Sans',sans-serif; transition:all .2s;
  }
  .logout-btn:hover { border-color:${s.red}; color:${s.red}; }

  /* ── HOME ── */
  .home-wrap { padding:30px 28px; position:relative; z-index:1; flex:1; }
  .page { min-height:100vh; display:flex; flex-direction:column; }

  .welcome-title { font-family:'Syne',sans-serif; font-weight:800; font-size:26px; margin-bottom:3px; }
  .welcome-sub   { color:${s.muted}; font-size:14px; margin-bottom:26px; }
  .hi { color:${s.accent}; }

  .stat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:26px; }
  .stat-card {
    background:${s.navyCard}; border:1px solid ${s.border};
    border-radius:13px; padding:18px;
  }
  .stat-lbl { font-size:11px; color:${s.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:6px; }
  .stat-val { font-family:'Syne',sans-serif; font-weight:800; font-size:26px; }
  .c-blue   { color:${s.accent}; }
  .c-green  { color:${s.green}; }
  .c-red    { color:${s.red}; }
  .c-yellow { color:${s.yellow}; }

  .sec-title { font-family:'Syne',sans-serif; font-weight:700; font-size:16px; margin-bottom:14px; }

  .act-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:26px; }
  .act-card {
    background:${s.navyCard}; border:1px solid ${s.border};
    border-radius:14px; padding:22px; cursor:pointer; transition:all .25s;
  }
  .act-card:hover { border-color:${s.accent}; transform:translateY(-2px); box-shadow:0 8px 28px #00D4FF15; }
  .act-card.hl    { border-color:${s.accent}; background:linear-gradient(135deg,${s.navyCard},#00D4FF08); }
  .act-ico  { font-size:30px; margin-bottom:12px; }
  .act-title{ font-family:'Syne',sans-serif; font-weight:700; font-size:15px; margin-bottom:5px; }
  .act-desc { font-size:12px; color:${s.muted}; line-height:1.5; margin-bottom:14px; }
  .act-btn  {
    display:inline-flex; align-items:center; gap:5px;
    padding:8px 16px; border-radius:7px; font-size:12px;
    font-weight:600; font-family:'Syne',sans-serif; cursor:pointer; border:none; transition:all .2s;
  }
  .btn-primary { background:linear-gradient(90deg,${s.accent},#7C3AED); color:#fff; }
  .btn-green   { background:${s.green}22; border:1.5px solid ${s.green}; color:${s.green}; }
  .btn-outline { background:transparent; border:1.5px solid ${s.border}; color:${s.muted}; }
  .btn-outline:hover { border-color:${s.accent}; color:${s.accent}; }

  .two-col { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
  .panel   { background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px; padding:22px; }

  .row-item {
    display:flex; align-items:center; justify-content:space-between;
    padding:12px 0; border-bottom:1px solid ${s.border};
  }
  .row-item:last-child { border-bottom:none; }
  .row-left { display:flex; align-items:center; gap:12px; }
  .dot  { width:9px; height:9px; border-radius:50%; flex-shrink:0; }
  .row-name { font-weight:600; font-size:13px; }
  .row-time { font-size:11px; color:${s.muted}; margin-top:1px; }
  .badge {
    padding:3px 9px; border-radius:20px; font-size:10px; font-weight:600;
  }
  .bg-green  { background:${s.green}22;  color:${s.green}; }
  .bg-yellow { background:${s.yellow}22; color:${s.yellow}; }
  .bg-blue   { background:${s.accent}22; color:${s.accent}; }
  .bg-red    { background:${s.red}22;    color:${s.red}; }

  .check-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .check-item {
    display:flex; align-items:center; gap:9px;
    background:${s.navyLight}; border-radius:9px; padding:11px 12px;
  }
  .chk-ico { font-size:16px; }
  .chk-lbl { font-size:12px; font-weight:500; }
  .chk-st  { font-size:11px; margin-left:auto; font-weight:600; }
  .chk-ok  { color:${s.green}; }
  .chk-warn{ color:${s.yellow}; }

  .alert-item {
    display:flex; align-items:flex-start; gap:10px;
    padding:10px 0; border-bottom:1px solid ${s.border};
  }
  .alert-item:last-child { border-bottom:none; }
  .adot { width:7px; height:7px; border-radius:50%; margin-top:5px; flex-shrink:0; }
  .adot.red    { background:${s.red};    box-shadow:0 0 6px ${s.red}; }
  .adot.yellow { background:${s.yellow}; }
  .alert-msg  { font-size:12px; line-height:1.5; }
  .alert-time { font-size:10px; color:${s.muted}; margin-top:2px; }

  /* responsive */
  @media(max-width:720px){
    .stat-grid { grid-template-columns:1fr 1fr; }
    .act-grid  { grid-template-columns:1fr; }
    .two-col   { grid-template-columns:1fr; }
    .check-grid{ grid-template-columns:1fr; }
    .auth-card { padding:28px 20px; }
    .home-wrap { padding:20px 14px; }
    .topnav    { padding:12px 14px; }
    .nav-name  { display:none; }
  }

  /* ══════════════════════════════════════════
     SYSTEM CHECK PAGE
  ══════════════════════════════════════════ */

  .sc-wrap {
    min-height:100vh; display:flex; flex-direction:column;
    position:relative; z-index:1;
  }
  .sc-body {
    flex:1; padding:32px 28px; max-width:860px;
    margin:0 auto; width:100%;
  }

  /* Header */
  .sc-header { margin-bottom:28px; }
  .sc-back {
    display:inline-flex; align-items:center; gap:6px;
    background:none; border:none; color:${s.muted}; font-size:13px;
    font-weight:600; cursor:pointer; margin-bottom:14px;
    font-family:'DM Sans',sans-serif; padding:0; transition:color .2s;
  }
  .sc-back:hover { color:${s.accent}; }
  .sc-title { font-family:'Syne',sans-serif; font-weight:800; font-size:26px; margin-bottom:4px; }
  .sc-sub   { color:${s.muted}; font-size:14px; }

  /* Overall progress bar */
  .sc-progress-wrap {
    background:${s.navyCard}; border:1px solid ${s.border};
    border-radius:14px; padding:18px 22px; margin-bottom:24px;
    display:flex; align-items:center; gap:18px;
  }
  .sc-progress-info { flex:1; }
  .sc-progress-title { font-family:'Syne',sans-serif; font-weight:700; font-size:14px; margin-bottom:6px; }
  .sc-progress-bar-wrap { height:8px; background:${s.border}; border-radius:4px; }
  .sc-progress-bar { height:100%; border-radius:4px; transition:width .5s, background .5s; }
  .sc-progress-count { font-family:'Syne',sans-serif; font-weight:800; font-size:22px; color:${s.accent}; white-space:nowrap; }

  /* Check cards grid */
  .sc-grid {
    display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;
  }

  /* Individual check card */
  .sc-card {
    background:${s.navyCard}; border:2px solid ${s.border};
    border-radius:16px; padding:22px; transition:all .3s;
    position:relative; overflow:hidden;
  }
  .sc-card.checking { border-color:${s.accent}44; box-shadow:0 0 20px ${s.accentGlow}; }
  .sc-card.pass     { border-color:${s.green};  background:linear-gradient(135deg,${s.navyCard},#00E5A008); }
  .sc-card.fail     { border-color:${s.red};    background:linear-gradient(135deg,${s.navyCard},#FF4D6A08); }
  .sc-card.idle     { border-color:${s.border}; }

  .sc-card-top { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:14px; }
  .sc-card-ico {
    width:46px; height:46px; border-radius:12px; font-size:22px;
    display:flex; align-items:center; justify-content:center;
    background:${s.navyLight};
  }
  .sc-card-ico.checking { background:${s.accentGlow}; }
  .sc-card-ico.pass     { background:${s.green}22; }
  .sc-card-ico.fail     { background:${s.red}22; }

  /* Status badge on card */
  .sc-status {
    display:flex; align-items:center; gap:5px;
    padding:4px 10px; border-radius:20px; font-size:11px; font-weight:700;
  }
  .sc-status.idle     { background:${s.navyLight}; color:${s.muted}; }
  .sc-status.checking { background:${s.accentGlow}; color:${s.accent}; }
  .sc-status.pass     { background:${s.green}22; color:${s.green}; }
  .sc-status.fail     { background:${s.red}22; color:${s.red}; }

  .sc-status-dot {
    width:6px; height:6px; border-radius:50%; flex-shrink:0;
  }
  .sc-status-dot.idle     { background:${s.muted}; }
  .sc-status-dot.checking { background:${s.accent}; animation:pulse 1s infinite; }
  .sc-status-dot.pass     { background:${s.green}; }
  .sc-status-dot.fail     { background:${s.red}; }

  .sc-card-name { font-family:'Syne',sans-serif; font-weight:700; font-size:15px; margin-bottom:4px; }
  .sc-card-desc { font-size:12px; color:${s.muted}; line-height:1.5; margin-bottom:14px; }
  .sc-card-result {
    font-size:12px; font-weight:600; min-height:18px;
    transition:all .3s;
  }
  .sc-card-result.pass { color:${s.green}; }
  .sc-card-result.fail { color:${s.red}; }
  .sc-card-result.checking { color:${s.accent}; }

  /* Spinner inside card */
  .sc-spin {
    width:14px; height:14px; border:2px solid ${s.accent}44;
    border-top-color:${s.accent}; border-radius:50%;
    animation:spin .7s linear infinite; display:inline-block; vertical-align:middle;
    margin-right:6px;
  }

  /* Run/Retry button inside card */
  .sc-run-btn {
    margin-top:12px; padding:7px 16px; border-radius:8px;
    border:1.5px solid ${s.border}; background:transparent;
    color:${s.muted}; font-size:12px; font-weight:600;
    font-family:'DM Sans',sans-serif; cursor:pointer; transition:all .2s;
  }
  .sc-run-btn:hover { border-color:${s.accent}; color:${s.accent}; }
  .sc-run-btn.retry { border-color:${s.red}; color:${s.red}; }
  .sc-run-btn.retry:hover { background:${s.red}22; }

  /* Webcam preview inside cam card */
  .sc-cam-preview {
    width:100%; aspect-ratio:16/9; border-radius:10px;
    background:#000; overflow:hidden; margin-top:12px;
    display:flex; align-items:center; justify-content:center;
    position:relative;
  }
  .sc-cam-video { width:100%; height:100%; object-fit:cover; border-radius:10px; }
  .sc-cam-off {
    display:flex; flex-direction:column; align-items:center; gap:6px;
    color:${s.muted}; font-size:12px; text-align:center; padding:12px;
  }

  /* Mic volume bar */
  .sc-mic-bars {
    display:flex; align-items:flex-end; gap:3px; height:32px; margin-top:12px;
  }
  .sc-mic-bar {
    flex:1; border-radius:2px; background:${s.border};
    transition:height .1s, background .1s; min-height:4px;
  }
  .sc-mic-bar.active { background:${s.green}; }

  /* Speed display */
  .sc-speed {
    font-family:'Syne',sans-serif; font-weight:800; font-size:22px;
    color:${s.accent}; margin-top:8px;
  }
  .sc-speed-label { font-size:11px; color:${s.muted}; margin-top:2px; }

  /* Bottom action bar */
  .sc-actions {
    background:${s.navyCard}; border:1px solid ${s.border};
    border-radius:16px; padding:20px 24px;
    display:flex; align-items:center; justify-content:space-between; gap:16px;
  }
  .sc-actions-left { display:flex; flex-direction:column; gap:3px; }
  .sc-actions-title { font-family:'Syne',sans-serif; font-weight:700; font-size:14px; }
  .sc-actions-sub   { font-size:12px; color:${s.muted}; }
  .sc-proceed-btn {
    padding:12px 28px; border-radius:11px; border:none;
    background:linear-gradient(90deg,${s.accent},#7C3AED);
    color:#fff; font-family:'Syne',sans-serif; font-weight:700;
    font-size:14px; cursor:pointer; transition:opacity .2s; white-space:nowrap;
  }
  .sc-proceed-btn:disabled { opacity:.4; cursor:not-allowed; }
  .sc-proceed-btn:not(:disabled):hover { opacity:.88; }

  .sc-run-all-btn {
    padding:12px 22px; border-radius:11px;
    border:1.5px solid ${s.accent}; background:transparent;
    color:${s.accent}; font-family:'Syne',sans-serif; font-weight:700;
    font-size:13px; cursor:pointer; transition:all .2s; white-space:nowrap;
  }
  .sc-run-all-btn:hover { background:${s.accentGlow}; }

  /* Permission guide overlay */
  .perm-overlay {
    position:fixed; inset:0; background:#00000090; z-index:200;
    display:flex; align-items:center; justify-content:center; padding:24px;
    animation:fadeIn .2s ease;
  }
  .perm-box {
    background:${s.navyCard}; border:1px solid ${s.border};
    border-radius:18px; padding:30px 28px; max-width:420px; width:100%;
    box-shadow:0 24px 60px #00000060;
  }
  .perm-icon    { font-size:40px; text-align:center; margin-bottom:10px; }
  .perm-title   { font-family:'Syne',sans-serif; font-weight:800; font-size:18px; text-align:center; margin-bottom:4px; }
  .perm-browser { font-size:12px; color:${s.accent}; text-align:center; margin-bottom:18px; font-weight:600; }
  .perm-steps   { display:flex; flex-direction:column; gap:10px; margin-bottom:16px; }
  .perm-step    { display:flex; align-items:flex-start; gap:10px; }
  .perm-step-num {
    width:22px; height:22px; border-radius:50%; background:${s.accent};
    color:${s.navy}; font-size:11px; font-weight:800;
    display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;
  }
  .perm-step-txt { font-size:13px; line-height:1.5; }
  .perm-note {
    background:${s.navyLight}; border-radius:10px; padding:12px 14px;
    font-size:12px; color:${s.muted}; line-height:1.5;
    border-left:3px solid ${s.accent};
  }
  .perm-close-btn {
    flex:1; padding:10px; border-radius:9px; border:none;
    background:linear-gradient(90deg,${s.accent},#7C3AED);
    color:#fff; font-family:'Syne',sans-serif; font-weight:700;
    font-size:13px; cursor:pointer;
  }
  .perm-refresh-btn {
    flex:1; padding:10px; border-radius:9px;
    border:1.5px solid ${s.border}; background:transparent;
    color:${s.muted}; font-family:'Syne',sans-serif; font-weight:600;
    font-size:13px; cursor:pointer; transition:all .2s;
  }
  .perm-refresh-btn:hover { border-color:${s.accent}; color:${s.accent}; }

  /* Permission banner */
  .sc-perm-banner {
    display:flex; align-items:flex-start; gap:12px;
    background:${s.accent}11; border:1px solid ${s.accent}44;
    border-radius:12px; padding:14px 16px; margin-bottom:20px;
  }

  /* Fix button on failed card */
  .sc-fix-btn {
    padding:7px 14px; border-radius:8px;
    border:1.5px solid ${s.yellow}; background:${s.yellow}11;
    color:${s.yellow}; font-size:12px; font-weight:600;
    font-family:'DM Sans',sans-serif; cursor:pointer; transition:all .2s;
  }
  .sc-fix-btn:hover { background:${s.yellow}22; }

  /* Screen share tip */
  .sc-screen-tip {
    margin-top:10px; padding:10px 12px; border-radius:8px;
    background:${s.yellow}11; border:1px solid ${s.yellow}44;
    font-size:12px; color:${s.yellow}; line-height:1.5;
  }

  @media(max-width:700px){
    .sc-grid { grid-template-columns:1fr; }
    .sc-body { padding:20px 14px; }
    .sc-actions { flex-direction:column; align-items:stretch; }
    .perm-box { padding:24px 18px; }
  }

  /* ══════════════════════════════════════════
     INTERVIEW ROOM
  ══════════════════════════════════════════ */

  /* Top bar */
  .room-bar {
    display:flex; align-items:center; justify-content:space-between;
    padding:12px 24px; background:${s.navyCard}; border-bottom:1px solid ${s.border};
    position:sticky; top:0; z-index:20; flex-wrap:wrap; gap:10px;
  }
  .room-bar-left  { display:flex; align-items:center; gap:14px; }
  .room-bar-right { display:flex; align-items:center; gap:10px; }

  .room-title { font-family:'Syne',sans-serif; font-weight:700; font-size:15px; }
  .room-sub   { font-size:11px; color:${s.muted}; margin-top:1px; }

  /* Live indicator */
  .live-pill {
    display:flex; align-items:center; gap:6px;
    background:${s.red}22; border:1px solid ${s.red}44;
    border-radius:20px; padding:4px 10px; font-size:11px; font-weight:700; color:${s.red};
  }
  .live-dot {
    width:7px; height:7px; border-radius:50%; background:${s.red};
    animation: pulse 1.2s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1; transform:scale(1);} 50%{opacity:.5; transform:scale(.8);} }

  /* Timer */
  .timer-box {
    font-family:'Syne',sans-serif; font-weight:800; font-size:18px;
    color:${s.accent}; letter-spacing:1px; min-width:70px; text-align:center;
  }
  .timer-box.warn { color:${s.yellow}; }
  .timer-box.danger { color:${s.red}; animation:pulse 1s infinite; }

  /* Violation counter */
  .viol-pill {
    display:flex; align-items:center; gap:6px; padding:5px 12px;
    border-radius:20px; font-size:12px; font-weight:700;
    border:1px solid ${s.border}; background:${s.navyLight};
    color:${s.muted}; transition:all .3s;
  }
  .viol-pill.has-viol { background:${s.red}22; border-color:${s.red}55; color:${s.red}; }

  /* End button */
  .end-btn {
    padding:7px 16px; border-radius:8px; border:1.5px solid ${s.red};
    background:transparent; color:${s.red}; font-size:12px; font-weight:700;
    font-family:'Syne',sans-serif; cursor:pointer; transition:all .2s;
  }
  .end-btn:hover { background:${s.red}; color:#fff; }

  /* Main room layout */
  .room-body {
    display:grid; grid-template-columns:1fr 340px;
    gap:16px; padding:16px 20px; flex:1; position:relative; z-index:1;
  }

  /* Left: question + answer */
  .room-main { display:flex; flex-direction:column; gap:14px; }

  /* Question card */
  .q-card {
    background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px; padding:22px;
    position:relative; overflow:hidden;
  }
  .q-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background:linear-gradient(90deg,${s.accent},#7C3AED);
  }
  .q-header {
    display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;
  }
  .q-num {
    font-size:11px; font-weight:700; color:${s.accent}; text-transform:uppercase;
    letter-spacing:1px; background:${s.accentGlow}; padding:3px 10px; border-radius:20px;
  }
  .q-nav { display:flex; gap:8px; }
  .q-nav-btn {
    padding:5px 12px; border-radius:7px; border:1.5px solid ${s.border};
    background:transparent; color:${s.muted}; font-size:12px; font-weight:600;
    cursor:pointer; font-family:'DM Sans',sans-serif; transition:all .2s;
  }
  .q-nav-btn:hover:not(:disabled) { border-color:${s.accent}; color:${s.accent}; }
  .q-nav-btn:disabled { opacity:.3; cursor:not-allowed; }
  .q-nav-btn.primary { background:linear-gradient(90deg,${s.accent},#7C3AED); border:none; color:#fff; }

  .q-text {
    font-size:15px; line-height:1.7; font-weight:500; margin-bottom:6px;
  }
  .q-tag {
    display:inline-block; font-size:10px; font-weight:600; padding:2px 8px;
    border-radius:10px; background:${s.navyLight}; color:${s.muted};
    text-transform:uppercase; letter-spacing:.5px; margin-right:6px;
  }

  /* Answer box */
  .ans-card {
    background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px;
    padding:18px; display:flex; flex-direction:column; flex:1;
  }
  .ans-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
  .ans-label { font-size:12px; font-weight:700; color:${s.muted}; text-transform:uppercase; letter-spacing:.5px; }
  .ans-chars { font-size:11px; color:${s.muted}; }
  .ans-textarea {
    flex:1; min-height:160px; width:100%; padding:14px;
    background:${s.navyLight}; border:1.5px solid ${s.border};
    border-radius:10px; color:${s.text}; font-family:'DM Sans',sans-serif;
    font-size:14px; line-height:1.7; resize:vertical; outline:none;
    transition:border-color .2s;
  }
  .ans-textarea:focus { border-color:${s.accent}; }
  .ans-textarea::placeholder { color:${s.muted}; }
  .ans-footer { display:flex; justify-content:space-between; align-items:center; margin-top:10px; }
  .save-pill {
    font-size:11px; color:${s.green};
    display:flex; align-items:center; gap:4px;
  }

  /* Right sidebar */
  .room-side { display:flex; flex-direction:column; gap:14px; }

  /* Webcam card */
  .cam-card {
    background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px;
    overflow:hidden; position:relative;
  }
  .cam-inner {
    width:100%; aspect-ratio:4/3; background:#000;
    display:flex; align-items:center; justify-content:center;
    position:relative; overflow:hidden;
  }
  .cam-placeholder {
    display:flex; flex-direction:column; align-items:center; gap:8px;
    color:${s.muted}; font-size:13px;
  }
  .cam-placeholder .cam-ico { font-size:40px; }
  .cam-video { width:100%; height:100%; object-fit:cover; }
  .cam-overlay {
    position:absolute; bottom:0; left:0; right:0;
    padding:8px 12px; background:linear-gradient(transparent,#00000080);
    display:flex; align-items:center; justify-content:space-between;
  }
  .cam-name { font-size:11px; font-weight:600; color:#fff; }
  .cam-status {
    font-size:10px; font-weight:600; padding:2px 8px; border-radius:10px;
  }
  .cam-status.ok   { background:${s.green}33; color:${s.green}; }
  .cam-status.warn { background:${s.red}33;   color:${s.red};   }

  /* Progress card */
  .prog-card {
    background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px; padding:16px;
  }
  .prog-title { font-size:12px; font-weight:700; color:${s.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:12px; }
  .prog-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; }
  .prog-lbl { font-size:12px; color:${s.muted}; }
  .prog-val { font-size:12px; font-weight:700; }
  .prog-bar-wrap { height:5px; background:${s.border}; border-radius:3px; margin-bottom:14px; }
  .prog-bar-fill { height:100%; border-radius:3px; transition:width .5s; }

  /* Violation log */
  .vlog-card {
    background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px; padding:16px;
    flex:1; overflow:hidden; display:flex; flex-direction:column;
  }
  .vlog-title { font-size:12px; font-weight:700; color:${s.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; }
  .vlog-list { overflow-y:auto; flex:1; max-height:200px; display:flex; flex-direction:column; gap:8px; }
  .vlog-item {
    display:flex; align-items:flex-start; gap:8px;
    background:${s.navyLight}; border-radius:8px; padding:8px 10px;
    border-left:3px solid transparent; animation:slideIn .3s ease;
  }
  .vlog-item.red    { border-color:${s.red};    }
  .vlog-item.yellow { border-color:${s.yellow}; }
  @keyframes slideIn { from{opacity:0;transform:translateY(-6px);} to{opacity:1;transform:none;} }
  .vlog-ico  { font-size:14px; flex-shrink:0; }
  .vlog-msg  { font-size:11px; line-height:1.4; }
  .vlog-time { font-size:10px; color:${s.muted}; margin-top:1px; }
  .vlog-empty { font-size:12px; color:${s.muted}; text-align:center; padding:20px 0; }

  /* Risk score */
  .risk-card {
    background:${s.navyCard}; border:1px solid ${s.border}; border-radius:14px; padding:16px;
  }
  .risk-title { font-size:12px; font-weight:700; color:${s.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; }
  .risk-score-row { display:flex; align-items:center; gap:12px; margin-bottom:10px; }
  .risk-score-num {
    font-family:'Syne',sans-serif; font-weight:800; font-size:36px; min-width:64px;
  }
  .risk-score-num.low  { color:${s.green}; }
  .risk-score-num.med  { color:${s.yellow}; }
  .risk-score-num.high { color:${s.red}; }
  .risk-label { font-size:12px; font-weight:600; padding:3px 10px; border-radius:20px; }
  .risk-label.low  { background:${s.green}22;  color:${s.green}; }
  .risk-label.med  { background:${s.yellow}22; color:${s.yellow}; }
  .risk-label.high { background:${s.red}22;    color:${s.red}; }
  .risk-bar-wrap { height:8px; background:${s.border}; border-radius:4px; }
  .risk-bar-fill { height:100%; border-radius:4px; transition:width .6s, background .6s; }

  /* Warning overlay popup */
  .warn-overlay {
    position:fixed; inset:0; background:#00000088; z-index:100;
    display:flex; align-items:center; justify-content:center; padding:24px;
    animation:fadeIn .2s ease;
  }
  @keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
  .warn-box {
    background:${s.navyCard}; border:2px solid ${s.red};
    border-radius:18px; padding:32px 28px; max-width:400px; width:100%;
    text-align:center; box-shadow:0 0 40px ${s.red}44;
    animation:scaleIn .2s ease;
  }
  @keyframes scaleIn { from{transform:scale(.92);} to{transform:scale(1);} }
  .warn-icon  { font-size:48px; margin-bottom:12px; }
  .warn-title { font-family:'Syne',sans-serif; font-weight:800; font-size:20px; color:${s.red}; margin-bottom:8px; }
  .warn-msg   { font-size:13px; color:${s.muted}; line-height:1.6; margin-bottom:20px; }
  .warn-ok-btn {
    padding:11px 28px; border-radius:10px; border:none;
    background:${s.red}; color:#fff; font-family:'Syne',sans-serif;
    font-weight:700; font-size:14px; cursor:pointer; transition:opacity .2s;
  }
  .warn-ok-btn:hover { opacity:.85; }

  /* End confirm overlay */
  .end-overlay {
    position:fixed; inset:0; background:#00000088; z-index:100;
    display:flex; align-items:center; justify-content:center; padding:24px;
  }
  .end-box {
    background:${s.navyCard}; border:1px solid ${s.border};
    border-radius:18px; padding:32px 28px; max-width:380px; width:100%; text-align:center;
  }
  .end-icon  { font-size:48px; margin-bottom:12px; }
  .end-title { font-family:'Syne',sans-serif; font-weight:800; font-size:20px; margin-bottom:8px; }
  .end-msg   { font-size:13px; color:${s.muted}; line-height:1.6; margin-bottom:22px; }
  .end-btns  { display:flex; gap:10px; }
  .end-cancel {
    flex:1; padding:11px; border-radius:10px; background:transparent;
    border:1.5px solid ${s.border}; color:${s.muted}; font-family:'Syne',sans-serif;
    font-weight:600; font-size:13px; cursor:pointer; transition:all .2s;
  }
  .end-cancel:hover { border-color:${s.accent}; color:${s.accent}; }
  .end-confirm {
    flex:1; padding:11px; border-radius:10px; border:none;
    background:linear-gradient(90deg,${s.red},#C0392B); color:#fff;
    font-family:'Syne',sans-serif; font-weight:700; font-size:13px; cursor:pointer;
  }

  @media(max-width:900px){
    .room-body { grid-template-columns:1fr; }
    .room-side { flex-direction:row; flex-wrap:wrap; }
    .cam-card, .prog-card, .risk-card, .vlog-card { flex:1; min-width:240px; }
  }
`;function ve(o){if(!o)return{score:0,label:"",color:""};let t=0;o.length>=8&&t++,/[A-Z]/.test(o)&&/[0-9]/.test(o)&&t++,/[^A-Za-z0-9]/.test(o)&&t++;const l=[{label:"",color:""},{label:"Weak — add numbers & symbols",color:s.red},{label:"Medium — add a symbol like !@#",color:s.yellow},{label:"Strong password ✓",color:s.green}];return{score:t,...l[t]}}function le({value:o,onChange:t}){const r=c.useRef([]),a=o.padEnd(6," ").slice(0,6).split(""),i=f=>t(f.join("").trimEnd()),p=(f,w)=>{var R;const g=w.target.value.replace(/\D/g,"").slice(-1),y=a.slice();y[f]=g||" ",i(y),g&&f<5&&((R=r.current[f+1])==null||R.focus())},x=(f,w)=>{var g;if(w.key==="Backspace"){const y=a.slice();y[f].trim()?(y[f]=" ",i(y)):f>0&&(y[f-1]=" ",i(y),(g=r.current[f-1])==null||g.focus())}},b=f=>{var g;const w=f.clipboardData.getData("text").replace(/\D/g,"").slice(0,6);w&&(t(w),(g=r.current[Math.min(w.length,5)])==null||g.focus()),f.preventDefault()};return e.jsx("div",{className:"otp-digits",onPaste:b,children:a.map((f,w)=>e.jsx("input",{ref:g=>r.current[w]=g,className:`otp-digit${f.trim()?" filled":""}`,type:"text",inputMode:"numeric",maxLength:1,value:f.trim(),onChange:()=>{},onInput:g=>p(w,g),onKeyDown:g=>x(w,g)},w))})}function we({step:o,labels:t}){return e.jsx("div",{className:"step-bar",children:t.map((l,r)=>e.jsxs("div",{style:{display:"flex",alignItems:"flex-start",flex:r<t.length-1?1:"0 0 auto"},children:[e.jsxs("div",{className:"step-col",children:[e.jsx("div",{className:`step-circle${r<o?" done":r===o?" active":""}`,children:r<o?"✓":r+1}),e.jsx("div",{className:"step-lbl",children:l})]}),r<t.length-1&&e.jsx("div",{className:`step-line${r<o?" done":""}`})]},r))})}function X({label:o,value:t,onChange:l,placeholder:r,error:a,showStrength:i}){const[p,x]=c.useState(!1),b=ve(t),f=["w","m","s"];return e.jsxs("div",{className:"field",children:[e.jsx("label",{children:o}),e.jsxs("div",{className:"pw-wrap",children:[e.jsx("input",{type:p?"text":"password",placeholder:r,value:t,onChange:w=>l(w.target.value),className:a?"err":""}),e.jsx("button",{type:"button",className:"pw-eye",onClick:()=>x(!p),children:p?"🙈":"👁"})]}),i&&t&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"pw-bars",children:[0,1,2].map(w=>e.jsx("div",{className:`pw-bar${w<b.score?" "+f[Math.min(b.score-1,2)]:""}`},w))}),e.jsx("div",{className:"pw-hint",style:{color:b.color},children:b.label})]}),a&&e.jsxs("div",{className:"err-msg",children:["⚠ ",a]})]})}function ye({onDone:o,onGoLogin:t,accounts:l}){const[r,a]=c.useState(0),[i,p]=c.useState("email"),[x,b]=c.useState("candidate"),[f,w]=c.useState(""),[g,y]=c.useState(""),[R,C]=c.useState(""),[T,M]=c.useState(""),[S,L]=c.useState(""),[j,N]=c.useState(""),[$,E]=c.useState({}),[I,W]=c.useState(0),[B,G]=c.useState(!1),D=v=>{p(v),E({})};c.useEffect(()=>{if(I<=0)return;const v=setTimeout(()=>W(I-1),1e3);return()=>clearTimeout(v)},[I]);const m=()=>{W(30),M("")},k=()=>{const v={};if(f.trim()||(v.name="Full name is required"),i==="email"&&!g.includes("@")&&(v.email="Enter a valid email address"),i==="mobile"&&R.replace(/\D/g,"").length<10&&(v.mobile="Enter a valid 10-digit mobile number"),i==="email"&&l.some(z=>z.email===g.toLowerCase().trim())&&(v.email="An account with this email already exists. Please sign in."),i==="mobile"&&l.some(z=>z.mobile===R.trim())&&(v.mobile="An account with this mobile already exists. Please sign in."),Object.keys(v).length){E(v);return}E({}),m(),a(1)},P=()=>{if(T.trim().length<6){E({otp:"Enter all 6 digits"});return}E({}),a(2)},H=()=>{const v={};if(S.length<8&&(v.pw="Password must be at least 8 characters"),S!==j&&(v.cpw="Passwords do not match"),Object.keys(v).length){E(v);return}G(!0);const z={name:f.trim(),role:x,email:i==="email"?g.toLowerCase().trim():"",mobile:i==="mobile"?R.trim():"",password:S,method:i};setTimeout(()=>{G(!1),o(z)},1200)};return e.jsx("div",{className:"auth-wrap",children:e.jsxs("div",{className:"auth-card",children:[e.jsxs("div",{className:"brand",children:[e.jsx("div",{className:"brand-icon",children:"🛡"}),e.jsx("span",{className:"brand-name",children:"IntegriWatch"})]}),e.jsx(we,{step:r,labels:["Your Details","Verify","Password"]}),r===0&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"auth-title",children:"Create Account"}),e.jsx("div",{className:"auth-sub",children:"Choose your role and fill in your details"}),e.jsx("div",{className:"role-row",children:[["candidate","🎓","Candidate"],["interviewer","💼","Interviewer"],["admin","⚙️","Admin"]].map(([v,z,O])=>e.jsxs("div",{className:`role-card${x===v?" active":""}`,onClick:()=>b(v),children:[e.jsx("div",{className:"role-icon",children:z}),e.jsx("div",{className:"role-label",children:O})]},v))}),e.jsxs("div",{className:"field",children:[e.jsx("label",{children:"Full Name"}),e.jsx("input",{type:"text",placeholder:"e.g. Ravindra Kumar",value:f,onChange:v=>w(v.target.value),className:$.name?"err":""}),$.name&&e.jsxs("div",{className:"err-msg",children:["⚠ ",$.name]})]}),e.jsxs("div",{className:"tab-row",children:[e.jsx("button",{className:`tab-btn${i==="email"?" active":""}`,onClick:()=>D("email"),children:"📧 Email"}),e.jsx("button",{className:`tab-btn${i==="mobile"?" active":""}`,onClick:()=>D("mobile"),children:"📱 Mobile"})]}),i==="email"?e.jsxs("div",{className:"field",children:[e.jsx("label",{children:"Email Address"}),e.jsx("input",{type:"email",placeholder:"you@example.com",value:g,onChange:v=>y(v.target.value),className:$.email?"err":""}),$.email&&e.jsxs("div",{className:"err-msg",children:["⚠ ",$.email]})]}):e.jsxs("div",{className:"field",children:[e.jsx("label",{children:"Mobile Number"}),e.jsx("input",{type:"tel",placeholder:"+91 9876543210",value:R,onChange:v=>C(v.target.value),className:$.mobile?"err":""}),$.mobile&&e.jsxs("div",{className:"err-msg",children:["⚠ ",$.mobile]})]}),e.jsx("button",{className:"submit-btn",onClick:k,children:"Send Verification Code →"}),e.jsxs("div",{className:"switch-row",children:["Already have an account? ",e.jsx("span",{className:"switch-link",onClick:t,children:"Sign In"})]})]}),r===1&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"auth-title",children:["Verify ",i==="email"?"Email":"Mobile"]}),e.jsxs("div",{className:"auth-sub",children:["A 6-digit code was sent to"," ",e.jsx("strong",{style:{color:s.accent},children:i==="email"?g:R}),"."," ","Enter it below to continue."]}),e.jsx(le,{value:T,onChange:M}),$.otp&&e.jsxs("div",{className:"err-msg",style:{textAlign:"center",marginBottom:10},children:["⚠ ",$.otp]}),e.jsx("div",{className:"resend-row",children:I>0?e.jsxs(e.Fragment,{children:["Resend in ",e.jsxs("strong",{style:{color:s.accent},children:[I,"s"]})]}):e.jsxs(e.Fragment,{children:["Didn't receive it? ",e.jsx("span",{className:"resend-link",onClick:m,children:"Resend Code"})]})}),e.jsx("button",{className:"submit-btn",onClick:P,disabled:T.trim().length<6,children:"Verify & Continue →"}),e.jsx("button",{className:"back-btn",onClick:()=>a(0),children:"← Back"})]}),r===2&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"auth-title",children:"Set Your Password"}),e.jsx("div",{className:"auth-sub",children:"Choose a strong password to protect your account"}),e.jsx(X,{label:"Password",value:S,onChange:L,placeholder:"Min 8 characters",error:$.pw,showStrength:!0}),e.jsx(X,{label:"Confirm Password",value:j,onChange:N,placeholder:"Re-enter your password",error:$.cpw}),S&&j&&S===j&&!$.cpw&&e.jsx("div",{className:"info-msg",style:{marginBottom:8},children:"✓ Passwords match"}),e.jsx("button",{className:"submit-btn",onClick:H,disabled:B,children:B?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"spin"})," Creating Account…"]}):"Create Account ✓"}),e.jsx("button",{className:"back-btn",onClick:()=>a(1),children:"← Back"})]})]})})}function je({onGoLogin:o}){return e.jsx("div",{className:"auth-wrap",children:e.jsxs("div",{className:"auth-card",children:[e.jsxs("div",{className:"brand",children:[e.jsx("div",{className:"brand-icon",children:"🛡"}),e.jsx("span",{className:"brand-name",children:"IntegriWatch"})]}),e.jsx("div",{className:"success-icon",children:"🎉"}),e.jsx("div",{className:"success-title",children:"Account Created!"}),e.jsxs("div",{className:"success-sub",children:["Welcome to IntegriWatch.",e.jsx("br",{}),"Your account is ready — sign in to access your dashboard."]}),e.jsx("button",{className:"submit-btn",onClick:o,children:"Go to Sign In →"})]})})}const Ne=[{role:"admin",name:"Admin",email:"admin@integriwatch.com",password:"Admin@123"},{role:"interviewer",name:"Interviewer",email:"interviewer@integriwatch.com",password:"Interview@123"}];function ke({onLogin:o,onGoSignup:t,accounts:l}){const[r,a]=c.useState("candidate"),[i,p]=c.useState("email"),[x,b]=c.useState(""),[f,w]=c.useState(""),[g,y]=c.useState(""),[R,C]=c.useState(""),[T,M]=c.useState(!1),[S,L]=c.useState(0),[j,N]=c.useState({}),[$,E]=c.useState(!1),I=m=>{a(m),N({}),b(""),w(""),y(""),C(""),M(!1),L(0),p("email")},W=m=>{p(m),N({}),b(""),w(""),y(""),C(""),M(!1)};c.useEffect(()=>{if(S<=0)return;const m=setTimeout(()=>L(S-1),1e3);return()=>clearTimeout(m)},[S]);const B=()=>{if(f.replace(/\D/g,"").length<10){N({mobile:"Enter a valid 10-digit number"});return}N({}),M(!0),C(""),L(30)},G=()=>{if(r==="admin"||r==="interviewer"){const m={};if(!x.includes("@")){m.email="Enter a valid email address",N(m);return}if(!g){m.pw="Password is required",N(m);return}const k=Ne.find(P=>P.role===r&&P.email===x.toLowerCase().trim());if(!k){m.email=`No ${r} account found with this email.`,N(m);return}if(k.password!==g){m.pw="Incorrect password. Please try again.",N(m);return}N({}),E(!0),setTimeout(()=>{E(!1),o({name:k.name,role:k.role,method:"email"})},900);return}if(i==="email"){const m={};if(!x.includes("@")){m.email="Enter a valid email address",N(m);return}if(!g){m.pw="Password is required",N(m);return}const k=l.find(P=>P.email===x.toLowerCase().trim());if(!k){m.email="No account found. Please create an account first.",N(m);return}if(k.password!==g){m.pw="Incorrect password. Please try again.",N(m);return}N({}),E(!0),setTimeout(()=>{E(!1),o({name:k.name,role:k.role,method:i})},900)}else{const m={};if(!T){m.mobile="Please send OTP first",N(m);return}if(R.trim().length<6){m.otp="Enter all 6 digits",N(m);return}const k=l.find(P=>P.mobile===f.trim());if(!k){m.mobile="No account found with this number. Please create an account first.",N(m);return}N({}),E(!0),setTimeout(()=>{E(!1),o({name:k.name,role:k.role,method:i})},900)}},D=r==="admin"||r==="interviewer";return e.jsx("div",{className:"auth-wrap",children:e.jsxs("div",{className:"auth-card",children:[e.jsxs("div",{className:"brand",children:[e.jsx("div",{className:"brand-icon",children:"🛡"}),e.jsx("span",{className:"brand-name",children:"IntegriWatch"})]}),e.jsx("div",{className:"auth-title",children:"Welcome Back"}),e.jsx("div",{className:"auth-sub",children:"Select your role and sign in to continue"}),e.jsx("div",{className:"role-row",children:[["candidate","🎓","Candidate"],["interviewer","💼","Interviewer"],["admin","⚙️","Admin"]].map(([m,k,P])=>e.jsxs("div",{className:`role-card${r===m?" active":""}`,onClick:()=>I(m),children:[e.jsx("div",{className:"role-icon",children:k}),e.jsx("div",{className:"role-label",children:P})]},m))}),D&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"field",style:{background:s.navyLight,borderRadius:10,padding:"10px 14px",marginBottom:16,fontSize:12,color:s.muted,lineHeight:1.6},children:["🔐 ",e.jsx("strong",{style:{color:s.accent},children:r==="admin"?"Admin":"Interviewer"})," accounts are managed by the system. Use your assigned credentials below."]}),e.jsxs("div",{className:"field",children:[e.jsx("label",{children:"Email Address"}),e.jsx("input",{type:"email",placeholder:`${r}@integriwatch.com`,value:x,onChange:m=>{b(m.target.value),N({})},className:j.email?"err":""}),j.email&&e.jsxs("div",{className:"err-msg",children:["⚠ ",j.email]})]}),e.jsx(X,{label:"Password",value:g,onChange:y,placeholder:"Enter your password",error:j.pw})]}),!D&&e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"tab-row",children:[e.jsx("button",{className:`tab-btn${i==="email"?" active":""}`,onClick:()=>W("email"),children:"📧 Email"}),e.jsx("button",{className:`tab-btn${i==="mobile"?" active":""}`,onClick:()=>W("mobile"),children:"📱 Mobile OTP"})]}),i==="email"?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"field",children:[e.jsx("label",{children:"Email Address"}),e.jsx("input",{type:"email",placeholder:"you@example.com",value:x,onChange:m=>{b(m.target.value),N({})},className:j.email?"err":""}),j.email&&e.jsxs("div",{className:"err-msg",children:["⚠ ",j.email]})]}),e.jsx(X,{label:"Password",value:g,onChange:y,placeholder:"Enter your password",error:j.pw}),e.jsx("span",{className:"forgot-link",children:"Forgot password?"})]}):e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"field",children:[e.jsx("label",{children:"Mobile Number"}),e.jsxs("div",{className:"otp-inline",children:[e.jsx("div",{className:"field",style:{marginBottom:0},children:e.jsx("input",{type:"tel",placeholder:"+91 9876543210",value:f,onChange:m=>{w(m.target.value),N({})},className:j.mobile?"err":""})}),e.jsx("button",{className:"send-btn",onClick:B,disabled:S>0,children:S>0?`${S}s`:T?"Resend":"Send OTP"})]}),j.mobile&&e.jsxs("div",{className:"err-msg",children:["⚠ ",j.mobile]})]}),T&&e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"field",children:e.jsx("label",{children:"Enter OTP"})}),e.jsx(le,{value:R,onChange:C}),j.otp&&e.jsxs("div",{className:"err-msg",style:{textAlign:"center",marginBottom:10},children:["⚠ ",j.otp]})]})]})]}),e.jsx("button",{className:"submit-btn",onClick:G,disabled:$,children:$?e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"spin"})," Signing In…"]}):"Sign In →"}),!D&&e.jsxs("div",{className:"switch-row",children:["Don't have an account?"," ",e.jsx("span",{className:"switch-link",onClick:t,children:"Create Account"})]})]})})}function Q({user:o,onLogout:t}){const l={candidate:"Candidate",interviewer:"Interviewer",admin:"Admin"}[o.role];return e.jsxs("nav",{className:"topnav",children:[e.jsxs("div",{className:"nav-brand",children:[e.jsx("div",{className:"nav-brand-icon",children:"🛡"}),e.jsx("span",{className:"nav-brand-name",children:"IntegriWatch"})]}),e.jsxs("div",{className:"nav-right",children:[e.jsx("span",{className:"nav-role",children:l}),e.jsx("span",{className:"nav-name",children:o.name}),e.jsx("div",{className:"nav-avatar",children:o.name[0].toUpperCase()}),e.jsx("button",{className:"logout-btn",onClick:t,children:"Logout"})]})]})}function $e({user:o,onEnterRoom:t,onSystemCheck:l,onReadRules:r}){return e.jsxs("div",{className:"home-wrap",children:[e.jsxs("div",{className:"welcome-title",children:["Hello, ",e.jsx("span",{className:"hi",children:o.name})," 👋"]}),e.jsx("div",{className:"welcome-sub",children:"Your interview is scheduled for today. Please complete the system check before joining."}),e.jsx("div",{className:"stat-grid",children:[["Sessions Done","3","c-blue"],["Upcoming","1","c-yellow"],["Avg Score","72%","c-green"],["Violations","0","c-red"]].map(([a,i,p])=>e.jsxs("div",{className:"stat-card",children:[e.jsx("div",{className:"stat-lbl",children:a}),e.jsx("div",{className:`stat-val ${p}`,children:i})]},a))}),e.jsx("div",{className:"sec-title",children:"Quick Actions"}),e.jsxs("div",{className:"act-grid",children:[e.jsxs("div",{className:"act-card hl",children:[e.jsx("div",{className:"act-ico",children:"🚀"}),e.jsx("div",{className:"act-title",children:"Start Interview"}),e.jsx("div",{className:"act-desc",children:"Join your scheduled room. Complete system check first then monitoring begins automatically."}),e.jsx("button",{className:"act-btn btn-primary",onClick:l,children:"Enter Room →"})]}),e.jsxs("div",{className:"act-card",children:[e.jsx("div",{className:"act-ico",children:"🔍"}),e.jsx("div",{className:"act-title",children:"System Check"}),e.jsx("div",{className:"act-desc",children:"Verify webcam, microphone, speaker and internet connection before the session starts."}),e.jsx("button",{className:"act-btn btn-green",onClick:l,children:"Run Check"})]}),e.jsxs("div",{className:"act-card",children:[e.jsx("div",{className:"act-ico",children:"📋"}),e.jsx("div",{className:"act-title",children:"View Rules"}),e.jsx("div",{className:"act-desc",children:"Read what activities are monitored and the guidelines for the interview."}),e.jsx("button",{className:"act-btn btn-outline",onClick:r,children:"Read Rules"})]})]}),e.jsxs("div",{className:"two-col",children:[e.jsxs("div",{children:[e.jsx("div",{className:"sec-title",children:"System Status"}),e.jsx("div",{className:"panel",children:e.jsx("div",{className:"check-grid",children:[["📷","Webcam","Ready",!0],["🎤","Microphone","Ready",!0],["🌐","Internet","Strong",!0],["🖥","Screen Share","Not set",!1]].map(([a,i,p,x])=>e.jsxs("div",{className:"check-item",children:[e.jsx("span",{className:"chk-ico",children:a}),e.jsx("span",{className:"chk-lbl",children:i}),e.jsx("span",{className:`chk-st ${x?"chk-ok":"chk-warn"}`,children:p})]},i))})})]}),e.jsxs("div",{children:[e.jsx("div",{className:"sec-title",children:"My Schedule"}),e.jsx("div",{className:"panel",children:[["Frontend Developer Round 1","Today, 3:00 PM",s.green,"Upcoming","bg-green"],["HR Discussion","Tomorrow, 11:00 AM",s.yellow,"Scheduled","bg-yellow"],["Technical Assessment","June 5, 2:00 PM",s.accent,"Pending","bg-blue"]].map(([a,i,p,x,b])=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{className:"row-left",children:[e.jsx("div",{className:"dot",style:{background:p}}),e.jsxs("div",{children:[e.jsx("div",{className:"row-name",children:a}),e.jsx("div",{className:"row-time",children:i})]})]}),e.jsx("span",{className:`badge ${b}`,children:x})]},a))})]})]})]})}function Se({user:o,onMonitor:t,onReports:l,onManage:r}){return e.jsxs("div",{className:"home-wrap",children:[e.jsxs("div",{className:"welcome-title",children:["Dashboard — ",e.jsx("span",{className:"hi",children:o.name})]}),e.jsx("div",{className:"welcome-sub",children:"Monitor live sessions, view alerts, and review candidate risk scores in real time."}),e.jsx("div",{className:"stat-grid",children:[["Live Sessions","4","c-blue"],["Total Today","12",""],["High Risk","2","c-red"],["Completed","8","c-green"]].map(([a,i,p])=>e.jsxs("div",{className:"stat-card",children:[e.jsx("div",{className:"stat-lbl",children:a}),e.jsx("div",{className:`stat-val ${p}`,children:i})]},a))}),e.jsx("div",{className:"sec-title",children:"Quick Actions"}),e.jsxs("div",{className:"act-grid",children:[e.jsxs("div",{className:"act-card hl",children:[e.jsx("div",{className:"act-ico",children:"🎥"}),e.jsx("div",{className:"act-title",children:"Start Monitoring"}),e.jsx("div",{className:"act-desc",children:"Open the live panel to watch active candidates and receive real-time alerts."}),e.jsx("button",{className:"act-btn btn-primary",onClick:t,children:"Open Monitor →"})]}),e.jsxs("div",{className:"act-card",children:[e.jsx("div",{className:"act-ico",children:"📊"}),e.jsx("div",{className:"act-title",children:"View Reports"}),e.jsx("div",{className:"act-desc",children:"Review session logs, suspicion scores, and full violation history."}),e.jsx("button",{className:"act-btn btn-outline",onClick:l,children:"View Reports"})]}),e.jsxs("div",{className:"act-card",children:[e.jsx("div",{className:"act-ico",children:"👥"}),e.jsx("div",{className:"act-title",children:"Candidate List"}),e.jsx("div",{className:"act-desc",children:"Manage scheduled candidates and assign interview time slots."}),e.jsx("button",{className:"act-btn btn-outline",onClick:r,children:"Manage List"})]})]}),e.jsxs("div",{className:"two-col",style:{marginTop:4},children:[e.jsxs("div",{children:[e.jsx("div",{className:"sec-title",children:"Live Sessions"}),e.jsx("div",{className:"panel",children:[["Arjun Sharma","Started 14 min ago",s.green,"Low Risk 12%","bg-green"],["Priya Nair","Started 6 min ago",s.yellow,"Medium 54%","bg-yellow"],["Rahul Mehta","Started 22 min ago",s.red,"High 81%","bg-red"],["Sneha Patel","Started 3 min ago",s.accent,"Low Risk 8%","bg-blue"]].map(([a,i,p,x,b])=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{className:"row-left",children:[e.jsx("div",{className:"dot",style:{background:p}}),e.jsxs("div",{children:[e.jsx("div",{className:"row-name",children:a}),e.jsx("div",{className:"row-time",children:i})]})]}),e.jsx("span",{className:`badge ${b}`,children:x})]},a))})]}),e.jsxs("div",{children:[e.jsx("div",{className:"sec-title",children:"⚠️ Live Alerts"}),e.jsx("div",{className:"panel",children:[["Rahul Mehta — Tab switched 5 times in last 10 min","2 min ago","red"],["Rahul Mehta — Second person detected in frame","5 min ago","red"],["Priya Nair — Copy/Paste activity detected","8 min ago","yellow"],["Priya Nair — Looking away for 30 seconds","11 min ago","yellow"],["Arjun Sharma — Window lost focus briefly","18 min ago","yellow"]].map(([a,i,p],x)=>e.jsxs("div",{className:"alert-item",children:[e.jsx("div",{className:`adot ${p}`}),e.jsxs("div",{children:[e.jsx("div",{className:"alert-msg",children:a}),e.jsx("div",{className:"alert-time",children:i})]})]},x))})]})]})]})}function Ce({user:o,onMonitor:t,onReports:l,onManage:r}){return e.jsxs("div",{className:"home-wrap",children:[e.jsxs("div",{className:"welcome-title",children:["Admin Panel — ",e.jsx("span",{className:"hi",children:o.name})]}),e.jsx("div",{className:"welcome-sub",children:"Manage users, review reporting, and configure platform controls."}),e.jsx("div",{className:"stat-grid",children:[["Active Users","138","c-blue"],["Active Sessions","7",""],["Risk Alerts","5","c-red"],["Interviewers","3","c-green"]].map(([a,i,p])=>e.jsxs("div",{className:"stat-card",children:[e.jsx("div",{className:"stat-lbl",children:a}),e.jsx("div",{className:`stat-val ${p}`,children:i})]},a))}),e.jsx("div",{className:"sec-title",children:"Quick Actions"}),e.jsxs("div",{className:"act-grid",children:[e.jsxs("div",{className:"act-card hl",children:[e.jsx("div",{className:"act-ico",children:"📈"}),e.jsx("div",{className:"act-title",children:"Review Reports"}),e.jsx("div",{className:"act-desc",children:"See session analytics and integrity report details across candidates."}),e.jsx("button",{className:"act-btn btn-primary",onClick:l,children:"Open Reports →"})]}),e.jsxs("div",{className:"act-card",children:[e.jsx("div",{className:"act-ico",children:"👥"}),e.jsx("div",{className:"act-title",children:"Manage Candidates"}),e.jsx("div",{className:"act-desc",children:"Assign sessions, review candidate statuses, and update interview schedules."}),e.jsx("button",{className:"act-btn btn-outline",onClick:r,children:"Manage Candidates"})]}),e.jsxs("div",{className:"act-card",children:[e.jsx("div",{className:"act-ico",children:"⚙️"}),e.jsx("div",{className:"act-title",children:"Platform Settings"}),e.jsx("div",{className:"act-desc",children:"Configure monitoring rules, alerts, and access controls for the system."}),e.jsx("button",{className:"act-btn btn-outline",onClick:t,children:"Monitoring Settings"})]})]})]})}function ze({user:o,onBack:t,onLogout:l}){return e.jsxs("div",{className:"page",children:[e.jsx(Q,{user:o,onLogout:l}),e.jsxs("div",{className:"home-wrap",children:[e.jsx("div",{className:"welcome-title",children:"Interview Rules"}),e.jsx("div",{className:"welcome-sub",children:"Please follow these guidelines to avoid violations during your session."}),e.jsx("div",{className:"panel",style:{marginTop:20},children:[["Do not switch browser tabs or minimize the window during the interview."],["Do not copy from or paste into the answer box."],["Only the candidate should appear in the camera frame. Multiple faces are not allowed."],["Keep your face clearly visible and maintain good lighting."],["Do not use your phone or external devices while the interview is in progress."],["Follow all instructions from the interviewer and stay on the interview page."]].map((r,a)=>e.jsx("div",{className:"row-item",style:{justifyContent:"space-between",gap:12},children:e.jsxs("div",{style:{display:"flex",gap:10,alignItems:"center"},children:[e.jsx("div",{className:"dot",style:{background:s.accent,width:12,height:12,borderRadius:"50%"}}),e.jsx("div",{className:"row-name",style:{fontWeight:600},children:r})]})},a))}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:20},children:e.jsx("button",{className:"act-btn btn-primary",onClick:t,children:"Back to Dashboard"})})]})]})}function Ae({user:o,onBack:t,onLogout:l}){const r=[["Arjun Sharma","Live now","Low Risk","bg-green"],["Priya Nair","Live now","Medium Risk","bg-yellow"],["Rahul Mehta","Live now","High Risk","bg-red"]],a=[["Rahul Mehta — Multiple faces detected","1 min ago","red"],["Priya Nair — Tab switch detected","4 min ago","yellow"],["Arjun Sharma — Averted eyes repeatedly","8 min ago","yellow"]];return e.jsxs("div",{className:"page",children:[e.jsx(Q,{user:o,onLogout:t}),e.jsxs("div",{className:"home-wrap",children:[e.jsx("div",{className:"welcome-title",children:"Live Monitoring"}),e.jsx("div",{className:"welcome-sub",children:"Track active interview sessions and respond to alerts immediately."}),e.jsxs("div",{className:"two-col",style:{marginTop:20},children:[e.jsxs("div",{children:[e.jsx("div",{className:"sec-title",children:"Active Candidates"}),e.jsx("div",{className:"panel",children:r.map(([i,p,x,b])=>e.jsxs("div",{className:"row-item",children:[e.jsxs("div",{className:"row-left",children:[e.jsx("div",{className:"dot",style:{background:x==="High Risk"?s.red:x==="Medium Risk"?s.yellow:s.green}}),e.jsxs("div",{children:[e.jsx("div",{className:"row-name",children:i}),e.jsx("div",{className:"row-time",children:p})]})]}),e.jsx("span",{className:`badge ${b}`,children:x})]},i))})]}),e.jsxs("div",{children:[e.jsx("div",{className:"sec-title",children:"Real-Time Alerts"}),e.jsx("div",{className:"panel",children:a.map(([i,p,x],b)=>e.jsxs("div",{className:"alert-item",children:[e.jsx("div",{className:`adot ${x}`}),e.jsxs("div",{children:[e.jsx("div",{className:"alert-msg",children:i}),e.jsx("div",{className:"alert-time",children:p})]})]},b))})]})]}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:20},children:e.jsx("button",{className:"act-btn btn-outline",onClick:t,children:"Back"})})]})]})}function Re({user:o,onBack:t,onLogout:l}){return e.jsxs("div",{className:"page",children:[e.jsx(Q,{user:o,onLogout:l}),e.jsxs("div",{className:"home-wrap",children:[e.jsx("div",{className:"welcome-title",children:"Reports"}),e.jsx("div",{className:"welcome-sub",children:"Review recent session summaries, alerts, and candidate risk patterns."}),e.jsx("div",{className:"stat-grid",style:{marginTop:20},children:[["Total Sessions","42","c-blue"],["Red Alerts","11","c-red"],["Avg Score","79%","c-green"],["Resolved","31",""]].map(([r,a,i])=>e.jsxs("div",{className:"stat-card",children:[e.jsx("div",{className:"stat-lbl",children:r}),e.jsx("div",{className:`stat-val ${i}`,children:a})]},r))}),e.jsx("div",{className:"panel",style:{marginTop:20},children:["Candidate: Rahul Mehta — High risk due to multiple face detections and tab switching.","Candidate: Priya Nair — Medium risk due to paste activity.","Candidate: Arjun Sharma — Low risk with steady monitoring."].map((r,a)=>e.jsx("div",{className:"row-item",style:{justifyContent:"space-between",gap:12},children:e.jsx("div",{className:"row-name",style:{fontWeight:600},children:r})},a))}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:20},children:e.jsx("button",{className:"act-btn btn-outline",onClick:t,children:"Back"})})]})]})}function Me({user:o,onBack:t,onLogout:l}){const r=[["Anjali Mehta","Scheduled Today, 4:00 PM","Pending"],["Dev Patel","Scheduled Tomorrow, 11:00 AM","Confirmed"],["Nina Roy","Scheduled June 6, 9:00 AM","Pending"]];return e.jsxs("div",{className:"page",children:[e.jsx(Q,{user:o,onLogout:t}),e.jsxs("div",{className:"home-wrap",children:[e.jsx("div",{className:"welcome-title",children:"Candidate Management"}),e.jsx("div",{className:"welcome-sub",children:"Review interview schedules and assign follow-up actions."}),e.jsx("div",{className:"panel",style:{marginTop:20},children:r.map(([a,i,p],x)=>e.jsxs("div",{className:"row-item",style:{justifyContent:"space-between",gap:12},children:[e.jsxs("div",{children:[e.jsx("div",{className:"row-name",children:a}),e.jsx("div",{className:"row-time",children:i})]}),e.jsx("span",{className:`badge ${p==="Confirmed"?"bg-green":"bg-yellow"}`,children:p})]},x))}),e.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:20},children:e.jsx("button",{className:"act-btn btn-outline",onClick:t,children:"Back"})})]})]})}function Ee(){const o=navigator.userAgent;return o.includes("Edg")?"edge":o.includes("Chrome")?"chrome":o.includes("Firefox")?"firefox":o.includes("Safari")?"safari":"chrome"}const re={camera:{chrome:["Click the 🔒 lock icon in the address bar","Find 'Camera' and set it to 'Allow'","Refresh the page and try again"],edge:["Click the 🔒 lock icon in the address bar","Find 'Camera' → set to 'Allow'","Refresh the page and try again"],firefox:["Click the 🔒 lock icon in the address bar","Click 'Connection Secure' → 'More Information'","Go to Permissions → allow Camera","Refresh and retry"],safari:["Go to Safari → Settings → Websites → Camera","Find this site and set to 'Allow'","Refresh the page and try again"]},microphone:{chrome:["Click the 🔒 lock icon in the address bar","Find 'Microphone' and set it to 'Allow'","Refresh the page and try again"],edge:["Click the 🔒 lock icon in the address bar","Find 'Microphone' → set to 'Allow'","Refresh the page and try again"],firefox:["Click the 🔒 lock icon in the address bar","Click 'Connection Secure' → 'More Information'","Go to Permissions → allow Microphone","Refresh and retry"],safari:["Go to Safari → Settings → Websites → Microphone","Find this site and set to 'Allow'","Refresh the page and try again"]},screen:{chrome:["Chrome asks each time — click 'Share' in the popup","If blocked: Settings → Privacy → Screen Capture → allow","Refresh and try again"],edge:["Edge asks each time — click 'Allow' in the popup","If blocked: Settings → Cookies and site permissions → Screen capture","Refresh and try again"],firefox:["Firefox asks each time — select a window and click 'Allow'","If blocked: click the 🔒 icon → Permissions → Share the Screen","Refresh and try again"],safari:["Safari may block screen share on older versions","Update Safari to latest version","Or use Chrome/Edge for best experience"]}};function Pe({type:o,onClose:t}){var x,b;const l=Ee(),r=((x=re[o])==null?void 0:x[l])||((b=re[o])==null?void 0:b.chrome)||[],a={camera:"📷",microphone:"🎤",screen:"🖥"},i={camera:"Allow Camera Access",microphone:"Allow Microphone Access",screen:"Allow Screen Sharing"},p={chrome:"Google Chrome",edge:"Microsoft Edge",firefox:"Mozilla Firefox",safari:"Apple Safari"};return e.jsx("div",{className:"perm-overlay",children:e.jsxs("div",{className:"perm-box",children:[e.jsx("div",{className:"perm-icon",children:a[o]}),e.jsx("div",{className:"perm-title",children:i[o]}),e.jsxs("div",{className:"perm-browser",children:["Steps for ",p[l]]}),e.jsx("div",{className:"perm-steps",children:r.map((f,w)=>e.jsxs("div",{className:"perm-step",children:[e.jsx("div",{className:"perm-step-num",children:w+1}),e.jsx("div",{className:"perm-step-txt",children:f})]},w))}),e.jsxs("div",{className:"perm-note",children:["💡 After allowing, click ",e.jsx("strong",{children:"Retry"})," on the check card. You may need to refresh the page if the browser already denied permanently."]}),e.jsxs("div",{style:{display:"flex",gap:10,marginTop:18},children:[e.jsx("button",{className:"perm-close-btn",onClick:t,children:"Got it, I'll fix it"}),e.jsx("button",{className:"perm-refresh-btn",onClick:()=>window.location.reload(),children:"🔄 Refresh Page"})]})]})})}function Te({user:o,onBack:t,onProceed:l}){const r=c.useRef(null),a=c.useRef(null),i=c.useRef(null),p=c.useRef(null),x=c.useRef(null),[b,f]=c.useState({status:"idle",result:""}),[w,g]=c.useState({status:"idle",result:""}),[y,R]=c.useState({status:"idle",result:""}),[C,T]=c.useState({status:"idle",result:""}),[M,S]=c.useState({status:"idle",result:""}),[L,j]=c.useState(Array(16).fill(4)),[N,$]=c.useState(!1),[E,I]=c.useState(null),[W,B]=c.useState(null);c.useEffect(()=>{const n=async(d,u)=>{try{const h=await navigator.permissions.query({name:d});h.state==="denied"&&u({status:"fail",result:"Permission permanently denied — see fix steps below"}),h.onchange=()=>{h.state==="granted"&&u({status:"idle",result:""}),h.state==="denied"&&u({status:"fail",result:"Permission denied — see fix steps"})}}catch{}};return n("camera",f),n("microphone",g),()=>{var d,u;(d=a.current)==null||d.getTracks().forEach(h=>h.stop()),(u=i.current)==null||u.close(),cancelAnimationFrame(x.current)}},[]);const G=async()=>{var n,d;f({status:"checking",result:"Requesting camera permission…"}),(n=a.current)==null||n.getVideoTracks().forEach(u=>u.stop());try{const u=await navigator.mediaDevices.getUserMedia({video:{width:640,height:480},audio:!1});a.current=u,r.current&&(r.current.srcObject=u,await r.current.play().catch(()=>{}));const h=((d=u.getVideoTracks()[0])==null?void 0:d.label)||"Camera";f({status:"pass",result:`✓ ${h.length>40?h.slice(0,40)+"…":h}`})}catch(u){u.name==="NotAllowedError"||u.name==="PermissionDeniedError"?f({status:"fail",result:"Camera permission denied — click 'How to fix' below"}):u.name==="NotFoundError"?f({status:"fail",result:"No camera found — please connect a webcam and retry"}):u.name==="NotReadableError"?f({status:"fail",result:"Camera is in use by another app — close it and retry"}):f({status:"fail",result:`Camera error: ${u.message}`})}},D=async()=>{g({status:"checking",result:"Requesting microphone permission…"}),$(!1),j(Array(16).fill(4));try{const n=await navigator.mediaDevices.getUserMedia({audio:!0,video:!1}),d=new(window.AudioContext||window.webkitAudioContext);i.current=d;const u=d.createMediaStreamSource(n),h=d.createAnalyser();h.fftSize=64,u.connect(h),p.current=h;const A=new Uint8Array(h.frequencyBinCount);let F=0,q=0;$(!0),g({status:"checking",result:"🎤 Speak now — detecting your voice for 3 seconds…"});const U=()=>{h.getByteFrequencyData(A);const de=A.reduce((Z,ae)=>Z+ae,0)/A.length;F=Math.max(F,de),q++,j(Array.from({length:16},(Z,ae)=>Math.max(4,Math.round((A[ae]||0)/255*100)))),q<90?x.current=requestAnimationFrame(U):(cancelAnimationFrame(x.current),n.getTracks().forEach(Z=>Z.stop()),d.close(),$(!1),j(Array(16).fill(4)),F>4?g({status:"pass",result:"✓ Microphone working — audio signal detected"}):g({status:"fail",result:"No audio detected — speak louder or check mic settings"}))};x.current=requestAnimationFrame(U)}catch(n){n.name==="NotAllowedError"||n.name==="PermissionDeniedError"?g({status:"fail",result:"Microphone permission denied — click 'How to fix' below"}):n.name==="NotFoundError"?g({status:"fail",result:"No microphone found — connect one and retry"}):n.name==="NotReadableError"?g({status:"fail",result:"Microphone is in use by another app — close it and retry"}):g({status:"fail",result:`Mic error: ${n.message}`})}},m=()=>{R({status:"checking",result:"Playing test tone — listen carefully…"});try{const n=new(window.AudioContext||window.webkitAudioContext),d=(h,A,F)=>{const q=n.createOscillator(),U=n.createGain();q.connect(U),U.connect(n.destination),q.type="sine",q.frequency.value=h,U.gain.setValueAtTime(.25,A),U.gain.exponentialRampToValueAtTime(1e-4,A+F),q.start(A),q.stop(A+F)},u=n.currentTime;d(440,u,.8),d(554,u+.5,.8),d(659,u+1,1),setTimeout(()=>{n.close(),R({status:"pass",result:"✓ Tone played — if you heard it, speakers are working"})},2200)}catch{R({status:"fail",result:"Could not play audio — check system volume / speakers"})}},k=async()=>{T({status:"checking",result:"Measuring connection speed…"}),I(null);try{const n=performance.now();await fetch(`https://www.gstatic.com/generate_204?_=${Date.now()}`,{cache:"no-store",mode:"no-cors"});const d=Math.round(performance.now()-n),u=navigator.connection||navigator.mozConnection||navigator.webkitConnection,h=(u==null?void 0:u.downlink)??null,A=(u==null?void 0:u.effectiveType)??null;I(h);const F=h?` · ${h} Mbps`:"",q=A?` · ${A.toUpperCase()}`:"";d<800?T({status:"pass",result:`✓ Connected — Ping: ${d}ms${F}${q}`}):T({status:"fail",result:`Slow connection: ${d}ms ping${F}. Use a stable WiFi or cable.`})}catch{T({status:"fail",result:"No internet connection — check your WiFi or cable and retry"})}},P=async()=>{S({status:"checking",result:"Opening screen share dialog…"});try{(await navigator.mediaDevices.getDisplayMedia({video:{cursor:"always"},audio:!1})).getTracks().forEach(d=>d.stop()),S({status:"pass",result:"✓ Screen sharing enabled and ready"})}catch(n){n.name==="NotAllowedError"?S({status:"fail",result:"Screen share was cancelled or denied — click 'How to fix'"}):n.name==="NotSupportedError"?S({status:"fail",result:"Screen share not supported — use Chrome, Edge, or Firefox"}):S({status:"fail",result:`Screen share error: ${n.message}`})}},H=async()=>{await G(),await D(),m(),await k(),await P()},v=[b,w,y,C,M],z=v.filter(n=>n.status==="pass").length,O=v.filter(n=>n.status==="fail").length,K=v.every(n=>n.status==="pass"||n.status==="fail"),J=z===5,se=Math.round(z/5*100),_=O>0?s.red:z===5?s.green:s.accent,te=n=>({idle:"Not Tested",checking:"Testing…",pass:"Pass ✓",fail:"Failed"})[n],V=({icon:n,name:d,desc:u,state:h,onRun:A,onGuide:F,children:q})=>e.jsxs("div",{className:`sc-card ${h.status}`,children:[e.jsxs("div",{className:"sc-card-top",children:[e.jsx("div",{className:`sc-card-ico ${h.status}`,children:n}),e.jsxs("div",{className:`sc-status ${h.status}`,children:[e.jsx("div",{className:`sc-status-dot ${h.status}`}),te(h.status)]})]}),e.jsx("div",{className:"sc-card-name",children:d}),e.jsx("div",{className:"sc-card-desc",children:u}),e.jsxs("div",{className:`sc-card-result ${h.status}`,children:[h.status==="checking"&&e.jsx("span",{className:"sc-spin"}),h.result]}),q,e.jsxs("div",{style:{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"},children:[h.status==="idle"&&e.jsx("button",{className:"sc-run-btn",onClick:A,children:"▶ Run Test"}),h.status==="pass"&&e.jsx("button",{className:"sc-run-btn",onClick:A,children:"↺ Re-test"}),h.status==="fail"&&e.jsxs(e.Fragment,{children:[e.jsx("button",{className:"sc-run-btn retry",onClick:A,children:"↺ Retry"}),F&&e.jsx("button",{className:"sc-fix-btn",onClick:F,children:"🔧 How to fix"})]})]})]});return e.jsxs("div",{className:"sc-wrap",children:[e.jsx(Q,{user:o,onLogout:t}),e.jsxs("div",{className:"sc-body",children:[e.jsxs("div",{className:"sc-header",children:[e.jsx("button",{className:"sc-back",onClick:t,children:"← Back to Dashboard"}),e.jsx("div",{className:"sc-title",children:"System Check 🔍"}),e.jsx("div",{className:"sc-sub",children:"All 5 checks must pass before you can enter the interview room."})]}),e.jsxs("div",{className:"sc-perm-banner",children:[e.jsx("span",{style:{fontSize:20},children:"🔐"}),e.jsxs("div",{children:[e.jsx("div",{style:{fontWeight:700,fontSize:13,marginBottom:2},children:"Browser permissions required"}),e.jsxs("div",{style:{fontSize:12,color:s.muted},children:["When prompted, click ",e.jsx("strong",{style:{color:s.accent},children:'"Allow"'})," for Camera, Microphone and Screen Share. If you accidentally clicked Block, click ",e.jsx("strong",{style:{color:s.accent},children:'"How to fix"'})," on the failed card."]})]})]}),e.jsxs("div",{className:"sc-progress-wrap",children:[e.jsxs("div",{className:"sc-progress-info",children:[e.jsx("div",{className:"sc-progress-title",children:z===5?"✅ All checks passed — ready to enter the room!":O>0?`⚠ ${O} check${O>1?"s":""} failed — fix and retry`:"Run each check to verify your system"}),e.jsx("div",{className:"sc-progress-bar-wrap",children:e.jsx("div",{className:"sc-progress-bar",style:{width:`${se}%`,background:_}})})]}),e.jsxs("div",{className:"sc-progress-count",style:{color:_},children:[z,"/5"]})]}),e.jsxs("div",{className:"sc-grid",children:[e.jsx(V,{icon:"📷",name:"Camera Test",desc:"Checks your webcam is accessible and streaming. Click Allow when the browser asks.",state:b,onRun:G,onGuide:()=>B("camera"),children:(b.status==="checking"||b.status==="pass")&&e.jsxs("div",{className:"sc-cam-preview",children:[e.jsx("video",{ref:r,className:"sc-cam-video",autoPlay:!0,muted:!0,playsInline:!0}),b.status==="checking"&&e.jsx("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",background:"#00000088",color:"#fff",fontSize:12},children:"Connecting camera…"})]})}),e.jsx(V,{icon:"🎤",name:"Microphone Test",desc:"Speak into your mic after clicking Run — we'll detect your voice for 3 seconds. Click Allow when asked.",state:w,onRun:D,onGuide:()=>B("microphone"),children:N&&e.jsx("div",{className:"sc-mic-bars",children:L.map((n,d)=>e.jsx("div",{className:`sc-mic-bar${n>15?" active":""}`,style:{height:`${n}%`}},d))})}),e.jsx(V,{icon:"🔊",name:"Speaker / Headphone Test",desc:"Plays a 3-note chime — make sure your volume is turned up. No permission needed.",state:y,onRun:m,onGuide:null,children:y.status==="pass"&&e.jsx("div",{style:{marginTop:8,fontSize:12,color:s.muted},children:"Did you hear it? If yes you're good. If not, check system volume ↗"})}),e.jsx(V,{icon:"🌐",name:"Internet Connection",desc:"Measures your network ping and download speed. No permission needed.",state:C,onRun:k,onGuide:null,children:C.status==="pass"&&E!==null&&e.jsxs("div",{style:{marginTop:8},children:[e.jsxs("div",{className:"sc-speed",children:[E,e.jsx("span",{style:{fontSize:13},children:" Mbps"})]}),e.jsx("div",{className:"sc-speed-label",children:"Estimated download speed"})]})}),e.jsx("div",{style:{gridColumn:"1 / -1"},children:e.jsx(V,{icon:"🖥",name:"Screen Sharing",desc:"Click Run Test — your browser will show a popup asking which screen to share. Select your screen and click Share. This is required for the interview.",state:M,onRun:P,onGuide:()=>B("screen"),children:M.status==="fail"&&e.jsxs("div",{className:"sc-screen-tip",children:[e.jsx("strong",{children:"⚠ Did the browser popup appear?"})," If yes — you must click ",e.jsx("em",{children:"Share"}),' (not Cancel). If no popup appeared, your permission may be blocked — click "How to fix".']})})})]}),e.jsxs("div",{className:"sc-actions",children:[e.jsxs("div",{className:"sc-actions-left",children:[e.jsx("div",{className:"sc-actions-title",children:J?"🎉 All systems ready!":K?"❌ Fix the failed checks above":`${5-z-O} check${5-z-O!==1?"s":""} not yet run`}),e.jsxs("div",{className:"sc-actions-sub",children:[z," passed · ",O," failed · ",5-z-O," not tested"]})]}),e.jsxs("div",{style:{display:"flex",gap:10,flexWrap:"wrap"},children:[!K&&e.jsx("button",{className:"sc-run-all-btn",onClick:H,children:"▶ Run All Checks"}),e.jsx("button",{className:"sc-proceed-btn",disabled:!J,onClick:l,children:"Enter Interview Room →"})]})]})]}),W&&e.jsx(Pe,{type:W,onClose:()=>B(null)})]})}const Y=[{id:1,tag:"JavaScript",text:"Explain the difference between let, const, and var in JavaScript. When would you use each one?"},{id:2,tag:"React",text:"What is the virtual DOM in React and how does it improve performance compared to direct DOM manipulation?"},{id:3,tag:"CSS",text:"What is the CSS box model? Explain the difference between content-box and border-box."},{id:4,tag:"General",text:"Describe a challenging project you worked on. What was the problem and how did you solve it?"},{id:5,tag:"Python",text:"What is the difference between a list and a tuple in Python? When would you prefer one over the other?"}];function De({user:o,onExit:t}){const l=c.useRef(null),r=c.useRef(null),[a,i]=c.useState(0),[p,x]=c.useState({}),[b,f]=c.useState(0),[w,g]=c.useState(!1),[y,R]=c.useState([]),[C,T]=c.useState(0),[M,S]=c.useState(!1),[L,j]=c.useState(null),[N,$]=c.useState(!1),[E,I]=c.useState(0),[W,B]=c.useState(!1),G=c.useRef(null),D=c.useRef({lastMulti:0,lastNone:0}),m=45*60;c.useEffect(()=>{var n;return window.FaceDetector&&(G.current=new window.FaceDetector,B(!0)),(n=navigator.mediaDevices)==null||n.getUserMedia({video:!0,audio:!1}).then(d=>{r.current=d,l.current&&(l.current.srcObject=d),S(!0)}).catch(()=>S(!1)),()=>{var d;return(d=r.current)==null?void 0:d.getTracks().forEach(u=>u.stop())}},[]),c.useEffect(()=>{const n=setInterval(()=>f(d=>d+1),1e3);return()=>clearInterval(n)},[]),c.useEffect(()=>{const n=()=>{document.hidden&&(I(d=>d+1),k("red","🔀","Tab switched / window hidden"),j({icon:"⚠️",title:"Tab Switch Detected!",msg:"You left the interview window. This activity has been recorded and reported to the interviewer."}))};return document.addEventListener("visibilitychange",n),()=>document.removeEventListener("visibilitychange",n)},[]),c.useEffect(()=>{const n=()=>k("yellow","📋","Copy activity detected"),d=()=>{k("red","📋","Paste activity detected"),j({icon:"🚫",title:"Paste Detected!",msg:"Pasting content from external sources is not allowed. This has been logged."})};return document.addEventListener("copy",n),document.addEventListener("paste",d),()=>{document.removeEventListener("copy",n),document.removeEventListener("paste",d)}},[]),c.useEffect(()=>{const n=()=>k("yellow","🖥","Interview window lost focus");return window.addEventListener("blur",n),()=>window.removeEventListener("blur",n)},[]),c.useEffect(()=>{if(!G.current||!M||!l.current)return;const n=setInterval(async()=>{const d=l.current;if(!(!d||d.readyState<2))try{const u=await G.current.detect(d),h=Date.now();u.length>1&&h-D.current.lastMulti>15e3?(D.current.lastMulti=h,k("red","👥","Multiple faces detected in camera frame"),j({icon:"🚨",title:"Multiple Faces Detected!",msg:"Only the candidate should be visible in the camera frame. This has been logged."})):u.length===0&&h-D.current.lastNone>2e4&&(D.current.lastNone=h,k("yellow","👤","Face not detected in camera frame"),j({icon:"⚠️",title:"No Face Detected",msg:"Please keep your face clearly visible to the camera while the interview is in progress."}))}catch{}},2500);return()=>clearInterval(n)},[M]),c.useEffect(()=>{const n=y.filter(h=>h.level==="red").length,d=y.filter(h=>h.level==="yellow").length,u=Math.min(100,n*18+d*7);T(u)},[y]);const k=(n,d,u)=>{const A=new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit",second:"2-digit"});R(F=>[{level:n,icon:d,msg:u,time:A},...F])},P=n=>{const d=String(Math.floor(n/60)).padStart(2,"0"),u=String(n%60).padStart(2,"0");return`${d}:${u}`},H=m-b,v=H<300?"danger":H<600?"warn":"",z=n=>{x(d=>({...d,[a]:n})),g(!1)},O=()=>{g(!0),setTimeout(()=>g(!1),2e3)},K=C>=60?"high":C>=30?"med":"low",J=C>=60?"High Risk":C>=30?"Medium":"Low Risk",se=C>=60?s.red:C>=30?s.yellow:s.green,_=Object.keys(p).filter(n=>{var d;return(d=p[n])==null?void 0:d.trim()}).length,te=Math.round(_/Y.length*100),V=Y[a];return e.jsxs("div",{className:"page",style:{minHeight:"100vh"},children:[e.jsxs("div",{className:"room-bar",children:[e.jsxs("div",{className:"room-bar-left",children:[e.jsx("div",{className:"nav-brand-icon",style:{width:30,height:30,fontSize:13},children:"🛡"}),e.jsxs("div",{children:[e.jsx("div",{className:"room-title",children:"Frontend Developer Round 1"}),e.jsxs("div",{className:"room-sub",children:["Candidate: ",o.name]})]}),e.jsxs("div",{className:"live-pill",children:[e.jsx("div",{className:"live-dot"}),"LIVE"]})]}),e.jsxs("div",{className:"room-bar-right",children:[e.jsxs("div",{className:`timer-box ${v}`,children:["⏱ ",P(H>0?H:0)]}),e.jsxs("div",{className:`viol-pill ${y.length>0?"has-viol":""}`,children:["⚠ ",y.length," ",y.length===1?"Violation":"Violations"]}),e.jsx("button",{className:"end-btn",onClick:()=>$(!0),children:"End Session"})]})]}),e.jsxs("div",{className:"room-body",children:[e.jsxs("div",{className:"room-main",children:[e.jsxs("div",{className:"q-card",children:[e.jsxs("div",{className:"q-header",children:[e.jsxs("span",{className:"q-num",children:["Question ",a+1," of ",Y.length]}),e.jsxs("div",{className:"q-nav",children:[e.jsx("button",{className:"q-nav-btn",onClick:()=>i(n=>n-1),disabled:a===0,children:"← Prev"}),a<Y.length-1?e.jsx("button",{className:"q-nav-btn",onClick:()=>i(n=>n+1),children:"Next →"}):e.jsx("button",{className:"q-nav-btn primary",onClick:()=>$(!0),children:"Submit ✓"})]})]}),e.jsx("div",{style:{marginBottom:10},children:e.jsx("span",{className:"q-tag",children:V.tag})}),e.jsx("div",{className:"q-text",children:V.text})]}),e.jsxs("div",{className:"ans-card",children:[e.jsxs("div",{className:"ans-header",children:[e.jsx("span",{className:"ans-label",children:"Your Answer"}),e.jsxs("span",{className:"ans-chars",children:[(p[a]||"").length," chars"]})]}),e.jsx("textarea",{className:"ans-textarea",placeholder:"Type your answer here… Be clear and detailed.",value:p[a]||"",onChange:n=>z(n.target.value)}),e.jsxs("div",{className:"ans-footer",children:[e.jsx("span",{className:"save-pill",children:w?"✅ Saved":""}),e.jsx("button",{className:"act-btn btn-primary",onClick:O,style:{padding:"7px 16px",fontSize:12},children:"💾 Save Answer"})]})]})]}),e.jsxs("div",{className:"room-side",children:[e.jsx("div",{className:"cam-card",children:e.jsxs("div",{className:"cam-inner",children:[M?e.jsx("video",{ref:l,className:"cam-video",autoPlay:!0,muted:!0,playsInline:!0}):e.jsxs("div",{className:"cam-placeholder",children:[e.jsx("span",{className:"cam-ico",children:"📷"}),e.jsx("span",{children:"Camera not available"}),e.jsx("span",{style:{fontSize:11,color:s.red},children:"Please allow camera access"})]}),e.jsxs("div",{className:"cam-overlay",children:[e.jsx("span",{className:"cam-name",children:o.name}),e.jsx("span",{className:`cam-status ${M?"ok":"warn"}`,children:M?"● Camera On":"● No Camera"}),!W&&M&&e.jsx("span",{className:"cam-status warn",style:{marginTop:6,fontSize:11},children:"Face detection unavailable in this browser."})]})]})}),e.jsxs("div",{className:"prog-card",children:[e.jsx("div",{className:"prog-title",children:"Session Progress"}),e.jsxs("div",{className:"prog-row",children:[e.jsx("span",{className:"prog-lbl",children:"Questions Answered"}),e.jsxs("span",{className:"prog-val",style:{color:s.accent},children:[_,"/",Y.length]})]}),e.jsx("div",{className:"prog-bar-wrap",children:e.jsx("div",{className:"prog-bar-fill",style:{width:`${te}%`,background:`linear-gradient(90deg,${s.accent},#7C3AED)`}})}),e.jsxs("div",{className:"prog-row",children:[e.jsx("span",{className:"prog-lbl",children:"Time Elapsed"}),e.jsx("span",{className:"prog-val",style:{color:s.muted},children:P(b)})]}),e.jsx("div",{className:"prog-bar-wrap",children:e.jsx("div",{className:"prog-bar-fill",style:{width:`${Math.min(100,b/m*100)}%`,background:s.yellow}})})]}),e.jsxs("div",{className:"risk-card",children:[e.jsx("div",{className:"risk-title",children:"Integrity Score"}),e.jsxs("div",{className:"risk-score-row",children:[e.jsx("div",{className:`risk-score-num ${K}`,children:C}),e.jsxs("div",{children:[e.jsx("span",{className:`risk-label ${K}`,children:J}),e.jsxs("div",{style:{fontSize:11,color:s.muted,marginTop:4},children:[y.length," event",y.length!==1?"s":""," logged"]})]})]}),e.jsx("div",{className:"risk-bar-wrap",children:e.jsx("div",{className:"risk-bar-fill",style:{width:`${C}%`,background:se}})})]}),e.jsxs("div",{className:"vlog-card",children:[e.jsx("div",{className:"vlog-title",children:"⚠ Activity Log"}),e.jsx("div",{className:"vlog-list",children:y.length===0?e.jsx("div",{className:"vlog-empty",children:"✅ No violations yet"}):y.map((n,d)=>e.jsxs("div",{className:`vlog-item ${n.level}`,children:[e.jsx("span",{className:"vlog-ico",children:n.icon}),e.jsxs("div",{children:[e.jsx("div",{className:"vlog-msg",children:n.msg}),e.jsx("div",{className:"vlog-time",children:n.time})]})]},d))})]})]})]}),L&&e.jsx("div",{className:"warn-overlay",children:e.jsxs("div",{className:"warn-box",children:[e.jsx("div",{className:"warn-icon",children:L.icon}),e.jsx("div",{className:"warn-title",children:L.title}),e.jsx("div",{className:"warn-msg",children:L.msg}),e.jsx("button",{className:"warn-ok-btn",onClick:()=>j(null),children:"I Understand"})]})}),N&&e.jsx("div",{className:"end-overlay",children:e.jsxs("div",{className:"end-box",children:[e.jsx("div",{className:"end-icon",children:"🏁"}),e.jsx("div",{className:"end-title",children:"End Interview?"}),e.jsxs("div",{className:"end-msg",children:["You have answered ",e.jsx("strong",{style:{color:s.accent},children:_})," of"," ",e.jsx("strong",{children:Y.length})," questions.",_<Y.length&&" Some questions are still unanswered."," ","This action cannot be undone."]}),e.jsxs("div",{className:"end-btns",children:[e.jsx("button",{className:"end-cancel",onClick:()=>$(!1),children:"Keep Going"}),e.jsx("button",{className:"end-confirm",onClick:t,children:"Submit & Exit"})]})]})})]})}function Fe(){const[o,t]=c.useState("login"),[l,r]=c.useState(null),[a,i]=c.useState([]),p=x=>i(b=>[...b,x]);return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:be}),e.jsx("div",{className:"grid-bg"}),e.jsx("div",{className:"orb orb1"}),e.jsx("div",{className:"orb orb2"}),o==="signup"&&e.jsx(ye,{accounts:a,onDone:x=>{p(x),t("signup-success")},onGoLogin:()=>t("login")}),o==="signup-success"&&e.jsx(je,{onGoLogin:()=>t("login")}),o==="login"&&e.jsx(ke,{accounts:a,onLogin:x=>{r(x),t("home")},onGoSignup:()=>t("signup")}),o==="home"&&l&&e.jsxs("div",{className:"page",children:[e.jsx(Q,{user:l,onLogout:()=>{r(null),t("login")}}),l.role==="admin"?e.jsx(Ce,{user:l,onMonitor:()=>t("monitor"),onReports:()=>t("reports"),onManage:()=>t("candidates")}):l.role==="interviewer"?e.jsx(Se,{user:l,onMonitor:()=>t("monitor"),onReports:()=>t("reports"),onManage:()=>t("candidates")}):e.jsx($e,{user:l,onSystemCheck:()=>t("syscheck"),onEnterRoom:()=>t("room"),onReadRules:()=>t("rules")})]}),o==="rules"&&l&&e.jsx(ze,{user:l,onBack:()=>t("home"),onLogout:()=>{r(null),t("login")}}),o==="monitor"&&l&&e.jsx(Ae,{user:l,onBack:()=>t("home"),onLogout:()=>{r(null),t("login")}}),o==="reports"&&l&&e.jsx(Re,{user:l,onBack:()=>t("home"),onLogout:()=>{r(null),t("login")}}),o==="candidates"&&l&&e.jsx(Me,{user:l,onBack:()=>t("home"),onLogout:()=>{r(null),t("login")}}),o==="syscheck"&&l&&e.jsx(Te,{user:l,onBack:()=>t("home"),onProceed:()=>t("room")}),o==="room"&&l&&e.jsx(De,{user:l,onExit:()=>t("home")})]})}ce(document.getElementById("root")).render(e.jsx(c.StrictMode,{children:e.jsx(Fe,{})}));
