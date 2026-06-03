import { useState, useEffect, useRef } from "react";

// ─────────────────────────────────────────────────────────────
// THEME
// ─────────────────────────────────────────────────────────────
const t = {
  navy:       "#0A1628",
  navyLight:  "#112240",
  navyCard:   "#0D1F3C",
  accent:     "#00D4FF",
  accentGlow: "#00D4FF33",
  green:      "#00E5A0",
  red:        "#FF4D6A",
  yellow:     "#FFD166",
  text:       "#E8F0FE",
  muted:      "#8899BB",
  border:     "#1E3A5F",
};

// ─────────────────────────────────────────────────────────────
// STYLES
// ─────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: ${t.navy}; color: ${t.text}; min-height: 100vh;
  }

  /* ── BACKGROUND ── */
  .grid-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(${t.border}55 1px, transparent 1px),
      linear-gradient(90deg, ${t.border}55 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .orb {
    position: fixed; border-radius: 50%; filter: blur(90px);
    pointer-events: none; z-index: 0;
  }
  .orb1 { width:420px; height:420px; background:${t.accentGlow}; top:-120px; right:-120px; }
  .orb2 { width:320px; height:320px; background:#7C3AED1A; bottom:-60px; left:-80px; }

  /* ── AUTH ── */
  .auth-wrap {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    padding: 24px; position: relative; z-index: 1;
  }
  .auth-card {
    background: ${t.navyCard}; border: 1px solid ${t.border}; border-radius: 20px;
    width: 100%; max-width: 480px; padding: 40px 38px;
    box-shadow: 0 24px 80px #00000070; position: relative; overflow: hidden;
  }
  .auth-card::before {
    content: ''; position: absolute; inset: 0 0 auto 0; height: 3px;
    background: linear-gradient(90deg, ${t.accent}, #7C3AED, ${t.green});
  }

  /* brand */
  .brand { display:flex; align-items:center; gap:10px; margin-bottom:24px; }
  .brand-icon {
    width:38px; height:38px; border-radius:9px;
    background: linear-gradient(135deg, ${t.accent}, #7C3AED);
    display:flex; align-items:center; justify-content:center; font-size:17px;
  }
  .brand-name {
    font-family:'Syne',sans-serif; font-weight:800; font-size:19px;
    background: linear-gradient(90deg, ${t.accent}, #A78BFA);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }

  /* step bar */
  .step-bar { display:flex; align-items:flex-start; margin-bottom:26px; }
  .step-col { display:flex; flex-direction:column; align-items:center; }
  .step-circle {
    width:28px; height:28px; border-radius:50%;
    display:flex; align-items:center; justify-content:center;
    font-size:11px; font-weight:700; flex-shrink:0;
    border:2px solid ${t.border}; color:${t.muted}; background:${t.navyLight};
    transition:all .3s;
  }
  .step-circle.done  { background:${t.green};  border-color:${t.green};  color:${t.navy}; }
  .step-circle.active{ background:${t.accent}; border-color:${t.accent}; color:${t.navy}; }
  .step-lbl { font-size:9px; color:${t.muted}; margin-top:3px; white-space:nowrap; }
  .step-line { flex:1; height:2px; background:${t.border}; margin:13px 5px 0; transition:background .3s; }
  .step-line.done { background:${t.green}; }

  /* headings */
  .auth-title { font-family:'Syne',sans-serif; font-weight:700; font-size:22px; margin-bottom:3px; }
  .auth-sub   { color:${t.muted}; font-size:13px; margin-bottom:22px; line-height:1.5; }

  /* tabs */
  .tab-row {
    display:flex; background:${t.navyLight}; border-radius:10px; padding:4px; margin-bottom:18px;
  }
  .tab-btn {
    flex:1; padding:8px; border:none; border-radius:7px;
    font-family:'DM Sans',sans-serif; font-size:13px; font-weight:500;
    cursor:pointer; transition:all .2s; background:transparent; color:${t.muted};
  }
  .tab-btn.active { background:${t.accent}; color:${t.navy}; font-weight:600; }

  /* role cards */
  .role-row { display:flex; gap:8px; margin-bottom:18px; }
  .role-card {
    flex:1; padding:10px 6px; border-radius:10px; cursor:pointer;
    border:1.5px solid ${t.border}; background:transparent;
    transition:all .2s; text-align:center;
  }
  .role-card.active { border-color:${t.accent}; background:${t.accentGlow}; }
  .role-icon  { font-size:20px; margin-bottom:3px; }
  .role-label { font-size:11px; font-weight:600; color:${t.muted}; font-family:'Syne',sans-serif; }
  .role-card.active .role-label { color:${t.accent}; }

  /* fields */
  .field { margin-bottom:14px; }
  .field label {
    display:block; font-size:11px; font-weight:600; color:${t.muted};
    margin-bottom:6px; letter-spacing:.5px; text-transform:uppercase;
  }
  .field input {
    width:100%; padding:11px 13px; border-radius:9px;
    background:${t.navyLight}; border:1.5px solid ${t.border};
    color:${t.text}; font-family:'DM Sans',sans-serif; font-size:14px;
    outline:none; transition:border-color .2s;
  }
  .field input:focus { border-color:${t.accent}; }
  .field input::placeholder { color:${t.muted}; }
  .field input.err { border-color:${t.red}; }

  /* password wrapper */
  .pw-wrap { position:relative; }
  .pw-wrap input { padding-right:42px; }
  .pw-eye {
    position:absolute; right:12px; top:50%; transform:translateY(-50%);
    background:none; border:none; cursor:pointer; color:${t.muted};
    font-size:16px; padding:2px; line-height:1;
  }
  .pw-eye:hover { color:${t.accent}; }

  /* password strength */
  .pw-bars { display:flex; gap:4px; margin-top:6px; }
  .pw-bar  { flex:1; height:3px; border-radius:2px; background:${t.border}; transition:all .3s; }
  .pw-bar.w { background:${t.red}; }
  .pw-bar.m { background:${t.yellow}; }
  .pw-bar.s { background:${t.green}; }
  .pw-hint  { font-size:11px; margin-top:3px; }

  /* error + info */
  .err-msg  { font-size:11px; color:${t.red};   margin-top:4px; }
  .info-msg { font-size:11px; color:${t.green}; margin-top:4px; }

  /* otp inline row */
  .otp-inline { display:flex; gap:8px; align-items:flex-end; }
  .otp-inline .field { flex:1; margin-bottom:0; }
  .send-btn {
    padding:11px 13px; border-radius:9px; white-space:nowrap;
    background:transparent; border:1.5px solid ${t.accent};
    color:${t.accent}; font-size:12px; font-weight:600;
    cursor:pointer; transition:all .2s; font-family:'DM Sans',sans-serif; flex-shrink:0;
  }
  .send-btn:hover:not(:disabled) { background:${t.accentGlow}; }
  .send-btn:disabled { opacity:.4; cursor:not-allowed; }

  /* OTP digit boxes */
  .otp-digits { display:flex; gap:8px; justify-content:center; margin:6px 0 18px; }
  .otp-digit {
    width:44px; height:52px; border-radius:10px; text-align:center;
    background:${t.navyLight}; border:2px solid ${t.border};
    color:${t.text}; font-size:20px; font-weight:700;
    font-family:'Syne',sans-serif; outline:none; transition:all .2s;
  }
  .otp-digit:focus { border-color:${t.accent}; box-shadow:0 0 0 3px ${t.accentGlow}; }
  .otp-digit.filled { border-color:${t.green}; }

  .resend-row { text-align:center; font-size:12px; color:${t.muted}; margin-bottom:6px; }
  .resend-link { color:${t.accent}; cursor:pointer; font-weight:600; }
  .resend-link:hover { text-decoration:underline; }

  /* buttons */
  .submit-btn {
    width:100%; padding:13px; border-radius:11px; border:none;
    background: linear-gradient(90deg, ${t.accent}, #7C3AED);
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
    background:transparent; border:1.5px solid ${t.border};
    color:${t.muted}; font-family:'Syne',sans-serif; font-weight:600;
    font-size:13px; cursor:pointer; margin-top:8px; transition:all .2s;
  }
  .back-btn:hover { border-color:${t.accent}; color:${t.accent}; }

  .switch-row { text-align:center; margin-top:18px; font-size:13px; color:${t.muted}; }
  .switch-link { color:${t.accent}; cursor:pointer; font-weight:600; }
  .switch-link:hover { text-decoration:underline; }

  .forgot-link {
    display:block; text-align:right; font-size:12px;
    color:${t.muted}; cursor:pointer; margin-top:-8px; margin-bottom:14px;
  }
  .forgot-link:hover { color:${t.accent}; }

  /* success */
  .success-icon  { font-size:54px; text-align:center; margin-bottom:14px; }
  .success-title { font-family:'Syne',sans-serif; font-weight:800; font-size:21px; text-align:center; margin-bottom:6px; color:${t.green}; }
  .success-sub   { text-align:center; color:${t.muted}; font-size:13px; line-height:1.6; margin-bottom:22px; }

  /* ── NAV ── */
  .topnav {
    display:flex; align-items:center; justify-content:space-between;
    padding:14px 28px; border-bottom:1px solid ${t.border};
    background:${t.navyCard}; position:sticky; top:0; z-index:10;
  }
  .nav-brand { display:flex; align-items:center; gap:9px; }
  .nav-brand-icon {
    width:32px; height:32px; border-radius:7px;
    background:linear-gradient(135deg,${t.accent},#7C3AED);
    display:flex; align-items:center; justify-content:center; font-size:14px;
  }
  .nav-brand-name {
    font-family:'Syne',sans-serif; font-weight:800; font-size:16px;
    background:linear-gradient(90deg,${t.accent},#A78BFA);
    -webkit-background-clip:text; -webkit-text-fill-color:transparent;
  }
  .nav-right { display:flex; align-items:center; gap:12px; }
  .nav-role  { font-size:11px; font-weight:600; padding:3px 10px; border-radius:20px;
               background:${t.accentGlow}; color:${t.accent}; text-transform:uppercase; letter-spacing:.5px; }
  .nav-avatar {
    width:34px; height:34px; border-radius:50%;
    background:linear-gradient(135deg,${t.accent},#7C3AED);
    display:flex; align-items:center; justify-content:center;
    font-weight:700; font-size:13px; color:${t.navy};
  }
  .nav-name   { font-size:13px; font-weight:500; color:${t.muted}; }
  .logout-btn {
    padding:6px 13px; border-radius:7px; border:1px solid ${t.border};
    background:transparent; color:${t.muted}; font-size:12px;
    cursor:pointer; font-family:'DM Sans',sans-serif; transition:all .2s;
  }
  .logout-btn:hover { border-color:${t.red}; color:${t.red}; }

  /* ── HOME ── */
  .home-wrap { padding:30px 28px; position:relative; z-index:1; flex:1; }
  .page { min-height:100vh; display:flex; flex-direction:column; }

  .welcome-title { font-family:'Syne',sans-serif; font-weight:800; font-size:26px; margin-bottom:3px; }
  .welcome-sub   { color:${t.muted}; font-size:14px; margin-bottom:26px; }
  .hi { color:${t.accent}; }

  .stat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; margin-bottom:26px; }
  .stat-card {
    background:${t.navyCard}; border:1px solid ${t.border};
    border-radius:13px; padding:18px;
  }
  .stat-lbl { font-size:11px; color:${t.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:6px; }
  .stat-val { font-family:'Syne',sans-serif; font-weight:800; font-size:26px; }
  .c-blue   { color:${t.accent}; }
  .c-green  { color:${t.green}; }
  .c-red    { color:${t.red}; }
  .c-yellow { color:${t.yellow}; }

  .sec-title { font-family:'Syne',sans-serif; font-weight:700; font-size:16px; margin-bottom:14px; }

  .act-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:14px; margin-bottom:26px; }
  .act-card {
    background:${t.navyCard}; border:1px solid ${t.border};
    border-radius:14px; padding:22px; cursor:pointer; transition:all .25s;
  }
  .act-card:hover { border-color:${t.accent}; transform:translateY(-2px); box-shadow:0 8px 28px #00D4FF15; }
  .act-card.hl    { border-color:${t.accent}; background:linear-gradient(135deg,${t.navyCard},#00D4FF08); }
  .act-ico  { font-size:30px; margin-bottom:12px; }
  .act-title{ font-family:'Syne',sans-serif; font-weight:700; font-size:15px; margin-bottom:5px; }
  .act-desc { font-size:12px; color:${t.muted}; line-height:1.5; margin-bottom:14px; }
  .act-btn  {
    display:inline-flex; align-items:center; gap:5px;
    padding:8px 16px; border-radius:7px; font-size:12px;
    font-weight:600; font-family:'Syne',sans-serif; cursor:pointer; border:none; transition:all .2s;
  }
  .btn-primary { background:linear-gradient(90deg,${t.accent},#7C3AED); color:#fff; }
  .btn-green   { background:${t.green}22; border:1.5px solid ${t.green}; color:${t.green}; }
  .btn-outline { background:transparent; border:1.5px solid ${t.border}; color:${t.muted}; }
  .btn-outline:hover { border-color:${t.accent}; color:${t.accent}; }

  .two-col { display:grid; grid-template-columns:1fr 1fr; gap:18px; }
  .panel   { background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px; padding:22px; }

  .row-item {
    display:flex; align-items:center; justify-content:space-between;
    padding:12px 0; border-bottom:1px solid ${t.border};
  }
  .row-item:last-child { border-bottom:none; }
  .row-left { display:flex; align-items:center; gap:12px; }
  .dot  { width:9px; height:9px; border-radius:50%; flex-shrink:0; }
  .row-name { font-weight:600; font-size:13px; }
  .row-time { font-size:11px; color:${t.muted}; margin-top:1px; }
  .badge {
    padding:3px 9px; border-radius:20px; font-size:10px; font-weight:600;
  }
  .bg-green  { background:${t.green}22;  color:${t.green}; }
  .bg-yellow { background:${t.yellow}22; color:${t.yellow}; }
  .bg-blue   { background:${t.accent}22; color:${t.accent}; }
  .bg-red    { background:${t.red}22;    color:${t.red}; }

  .check-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
  .check-item {
    display:flex; align-items:center; gap:9px;
    background:${t.navyLight}; border-radius:9px; padding:11px 12px;
  }
  .chk-ico { font-size:16px; }
  .chk-lbl { font-size:12px; font-weight:500; }
  .chk-st  { font-size:11px; margin-left:auto; font-weight:600; }
  .chk-ok  { color:${t.green}; }
  .chk-warn{ color:${t.yellow}; }

  .alert-item {
    display:flex; align-items:flex-start; gap:10px;
    padding:10px 0; border-bottom:1px solid ${t.border};
  }
  .alert-item:last-child { border-bottom:none; }
  .adot { width:7px; height:7px; border-radius:50%; margin-top:5px; flex-shrink:0; }
  .adot.red    { background:${t.red};    box-shadow:0 0 6px ${t.red}; }
  .adot.yellow { background:${t.yellow}; }
  .alert-msg  { font-size:12px; line-height:1.5; }
  .alert-time { font-size:10px; color:${t.muted}; margin-top:2px; }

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
    background:none; border:none; color:${t.muted}; font-size:13px;
    font-weight:600; cursor:pointer; margin-bottom:14px;
    font-family:'DM Sans',sans-serif; padding:0; transition:color .2s;
  }
  .sc-back:hover { color:${t.accent}; }
  .sc-title { font-family:'Syne',sans-serif; font-weight:800; font-size:26px; margin-bottom:4px; }
  .sc-sub   { color:${t.muted}; font-size:14px; }

  /* Overall progress bar */
  .sc-progress-wrap {
    background:${t.navyCard}; border:1px solid ${t.border};
    border-radius:14px; padding:18px 22px; margin-bottom:24px;
    display:flex; align-items:center; gap:18px;
  }
  .sc-progress-info { flex:1; }
  .sc-progress-title { font-family:'Syne',sans-serif; font-weight:700; font-size:14px; margin-bottom:6px; }
  .sc-progress-bar-wrap { height:8px; background:${t.border}; border-radius:4px; }
  .sc-progress-bar { height:100%; border-radius:4px; transition:width .5s, background .5s; }
  .sc-progress-count { font-family:'Syne',sans-serif; font-weight:800; font-size:22px; color:${t.accent}; white-space:nowrap; }

  /* Check cards grid */
  .sc-grid {
    display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px;
  }

  /* Individual check card */
  .sc-card {
    background:${t.navyCard}; border:2px solid ${t.border};
    border-radius:16px; padding:22px; transition:all .3s;
    position:relative; overflow:hidden;
  }
  .sc-card.checking { border-color:${t.accent}44; box-shadow:0 0 20px ${t.accentGlow}; }
  .sc-card.pass     { border-color:${t.green};  background:linear-gradient(135deg,${t.navyCard},#00E5A008); }
  .sc-card.fail     { border-color:${t.red};    background:linear-gradient(135deg,${t.navyCard},#FF4D6A08); }
  .sc-card.idle     { border-color:${t.border}; }

  .sc-card-top { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:14px; }
  .sc-card-ico {
    width:46px; height:46px; border-radius:12px; font-size:22px;
    display:flex; align-items:center; justify-content:center;
    background:${t.navyLight};
  }
  .sc-card-ico.checking { background:${t.accentGlow}; }
  .sc-card-ico.pass     { background:${t.green}22; }
  .sc-card-ico.fail     { background:${t.red}22; }

  /* Status badge on card */
  .sc-status {
    display:flex; align-items:center; gap:5px;
    padding:4px 10px; border-radius:20px; font-size:11px; font-weight:700;
  }
  .sc-status.idle     { background:${t.navyLight}; color:${t.muted}; }
  .sc-status.checking { background:${t.accentGlow}; color:${t.accent}; }
  .sc-status.pass     { background:${t.green}22; color:${t.green}; }
  .sc-status.fail     { background:${t.red}22; color:${t.red}; }

  .sc-status-dot {
    width:6px; height:6px; border-radius:50%; flex-shrink:0;
  }
  .sc-status-dot.idle     { background:${t.muted}; }
  .sc-status-dot.checking { background:${t.accent}; animation:pulse 1s infinite; }
  .sc-status-dot.pass     { background:${t.green}; }
  .sc-status-dot.fail     { background:${t.red}; }

  .sc-card-name { font-family:'Syne',sans-serif; font-weight:700; font-size:15px; margin-bottom:4px; }
  .sc-card-desc { font-size:12px; color:${t.muted}; line-height:1.5; margin-bottom:14px; }
  .sc-card-result {
    font-size:12px; font-weight:600; min-height:18px;
    transition:all .3s;
  }
  .sc-card-result.pass { color:${t.green}; }
  .sc-card-result.fail { color:${t.red}; }
  .sc-card-result.checking { color:${t.accent}; }

  /* Spinner inside card */
  .sc-spin {
    width:14px; height:14px; border:2px solid ${t.accent}44;
    border-top-color:${t.accent}; border-radius:50%;
    animation:spin .7s linear infinite; display:inline-block; vertical-align:middle;
    margin-right:6px;
  }

  /* Run/Retry button inside card */
  .sc-run-btn {
    margin-top:12px; padding:7px 16px; border-radius:8px;
    border:1.5px solid ${t.border}; background:transparent;
    color:${t.muted}; font-size:12px; font-weight:600;
    font-family:'DM Sans',sans-serif; cursor:pointer; transition:all .2s;
  }
  .sc-run-btn:hover { border-color:${t.accent}; color:${t.accent}; }
  .sc-run-btn.retry { border-color:${t.red}; color:${t.red}; }
  .sc-run-btn.retry:hover { background:${t.red}22; }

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
    color:${t.muted}; font-size:12px; text-align:center; padding:12px;
  }

  /* Mic volume bar */
  .sc-mic-bars {
    display:flex; align-items:flex-end; gap:3px; height:32px; margin-top:12px;
  }
  .sc-mic-bar {
    flex:1; border-radius:2px; background:${t.border};
    transition:height .1s, background .1s; min-height:4px;
  }
  .sc-mic-bar.active { background:${t.green}; }

  /* Speed display */
  .sc-speed {
    font-family:'Syne',sans-serif; font-weight:800; font-size:22px;
    color:${t.accent}; margin-top:8px;
  }
  .sc-speed-label { font-size:11px; color:${t.muted}; margin-top:2px; }

  /* Bottom action bar */
  .sc-actions {
    background:${t.navyCard}; border:1px solid ${t.border};
    border-radius:16px; padding:20px 24px;
    display:flex; align-items:center; justify-content:space-between; gap:16px;
  }
  .sc-actions-left { display:flex; flex-direction:column; gap:3px; }
  .sc-actions-title { font-family:'Syne',sans-serif; font-weight:700; font-size:14px; }
  .sc-actions-sub   { font-size:12px; color:${t.muted}; }
  .sc-proceed-btn {
    padding:12px 28px; border-radius:11px; border:none;
    background:linear-gradient(90deg,${t.accent},#7C3AED);
    color:#fff; font-family:'Syne',sans-serif; font-weight:700;
    font-size:14px; cursor:pointer; transition:opacity .2s; white-space:nowrap;
  }
  .sc-proceed-btn:disabled { opacity:.4; cursor:not-allowed; }
  .sc-proceed-btn:not(:disabled):hover { opacity:.88; }

  .sc-run-all-btn {
    padding:12px 22px; border-radius:11px;
    border:1.5px solid ${t.accent}; background:transparent;
    color:${t.accent}; font-family:'Syne',sans-serif; font-weight:700;
    font-size:13px; cursor:pointer; transition:all .2s; white-space:nowrap;
  }
  .sc-run-all-btn:hover { background:${t.accentGlow}; }

  /* Permission guide overlay */
  .perm-overlay {
    position:fixed; inset:0; background:#00000090; z-index:200;
    display:flex; align-items:center; justify-content:center; padding:24px;
    animation:fadeIn .2s ease;
  }
  .perm-box {
    background:${t.navyCard}; border:1px solid ${t.border};
    border-radius:18px; padding:30px 28px; max-width:420px; width:100%;
    box-shadow:0 24px 60px #00000060;
  }
  .perm-icon    { font-size:40px; text-align:center; margin-bottom:10px; }
  .perm-title   { font-family:'Syne',sans-serif; font-weight:800; font-size:18px; text-align:center; margin-bottom:4px; }
  .perm-browser { font-size:12px; color:${t.accent}; text-align:center; margin-bottom:18px; font-weight:600; }
  .perm-steps   { display:flex; flex-direction:column; gap:10px; margin-bottom:16px; }
  .perm-step    { display:flex; align-items:flex-start; gap:10px; }
  .perm-step-num {
    width:22px; height:22px; border-radius:50%; background:${t.accent};
    color:${t.navy}; font-size:11px; font-weight:800;
    display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px;
  }
  .perm-step-txt { font-size:13px; line-height:1.5; }
  .perm-note {
    background:${t.navyLight}; border-radius:10px; padding:12px 14px;
    font-size:12px; color:${t.muted}; line-height:1.5;
    border-left:3px solid ${t.accent};
  }
  .perm-close-btn {
    flex:1; padding:10px; border-radius:9px; border:none;
    background:linear-gradient(90deg,${t.accent},#7C3AED);
    color:#fff; font-family:'Syne',sans-serif; font-weight:700;
    font-size:13px; cursor:pointer;
  }
  .perm-refresh-btn {
    flex:1; padding:10px; border-radius:9px;
    border:1.5px solid ${t.border}; background:transparent;
    color:${t.muted}; font-family:'Syne',sans-serif; font-weight:600;
    font-size:13px; cursor:pointer; transition:all .2s;
  }
  .perm-refresh-btn:hover { border-color:${t.accent}; color:${t.accent}; }

  /* Permission banner */
  .sc-perm-banner {
    display:flex; align-items:flex-start; gap:12px;
    background:${t.accent}11; border:1px solid ${t.accent}44;
    border-radius:12px; padding:14px 16px; margin-bottom:20px;
  }

  /* Fix button on failed card */
  .sc-fix-btn {
    padding:7px 14px; border-radius:8px;
    border:1.5px solid ${t.yellow}; background:${t.yellow}11;
    color:${t.yellow}; font-size:12px; font-weight:600;
    font-family:'DM Sans',sans-serif; cursor:pointer; transition:all .2s;
  }
  .sc-fix-btn:hover { background:${t.yellow}22; }

  /* Screen share tip */
  .sc-screen-tip {
    margin-top:10px; padding:10px 12px; border-radius:8px;
    background:${t.yellow}11; border:1px solid ${t.yellow}44;
    font-size:12px; color:${t.yellow}; line-height:1.5;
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
    padding:12px 24px; background:${t.navyCard}; border-bottom:1px solid ${t.border};
    position:sticky; top:0; z-index:20; flex-wrap:wrap; gap:10px;
  }
  .room-bar-left  { display:flex; align-items:center; gap:14px; }
  .room-bar-right { display:flex; align-items:center; gap:10px; }

  .room-title { font-family:'Syne',sans-serif; font-weight:700; font-size:15px; }
  .room-sub   { font-size:11px; color:${t.muted}; margin-top:1px; }

  /* Live indicator */
  .live-pill {
    display:flex; align-items:center; gap:6px;
    background:${t.red}22; border:1px solid ${t.red}44;
    border-radius:20px; padding:4px 10px; font-size:11px; font-weight:700; color:${t.red};
  }
  .live-dot {
    width:7px; height:7px; border-radius:50%; background:${t.red};
    animation: pulse 1.2s ease-in-out infinite;
  }
  @keyframes pulse { 0%,100%{opacity:1; transform:scale(1);} 50%{opacity:.5; transform:scale(.8);} }

  /* Timer */
  .timer-box {
    font-family:'Syne',sans-serif; font-weight:800; font-size:18px;
    color:${t.accent}; letter-spacing:1px; min-width:70px; text-align:center;
  }
  .timer-box.warn { color:${t.yellow}; }
  .timer-box.danger { color:${t.red}; animation:pulse 1s infinite; }

  /* Violation counter */
  .viol-pill {
    display:flex; align-items:center; gap:6px; padding:5px 12px;
    border-radius:20px; font-size:12px; font-weight:700;
    border:1px solid ${t.border}; background:${t.navyLight};
    color:${t.muted}; transition:all .3s;
  }
  .viol-pill.has-viol { background:${t.red}22; border-color:${t.red}55; color:${t.red}; }

  /* End button */
  .end-btn {
    padding:7px 16px; border-radius:8px; border:1.5px solid ${t.red};
    background:transparent; color:${t.red}; font-size:12px; font-weight:700;
    font-family:'Syne',sans-serif; cursor:pointer; transition:all .2s;
  }
  .end-btn:hover { background:${t.red}; color:#fff; }

  /* Main room layout */
  .room-body {
    display:grid; grid-template-columns:1fr 340px;
    gap:16px; padding:16px 20px; flex:1; position:relative; z-index:1;
  }

  /* Left: question + answer */
  .room-main { display:flex; flex-direction:column; gap:14px; }

  /* Question card */
  .q-card {
    background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px; padding:22px;
    position:relative; overflow:hidden;
  }
  .q-card::before {
    content:''; position:absolute; top:0; left:0; right:0; height:3px;
    background:linear-gradient(90deg,${t.accent},#7C3AED);
  }
  .q-header {
    display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;
  }
  .q-num {
    font-size:11px; font-weight:700; color:${t.accent}; text-transform:uppercase;
    letter-spacing:1px; background:${t.accentGlow}; padding:3px 10px; border-radius:20px;
  }
  .q-nav { display:flex; gap:8px; }
  .q-nav-btn {
    padding:5px 12px; border-radius:7px; border:1.5px solid ${t.border};
    background:transparent; color:${t.muted}; font-size:12px; font-weight:600;
    cursor:pointer; font-family:'DM Sans',sans-serif; transition:all .2s;
  }
  .q-nav-btn:hover:not(:disabled) { border-color:${t.accent}; color:${t.accent}; }
  .q-nav-btn:disabled { opacity:.3; cursor:not-allowed; }
  .q-nav-btn.primary { background:linear-gradient(90deg,${t.accent},#7C3AED); border:none; color:#fff; }

  .q-text {
    font-size:15px; line-height:1.7; font-weight:500; margin-bottom:6px;
  }
  .q-tag {
    display:inline-block; font-size:10px; font-weight:600; padding:2px 8px;
    border-radius:10px; background:${t.navyLight}; color:${t.muted};
    text-transform:uppercase; letter-spacing:.5px; margin-right:6px;
  }

  /* Answer box */
  .ans-card {
    background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px;
    padding:18px; display:flex; flex-direction:column; flex:1;
  }
  .ans-header { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
  .ans-label { font-size:12px; font-weight:700; color:${t.muted}; text-transform:uppercase; letter-spacing:.5px; }
  .ans-chars { font-size:11px; color:${t.muted}; }
  .ans-textarea {
    flex:1; min-height:160px; width:100%; padding:14px;
    background:${t.navyLight}; border:1.5px solid ${t.border};
    border-radius:10px; color:${t.text}; font-family:'DM Sans',sans-serif;
    font-size:14px; line-height:1.7; resize:vertical; outline:none;
    transition:border-color .2s;
  }
  .ans-textarea:focus { border-color:${t.accent}; }
  .ans-textarea::placeholder { color:${t.muted}; }
  .ans-footer { display:flex; justify-content:space-between; align-items:center; margin-top:10px; }
  .save-pill {
    font-size:11px; color:${t.green};
    display:flex; align-items:center; gap:4px;
  }

  /* Right sidebar */
  .room-side { display:flex; flex-direction:column; gap:14px; }

  /* Webcam card */
  .cam-card {
    background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px;
    overflow:hidden; position:relative;
  }
  .cam-inner {
    width:100%; aspect-ratio:4/3; background:#000;
    display:flex; align-items:center; justify-content:center;
    position:relative; overflow:hidden;
  }
  .cam-placeholder {
    display:flex; flex-direction:column; align-items:center; gap:8px;
    color:${t.muted}; font-size:13px;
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
  .cam-status.ok   { background:${t.green}33; color:${t.green}; }
  .cam-status.warn { background:${t.red}33;   color:${t.red};   }

  /* Progress card */
  .prog-card {
    background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px; padding:16px;
  }
  .prog-title { font-size:12px; font-weight:700; color:${t.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:12px; }
  .prog-row { display:flex; justify-content:space-between; align-items:center; margin-bottom:6px; }
  .prog-lbl { font-size:12px; color:${t.muted}; }
  .prog-val { font-size:12px; font-weight:700; }
  .prog-bar-wrap { height:5px; background:${t.border}; border-radius:3px; margin-bottom:14px; }
  .prog-bar-fill { height:100%; border-radius:3px; transition:width .5s; }

  /* Violation log */
  .vlog-card {
    background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px; padding:16px;
    flex:1; overflow:hidden; display:flex; flex-direction:column;
  }
  .vlog-title { font-size:12px; font-weight:700; color:${t.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; }
  .vlog-list { overflow-y:auto; flex:1; max-height:200px; display:flex; flex-direction:column; gap:8px; }
  .vlog-item {
    display:flex; align-items:flex-start; gap:8px;
    background:${t.navyLight}; border-radius:8px; padding:8px 10px;
    border-left:3px solid transparent; animation:slideIn .3s ease;
  }
  .vlog-item.red    { border-color:${t.red};    }
  .vlog-item.yellow { border-color:${t.yellow}; }
  @keyframes slideIn { from{opacity:0;transform:translateY(-6px);} to{opacity:1;transform:none;} }
  .vlog-ico  { font-size:14px; flex-shrink:0; }
  .vlog-msg  { font-size:11px; line-height:1.4; }
  .vlog-time { font-size:10px; color:${t.muted}; margin-top:1px; }
  .vlog-empty { font-size:12px; color:${t.muted}; text-align:center; padding:20px 0; }

  /* Risk score */
  .risk-card {
    background:${t.navyCard}; border:1px solid ${t.border}; border-radius:14px; padding:16px;
  }
  .risk-title { font-size:12px; font-weight:700; color:${t.muted}; text-transform:uppercase; letter-spacing:.5px; margin-bottom:10px; }
  .risk-score-row { display:flex; align-items:center; gap:12px; margin-bottom:10px; }
  .risk-score-num {
    font-family:'Syne',sans-serif; font-weight:800; font-size:36px; min-width:64px;
  }
  .risk-score-num.low  { color:${t.green}; }
  .risk-score-num.med  { color:${t.yellow}; }
  .risk-score-num.high { color:${t.red}; }
  .risk-label { font-size:12px; font-weight:600; padding:3px 10px; border-radius:20px; }
  .risk-label.low  { background:${t.green}22;  color:${t.green}; }
  .risk-label.med  { background:${t.yellow}22; color:${t.yellow}; }
  .risk-label.high { background:${t.red}22;    color:${t.red}; }
  .risk-bar-wrap { height:8px; background:${t.border}; border-radius:4px; }
  .risk-bar-fill { height:100%; border-radius:4px; transition:width .6s, background .6s; }

  /* Warning overlay popup */
  .warn-overlay {
    position:fixed; inset:0; background:#00000088; z-index:100;
    display:flex; align-items:center; justify-content:center; padding:24px;
    animation:fadeIn .2s ease;
  }
  @keyframes fadeIn { from{opacity:0;} to{opacity:1;} }
  .warn-box {
    background:${t.navyCard}; border:2px solid ${t.red};
    border-radius:18px; padding:32px 28px; max-width:400px; width:100%;
    text-align:center; box-shadow:0 0 40px ${t.red}44;
    animation:scaleIn .2s ease;
  }
  @keyframes scaleIn { from{transform:scale(.92);} to{transform:scale(1);} }
  .warn-icon  { font-size:48px; margin-bottom:12px; }
  .warn-title { font-family:'Syne',sans-serif; font-weight:800; font-size:20px; color:${t.red}; margin-bottom:8px; }
  .warn-msg   { font-size:13px; color:${t.muted}; line-height:1.6; margin-bottom:20px; }
  .warn-ok-btn {
    padding:11px 28px; border-radius:10px; border:none;
    background:${t.red}; color:#fff; font-family:'Syne',sans-serif;
    font-weight:700; font-size:14px; cursor:pointer; transition:opacity .2s;
  }
  .warn-ok-btn:hover { opacity:.85; }

  /* End confirm overlay */
  .end-overlay {
    position:fixed; inset:0; background:#00000088; z-index:100;
    display:flex; align-items:center; justify-content:center; padding:24px;
  }
  .end-box {
    background:${t.navyCard}; border:1px solid ${t.border};
    border-radius:18px; padding:32px 28px; max-width:380px; width:100%; text-align:center;
  }
  .end-icon  { font-size:48px; margin-bottom:12px; }
  .end-title { font-family:'Syne',sans-serif; font-weight:800; font-size:20px; margin-bottom:8px; }
  .end-msg   { font-size:13px; color:${t.muted}; line-height:1.6; margin-bottom:22px; }
  .end-btns  { display:flex; gap:10px; }
  .end-cancel {
    flex:1; padding:11px; border-radius:10px; background:transparent;
    border:1.5px solid ${t.border}; color:${t.muted}; font-family:'Syne',sans-serif;
    font-weight:600; font-size:13px; cursor:pointer; transition:all .2s;
  }
  .end-cancel:hover { border-color:${t.accent}; color:${t.accent}; }
  .end-confirm {
    flex:1; padding:11px; border-radius:10px; border:none;
    background:linear-gradient(90deg,${t.red},#C0392B); color:#fff;
    font-family:'Syne',sans-serif; font-weight:700; font-size:13px; cursor:pointer;
  }

  @media(max-width:900px){
    .room-body { grid-template-columns:1fr; }
    .room-side { flex-direction:row; flex-wrap:wrap; }
    .cam-card, .prog-card, .risk-card, .vlog-card { flex:1; min-width:240px; }
  }
`;

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function pwStrength(pw) {
  if (!pw) return { score: 0, label: "", color: "" };
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { label: "", color: "" },
    { label: "Weak — add numbers & symbols", color: t.red },
    { label: "Medium — add a symbol like !@#", color: t.yellow },
    { label: "Strong password ✓", color: t.green },
  ];
  return { score: s, ...map[s] };
}

// ─────────────────────────────────────────────────────────────
// OTP DIGIT INPUT
// ─────────────────────────────────────────────────────────────
function OtpBoxes({ value, onChange }) {
  const len = 6;
  const refs = useRef([]);
  const digits = value.padEnd(len, " ").slice(0, len).split("");

  const update = (arr) => onChange(arr.join("").trimEnd());

  const onInput = (i, e) => {
    const ch = e.target.value.replace(/\D/g, "").slice(-1);
    const arr = digits.slice();
    arr[i] = ch || " ";
    update(arr);
    if (ch && i < len - 1) refs.current[i + 1]?.focus();
  };

  const onKeyDown = (i, e) => {
    if (e.key === "Backspace") {
      const arr = digits.slice();
      if (arr[i].trim()) { arr[i] = " "; update(arr); }
      else if (i > 0)    { arr[i - 1] = " "; update(arr); refs.current[i - 1]?.focus(); }
    }
  };

  const onPaste = (e) => {
    const paste = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, len);
    if (paste) { onChange(paste); refs.current[Math.min(paste.length, len - 1)]?.focus(); }
    e.preventDefault();
  };

  return (
    <div className="otp-digits" onPaste={onPaste}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          className={`otp-digit${d.trim() ? " filled" : ""}`}
          type="text" inputMode="numeric" maxLength={1}
          value={d.trim()}
          onChange={() => {}}
          onInput={(e) => onInput(i, e)}
          onKeyDown={(e) => onKeyDown(i, e)}
        />
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// STEP BAR
// ─────────────────────────────────────────────────────────────
function StepBar({ step, labels }) {
  return (
    <div className="step-bar">
      {labels.map((lbl, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start", flex: i < labels.length - 1 ? 1 : "0 0 auto" }}>
          <div className="step-col">
            <div className={`step-circle${i < step ? " done" : i === step ? " active" : ""}`}>
              {i < step ? "✓" : i + 1}
            </div>
            <div className="step-lbl">{lbl}</div>
          </div>
          {i < labels.length - 1 && <div className={`step-line${i < step ? " done" : ""}`} />}
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// PASSWORD FIELD (with show/hide)
// ─────────────────────────────────────────────────────────────
function PwField({ label, value, onChange, placeholder, error, showStrength }) {
  const [show, setShow] = useState(false);
  const pw = pwStrength(value);
  const bars = ["w", "m", "s"];

  return (
    <div className="field">
      <label>{label}</label>
      <div className="pw-wrap">
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={error ? "err" : ""}
        />
        <button type="button" className="pw-eye" onClick={() => setShow(!show)}>
          {show ? "🙈" : "👁"}
        </button>
      </div>
      {showStrength && value && (
        <>
          <div className="pw-bars">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`pw-bar${i < pw.score ? " " + bars[Math.min(pw.score - 1, 2)] : ""}`} />
            ))}
          </div>
          <div className="pw-hint" style={{ color: pw.color }}>{pw.label}</div>
        </>
      )}
      {error && <div className="err-msg">⚠ {error}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SIGNUP PAGE
// ─────────────────────────────────────────────────────────────
function SignupPage({ onDone, onGoLogin, accounts }) {
  const [step,    setStep]    = useState(0);
  const [method,  setMethod]  = useState("email");
  const [role,    setRole]    = useState("candidate");
  const [name,    setName]    = useState("");
  const [email,   setEmail]   = useState("");
  const [mobile,  setMobile]  = useState("");
  const [otp,     setOtp]     = useState("");
  const [pw,      setPw]      = useState("");
  const [cpw,     setCpw]     = useState("");
  const [errors,  setErrors]  = useState({});
  const [timer,   setTimer]   = useState(0);
  const [loading, setLoading] = useState(false);

  // clear method-specific errors when switching
  const switchMethod = (m) => { setMethod(m); setErrors({}); };

  useEffect(() => {
    if (timer <= 0) return;
    const id = setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const sendCode = () => { setTimer(30); setOtp(""); };

  // ── Step 0 ──
  const goStep1 = () => {
    const e = {};
    if (!name.trim())                                                   e.name   = "Full name is required";
    if (method === "email" && !email.includes("@"))                     e.email  = "Enter a valid email address";
    if (method === "mobile" && mobile.replace(/\D/g,"").length < 10)   e.mobile = "Enter a valid 10-digit mobile number";

    // Check if account already exists
    if (method === "email" && accounts.some(a => a.email === email.toLowerCase().trim())) {
      e.email = "An account with this email already exists. Please sign in.";
    }
    if (method === "mobile" && accounts.some(a => a.mobile === mobile.trim())) {
      e.mobile = "An account with this mobile already exists. Please sign in.";
    }

    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    sendCode();
    setStep(1);
  };

  // ── Step 1 ──
  const goStep2 = () => {
    if (otp.trim().length < 6) { setErrors({ otp: "Enter all 6 digits" }); return; }
    setErrors({});
    setStep(2);
  };

  // ── Step 2 ──
  const finish = () => {
    const e = {};
    if (pw.length < 8)   e.pw  = "Password must be at least 8 characters";
    if (pw !== cpw)      e.cpw = "Passwords do not match";
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    // Build the account object and save it
    const newAccount = {
      name:     name.trim(),
      role,
      email:    method === "email"  ? email.toLowerCase().trim() : "",
      mobile:   method === "mobile" ? mobile.trim()              : "",
      password: pw,
      method,
    };
    setTimeout(() => { setLoading(false); onDone(newAccount); }, 1200);
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand">
          <div className="brand-icon">🛡</div>
          <span className="brand-name">IntegriWatch</span>
        </div>

        <StepBar step={step} labels={["Your Details", "Verify", "Password"]} />

        {/* ── STEP 0 ── */}
        {step === 0 && <>
          <div className="auth-title">Create Account</div>
          <div className="auth-sub">Choose your role and fill in your details</div>

          <div className="role-row">
            {[["candidate","🎓","Candidate"],["interviewer","💼","Interviewer"],["admin","⚙️","Admin"]].map(([id,icon,lbl])=>(
              <div key={id} className={`role-card${role===id?" active":""}`} onClick={()=>setRole(id)}>
                <div className="role-icon">{icon}</div>
                <div className="role-label">{lbl}</div>
              </div>
            ))}
          </div>

          <div className="field">
            <label>Full Name</label>
            <input type="text" placeholder="e.g. Ravindra Kumar"
              value={name} onChange={e=>setName(e.target.value)}
              className={errors.name?"err":""} />
            {errors.name && <div className="err-msg">⚠ {errors.name}</div>}
          </div>

          <div className="tab-row">
            <button className={`tab-btn${method==="email"?" active":""}`} onClick={()=>switchMethod("email")}>📧 Email</button>
            <button className={`tab-btn${method==="mobile"?" active":""}`} onClick={()=>switchMethod("mobile")}>📱 Mobile</button>
          </div>

          {method==="email" ? (
            <div className="field">
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com"
                value={email} onChange={e=>setEmail(e.target.value)}
                className={errors.email?"err":""} />
              {errors.email && <div className="err-msg">⚠ {errors.email}</div>}
            </div>
          ) : (
            <div className="field">
              <label>Mobile Number</label>
              <input type="tel" placeholder="+91 9876543210"
                value={mobile} onChange={e=>setMobile(e.target.value)}
                className={errors.mobile?"err":""} />
              {errors.mobile && <div className="err-msg">⚠ {errors.mobile}</div>}
            </div>
          )}

          <button className="submit-btn" onClick={goStep1}>
            Send Verification Code →
          </button>
          <div className="switch-row">
            Already have an account? <span className="switch-link" onClick={onGoLogin}>Sign In</span>
          </div>
        </>}

        {/* ── STEP 1 ── */}
        {step === 1 && <>
          <div className="auth-title">Verify {method==="email"?"Email":"Mobile"}</div>
          <div className="auth-sub">
            A 6-digit code was sent to{" "}
            <strong style={{color:t.accent}}>{method==="email"?email:mobile}</strong>.
            {" "}Enter it below to continue.
          </div>

          <OtpBoxes value={otp} onChange={setOtp} />
          {errors.otp && <div className="err-msg" style={{textAlign:"center",marginBottom:10}}>⚠ {errors.otp}</div>}

          <div className="resend-row">
            {timer > 0
              ? <>Resend in <strong style={{color:t.accent}}>{timer}s</strong></>
              : <>Didn't receive it? <span className="resend-link" onClick={sendCode}>Resend Code</span></>}
          </div>

          <button className="submit-btn" onClick={goStep2} disabled={otp.trim().length<6}>
            Verify & Continue →
          </button>
          <button className="back-btn" onClick={()=>setStep(0)}>← Back</button>
        </>}

        {/* ── STEP 2 ── */}
        {step === 2 && <>
          <div className="auth-title">Set Your Password</div>
          <div className="auth-sub">Choose a strong password to protect your account</div>

          <PwField
            label="Password" value={pw} onChange={setPw}
            placeholder="Min 8 characters" error={errors.pw} showStrength
          />
          <PwField
            label="Confirm Password" value={cpw} onChange={setCpw}
            placeholder="Re-enter your password" error={errors.cpw}
          />
          {pw && cpw && pw===cpw && !errors.cpw &&
            <div className="info-msg" style={{marginBottom:8}}>✓ Passwords match</div>}

          <button className="submit-btn" onClick={finish} disabled={loading}>
            {loading ? <><div className="spin"/>&nbsp;Creating Account…</> : "Create Account ✓"}
          </button>
          <button className="back-btn" onClick={()=>setStep(1)}>← Back</button>
        </>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SIGNUP SUCCESS
// ─────────────────────────────────────────────────────────────
function SignupSuccess({ onGoLogin }) {
  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand"><div className="brand-icon">🛡</div><span className="brand-name">IntegriWatch</span></div>
        <div className="success-icon">🎉</div>
        <div className="success-title">Account Created!</div>
        <div className="success-sub">
          Welcome to IntegriWatch.<br/>Your account is ready — sign in to access your dashboard.
        </div>
        <button className="submit-btn" onClick={onGoLogin}>Go to Sign In →</button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// FIXED CREDENTIALS  (Admin & Interviewer — no signup needed)
// In a real app these would come from your backend/database.
// ─────────────────────────────────────────────────────────────
const SYSTEM_ACCOUNTS = [
  { role: "admin",       name: "Admin",           email: "admin@integriwatch.com",       password: "Admin@123"       },
  { role: "interviewer", name: "Interviewer",      email: "interviewer@integriwatch.com", password: "Interview@123"   },
];

// ─────────────────────────────────────────────────────────────
// LOGIN PAGE
// ─────────────────────────────────────────────────────────────
function LoginPage({ onLogin, onGoSignup, accounts }) {
  const [role,    setRole]    = useState("candidate");
  const [method,  setMethod]  = useState("email");   // only for candidate
  const [email,   setEmail]   = useState("");
  const [mobile,  setMobile]  = useState("");
  const [pw,      setPw]      = useState("");
  const [otp,     setOtp]     = useState("");
  const [sent,    setSent]    = useState(false);
  const [timer,   setTimer]   = useState(0);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);

  // Reset fields when role changes
  const switchRole = (r) => {
    setRole(r); setErrors({});
    setEmail(""); setMobile(""); setPw(""); setOtp(""); setSent(false); setTimer(0);
    setMethod("email");
  };

  // Reset fields when candidate switches method
  const switchMethod = (m) => {
    setMethod(m); setErrors({});
    setEmail(""); setMobile(""); setPw(""); setOtp(""); setSent(false);
  };

  useEffect(() => {
    if (timer <= 0) return;
    const id = setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(id);
  }, [timer]);

  const sendOtp = () => {
    if (mobile.replace(/\D/g,"").length < 10) {
      setErrors({ mobile: "Enter a valid 10-digit number" }); return;
    }
    setErrors({});
    setSent(true); setOtp(""); setTimer(30);
  };

  const handleLogin = () => {
    // ── Admin / Interviewer: fixed credentials, email only ──
    if (role === "admin" || role === "interviewer") {
      const e = {};
      if (!email.includes("@")) { e.email = "Enter a valid email address"; setErrors(e); return; }
      if (!pw)                  { e.pw    = "Password is required";         setErrors(e); return; }

      const match = SYSTEM_ACCOUNTS.find(
        a => a.role === role && a.email === email.toLowerCase().trim()
      );
      if (!match) {
        e.email = `No ${role} account found with this email.`;
        setErrors(e); return;
      }
      if (match.password !== pw) {
        e.pw = "Incorrect password. Please try again.";
        setErrors(e); return;
      }
      setErrors({});
      setLoading(true);
      setTimeout(() => { setLoading(false); onLogin({ name: match.name, role: match.role, method: "email" }); }, 900);
      return;
    }

    // ── Candidate: must have signed up first ──
    if (method === "email") {
      const e = {};
      if (!email.includes("@")) { e.email = "Enter a valid email address"; setErrors(e); return; }
      if (!pw)                  { e.pw    = "Password is required";         setErrors(e); return; }

      const account = accounts.find(a => a.email === email.toLowerCase().trim());
      if (!account) {
        e.email = "No account found. Please create an account first.";
        setErrors(e); return;
      }
      if (account.password !== pw) {
        e.pw = "Incorrect password. Please try again.";
        setErrors(e); return;
      }
      setErrors({});
      setLoading(true);
      setTimeout(() => { setLoading(false); onLogin({ name: account.name, role: account.role, method }); }, 900);

    } else {
      // Mobile OTP — only works if candidate signed up with mobile
      const e = {};
      if (!sent)                 { e.mobile = "Please send OTP first"; setErrors(e); return; }
      if (otp.trim().length < 6) { e.otp    = "Enter all 6 digits";    setErrors(e); return; }

      const account = accounts.find(a => a.mobile === mobile.trim());
      if (!account) {
        e.mobile = "No account found with this number. Please create an account first.";
        setErrors(e); return;
      }
      setErrors({});
      setLoading(true);
      setTimeout(() => { setLoading(false); onLogin({ name: account.name, role: account.role, method }); }, 900);
    }
  };

  const isStaff = role === "admin" || role === "interviewer";

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="brand">
          <div className="brand-icon">🛡</div>
          <span className="brand-name">IntegriWatch</span>
        </div>
        <div className="auth-title">Welcome Back</div>
        <div className="auth-sub">Select your role and sign in to continue</div>

        {/* Role selector */}
        <div className="role-row">
          {[["candidate","🎓","Candidate"],["interviewer","💼","Interviewer"],["admin","⚙️","Admin"]].map(([id,icon,lbl])=>(
            <div key={id} className={`role-card${role===id?" active":""}`} onClick={()=>switchRole(id)}>
              <div className="role-icon">{icon}</div>
              <div className="role-label">{lbl}</div>
            </div>
          ))}
        </div>

        {/* Staff (Admin / Interviewer): email + password only, no signup */}
        {isStaff && <>
          <div className="field" style={{
            background: t.navyLight, borderRadius: 10, padding: "10px 14px",
            marginBottom: 16, fontSize: 12, color: t.muted, lineHeight: 1.6,
          }}>
            🔐 <strong style={{color: t.accent}}>{role === "admin" ? "Admin" : "Interviewer"}</strong> accounts are
            managed by the system. Use your assigned credentials below.
          </div>

          <div className="field">
            <label>Email Address</label>
            <input type="email" placeholder={`${role}@integriwatch.com`}
              value={email} onChange={e=>{ setEmail(e.target.value); setErrors({}); }}
              className={errors.email?"err":""} />
            {errors.email && <div className="err-msg">⚠ {errors.email}</div>}
          </div>
          <PwField label="Password" value={pw} onChange={setPw}
            placeholder="Enter your password" error={errors.pw} />
        </>}

        {/* Candidate: email or mobile OTP */}
        {!isStaff && <>
          <div className="tab-row">
            <button className={`tab-btn${method==="email"?" active":""}`} onClick={()=>switchMethod("email")}>📧 Email</button>
            <button className={`tab-btn${method==="mobile"?" active":""}`} onClick={()=>switchMethod("mobile")}>📱 Mobile OTP</button>
          </div>

          {method==="email" ? <>
            <div className="field">
              <label>Email Address</label>
              <input type="email" placeholder="you@example.com"
                value={email} onChange={e=>{ setEmail(e.target.value); setErrors({}); }}
                className={errors.email?"err":""} />
              {errors.email && <div className="err-msg">⚠ {errors.email}</div>}
            </div>
            <PwField label="Password" value={pw} onChange={setPw}
              placeholder="Enter your password" error={errors.pw} />
            <span className="forgot-link">Forgot password?</span>
          </> : <>
            <div className="field">
              <label>Mobile Number</label>
              <div className="otp-inline">
                <div className="field" style={{marginBottom:0}}>
                  <input type="tel" placeholder="+91 9876543210"
                    value={mobile} onChange={e=>{ setMobile(e.target.value); setErrors({}); }}
                    className={errors.mobile?"err":""} />
                </div>
                <button className="send-btn" onClick={sendOtp} disabled={timer>0}>
                  {timer>0 ? `${timer}s` : sent ? "Resend" : "Send OTP"}
                </button>
              </div>
              {errors.mobile && <div className="err-msg">⚠ {errors.mobile}</div>}
            </div>
            {sent && <>
              <div className="field"><label>Enter OTP</label></div>
              <OtpBoxes value={otp} onChange={setOtp} />
              {errors.otp && <div className="err-msg" style={{textAlign:"center",marginBottom:10}}>⚠ {errors.otp}</div>}
            </>}
          </>}
        </>}

        <button className="submit-btn" onClick={handleLogin} disabled={loading}>
          {loading ? <><div className="spin"/>&nbsp;Signing In…</> : "Sign In →"}
        </button>

        {/* Only candidates can create accounts */}
        {!isStaff && (
          <div className="switch-row">
            Don't have an account?{" "}
            <span className="switch-link" onClick={onGoSignup}>Create Account</span>
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// NAV
// ─────────────────────────────────────────────────────────────
function Nav({ user, onLogout }) {
  const roleLabel = { candidate:"Candidate", interviewer:"Interviewer", admin:"Admin" }[user.role];
  return (
    <nav className="topnav">
      <div className="nav-brand">
        <div className="nav-brand-icon">🛡</div>
        <span className="nav-brand-name">IntegriWatch</span>
      </div>
      <div className="nav-right">
        <span className="nav-role">{roleLabel}</span>
        <span className="nav-name">{user.name}</span>
        <div className="nav-avatar">{user.name[0].toUpperCase()}</div>
        <button className="logout-btn" onClick={onLogout}>Logout</button>
      </div>
    </nav>
  );
}

// ─────────────────────────────────────────────────────────────
// CANDIDATE HOME
// ─────────────────────────────────────────────────────────────
function CandidateHome({ user, onEnterRoom, onSystemCheck, onReadRules }) {
  return (
    <div className="home-wrap">
      <div className="welcome-title">Hello, <span className="hi">{user.name}</span> 👋</div>
      <div className="welcome-sub">Your interview is scheduled for today. Please complete the system check before joining.</div>

      <div className="stat-grid">
        {[["Sessions Done","3","c-blue"],["Upcoming","1","c-yellow"],["Avg Score","72%","c-green"],["Violations","0","c-red"]].map(([l,v,c])=>(
          <div className="stat-card" key={l}>
            <div className="stat-lbl">{l}</div>
            <div className={`stat-val ${c}`}>{v}</div>
          </div>
        ))}
      </div>

      <div className="sec-title">Quick Actions</div>
      <div className="act-grid">
        <div className="act-card hl">
          <div className="act-ico">🚀</div>
          <div className="act-title">Start Interview</div>
          <div className="act-desc">Join your scheduled room. Complete system check first then monitoring begins automatically.</div>
          <button className="act-btn btn-primary" onClick={onSystemCheck}>Enter Room →</button>
        </div>
        <div className="act-card">
          <div className="act-ico">🔍</div>
          <div className="act-title">System Check</div>
          <div className="act-desc">Verify webcam, microphone, speaker and internet connection before the session starts.</div>
          <button className="act-btn btn-green" onClick={onSystemCheck}>Run Check</button>
        </div>
        <div className="act-card">
          <div className="act-ico">📋</div>
          <div className="act-title">View Rules</div>
          <div className="act-desc">Read what activities are monitored and the guidelines for the interview.</div>
          <button className="act-btn btn-outline" onClick={onReadRules}>Read Rules</button>
        </div>
      </div>

      <div className="two-col">
        <div>
          <div className="sec-title">System Status</div>
          <div className="panel">
            <div className="check-grid">
              {[["📷","Webcam","Ready",true],["🎤","Microphone","Ready",true],["🌐","Internet","Strong",true],["🖥","Screen Share","Not set",false]].map(([ico,lbl,st,ok])=>(
                <div className="check-item" key={lbl}>
                  <span className="chk-ico">{ico}</span>
                  <span className="chk-lbl">{lbl}</span>
                  <span className={`chk-st ${ok?"chk-ok":"chk-warn"}`}>{st}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          <div className="sec-title">My Schedule</div>
          <div className="panel">
            {[
              ["Frontend Developer Round 1","Today, 3:00 PM",t.green,"Upcoming","bg-green"],
              ["HR Discussion","Tomorrow, 11:00 AM",t.yellow,"Scheduled","bg-yellow"],
              ["Technical Assessment","June 5, 2:00 PM",t.accent,"Pending","bg-blue"],
            ].map(([name,time,dot,badge,bc])=>(
              <div className="row-item" key={name}>
                <div className="row-left">
                  <div className="dot" style={{background:dot}}/>
                  <div><div className="row-name">{name}</div><div className="row-time">{time}</div></div>
                </div>
                <span className={`badge ${bc}`}>{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// INTERVIEWER HOME
// ─────────────────────────────────────────────────────────────
function InterviewerHome({ user, onMonitor, onReports, onManage }) {
  return (
    <div className="home-wrap">
      <div className="welcome-title">Dashboard — <span className="hi">{user.name}</span></div>
      <div className="welcome-sub">Monitor live sessions, view alerts, and review candidate risk scores in real time.</div>

      <div className="stat-grid">
        {[["Live Sessions","4","c-blue"],["Total Today","12",""],["High Risk","2","c-red"],["Completed","8","c-green"]].map(([l,v,c])=>(
          <div className="stat-card" key={l}>
            <div className="stat-lbl">{l}</div>
            <div className={`stat-val ${c}`}>{v}</div>
          </div>
        ))}
      </div>

      <div className="sec-title">Quick Actions</div>
      <div className="act-grid">
        <div className="act-card hl">
          <div className="act-ico">🎥</div>
          <div className="act-title">Start Monitoring</div>
          <div className="act-desc">Open the live panel to watch active candidates and receive real-time alerts.</div>
          <button className="act-btn btn-primary" onClick={onMonitor}>Open Monitor →</button>
        </div>
        <div className="act-card">
          <div className="act-ico">📊</div>
          <div className="act-title">View Reports</div>
          <div className="act-desc">Review session logs, suspicion scores, and full violation history.</div>
          <button className="act-btn btn-outline" onClick={onReports}>View Reports</button>
        </div>
        <div className="act-card">
          <div className="act-ico">👥</div>
          <div className="act-title">Candidate List</div>
          <div className="act-desc">Manage scheduled candidates and assign interview time slots.</div>
          <button className="act-btn btn-outline" onClick={onManage}>Manage List</button>
        </div>
      </div>

      <div className="two-col" style={{marginTop:4}}>
        <div>
          <div className="sec-title">Live Sessions</div>
          <div className="panel">
            {[
              ["Arjun Sharma","Started 14 min ago",t.green,"Low Risk 12%","bg-green"],
              ["Priya Nair","Started 6 min ago",t.yellow,"Medium 54%","bg-yellow"],
              ["Rahul Mehta","Started 22 min ago",t.red,"High 81%","bg-red"],
              ["Sneha Patel","Started 3 min ago",t.accent,"Low Risk 8%","bg-blue"],
            ].map(([name,time,dot,badge,bc])=>(
              <div className="row-item" key={name}>
                <div className="row-left">
                  <div className="dot" style={{background:dot}}/>
                  <div><div className="row-name">{name}</div><div className="row-time">{time}</div></div>
                </div>
                <span className={`badge ${bc}`}>{badge}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="sec-title">⚠️ Live Alerts</div>
          <div className="panel">
            {[
              ["Rahul Mehta — Tab switched 5 times in last 10 min","2 min ago","red"],
              ["Rahul Mehta — Second person detected in frame","5 min ago","red"],
              ["Priya Nair — Copy/Paste activity detected","8 min ago","yellow"],
              ["Priya Nair — Looking away for 30 seconds","11 min ago","yellow"],
              ["Arjun Sharma — Window lost focus briefly","18 min ago","yellow"],
            ].map(([msg,time,lvl],i)=>(
              <div className="alert-item" key={i}>
                <div className={`adot ${lvl}`}/>
                <div><div className="alert-msg">{msg}</div><div className="alert-time">{time}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AdminHome({ user, onMonitor, onReports, onManage }) {
  return (
    <div className="home-wrap">
      <div className="welcome-title">Admin Panel — <span className="hi">{user.name}</span></div>
      <div className="welcome-sub">Manage users, review reporting, and configure platform controls.</div>

      <div className="stat-grid">
        {[['Active Users','138','c-blue'],['Active Sessions','7',''],['Risk Alerts','5','c-red'],['Interviewers','3','c-green']].map(([l,v,c])=>(
          <div className="stat-card" key={l}>
            <div className="stat-lbl">{l}</div>
            <div className={`stat-val ${c}`}>{v}</div>
          </div>
        ))}
      </div>

      <div className="sec-title">Quick Actions</div>
      <div className="act-grid">
        <div className="act-card hl">
          <div className="act-ico">📈</div>
          <div className="act-title">Review Reports</div>
          <div className="act-desc">See session analytics and integrity report details across candidates.</div>
          <button className="act-btn btn-primary" onClick={onReports}>Open Reports →</button>
        </div>
        <div className="act-card">
          <div className="act-ico">👥</div>
          <div className="act-title">Manage Candidates</div>
          <div className="act-desc">Assign sessions, review candidate statuses, and update interview schedules.</div>
          <button className="act-btn btn-outline" onClick={onManage}>Manage Candidates</button>
        </div>
        <div className="act-card">
          <div className="act-ico">⚙️</div>
          <div className="act-title">Platform Settings</div>
          <div className="act-desc">Configure monitoring rules, alerts, and access controls for the system.</div>
          <button className="act-btn btn-outline" onClick={onMonitor}>Monitoring Settings</button>
        </div>
      </div>
    </div>
  );
}

function RulesPage({ user, onBack, onLogout }) {
  return (
    <div className="page">
      <Nav user={user} onLogout={onLogout} />
      <div className="home-wrap">
        <div className="welcome-title">Interview Rules</div>
        <div className="welcome-sub">Please follow these guidelines to avoid violations during your session.</div>

        <div className="panel" style={{marginTop:20}}>
          {[
            ['Do not switch browser tabs or minimize the window during the interview.'],
            ['Do not copy from or paste into the answer box.'],
            ['Only the candidate should appear in the camera frame. Multiple faces are not allowed.'],
            ['Keep your face clearly visible and maintain good lighting.'],
            ['Do not use your phone or external devices while the interview is in progress.'],
            ['Follow all instructions from the interviewer and stay on the interview page.'],
          ].map((rule, idx) => (
            <div className="row-item" key={idx} style={{justifyContent:'space-between', gap:12}}>
              <div style={{display:'flex', gap:10, alignItems:'center'}}>
                <div className="dot" style={{background:t.accent, width:12, height:12, borderRadius:'50%'}} />
                <div className="row-name" style={{fontWeight:600}}>{rule}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{display:'flex', justifyContent:'flex-end', marginTop:20}}>
          <button className="act-btn btn-primary" onClick={onBack}>Back to Dashboard</button>
        </div>
      </div>
    </div>
  );
}

function LiveMonitorPage({ user, onBack, onLogout }) {
  const liveCandidates = [
    ['Arjun Sharma','Live now','Low Risk','bg-green'],
    ['Priya Nair','Live now','Medium Risk','bg-yellow'],
    ['Rahul Mehta','Live now','High Risk','bg-red'],
  ];
  const alerts = [
    ['Rahul Mehta — Multiple faces detected','1 min ago','red'],
    ['Priya Nair — Tab switch detected','4 min ago','yellow'],
    ['Arjun Sharma — Averted eyes repeatedly','8 min ago','yellow'],
  ];

  return (
    <div className="page">
      <Nav user={user} onLogout={onBack} />
      <div className="home-wrap">
        <div className="welcome-title">Live Monitoring</div>
        <div className="welcome-sub">Track active interview sessions and respond to alerts immediately.</div>

        <div className="two-col" style={{marginTop:20}}>
          <div>
            <div className="sec-title">Active Candidates</div>
            <div className="panel">
              {liveCandidates.map(([name,status,risk,bc]) => (
                <div className="row-item" key={name}>
                  <div className="row-left">
                    <div className="dot" style={{background:risk === 'High Risk' ? t.red : risk === 'Medium Risk' ? t.yellow : t.green}} />
                    <div><div className="row-name">{name}</div><div className="row-time">{status}</div></div>
                  </div>
                  <span className={`badge ${bc}`}>{risk}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="sec-title">Real-Time Alerts</div>
            <div className="panel">
              {alerts.map(([msg,time,lvl], i) => (
                <div className="alert-item" key={i}>
                  <div className={`adot ${lvl}`} />
                  <div><div className="alert-msg">{msg}</div><div className="alert-time">{time}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{display:'flex', justifyContent:'flex-end', marginTop:20}}>
          <button className="act-btn btn-outline" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
}

function ReportsPage({ user, onBack, onLogout }) {
  return (
    <div className="page">
      <Nav user={user} onLogout={onLogout} />
      <div className="home-wrap">
        <div className="welcome-title">Reports</div>
        <div className="welcome-sub">Review recent session summaries, alerts, and candidate risk patterns.</div>

        <div className="stat-grid" style={{marginTop:20}}>
          {[['Total Sessions','42','c-blue'],['Red Alerts','11','c-red'],['Avg Score','79%','c-green'],['Resolved','31','']].map(([l,v,c])=>(
            <div className="stat-card" key={l}>
              <div className="stat-lbl">{l}</div>
              <div className={`stat-val ${c}`}>{v}</div>
            </div>
          ))}
        </div>

        <div className="panel" style={{marginTop:20}}>
          {['Candidate: Rahul Mehta — High risk due to multiple face detections and tab switching.', 'Candidate: Priya Nair — Medium risk due to paste activity.', 'Candidate: Arjun Sharma — Low risk with steady monitoring.'].map((item, idx) => (
            <div className="row-item" key={idx} style={{justifyContent:'space-between', gap:12}}>
              <div className="row-name" style={{fontWeight:600}}>{item}</div>
            </div>
          ))}
        </div>

        <div style={{display:'flex', justifyContent:'flex-end', marginTop:20}}>
          <button className="act-btn btn-outline" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
}

function CandidatesPage({ user, onBack, onLogout }) {
  const candidates = [
    ['Anjali Mehta','Scheduled Today, 4:00 PM','Pending'],
    ['Dev Patel','Scheduled Tomorrow, 11:00 AM','Confirmed'],
    ['Nina Roy','Scheduled June 6, 9:00 AM','Pending'],
  ];

  return (
    <div className="page">
      <Nav user={user} onLogout={onBack} />
      <div className="home-wrap">
        <div className="welcome-title">Candidate Management</div>
        <div className="welcome-sub">Review interview schedules and assign follow-up actions.</div>

        <div className="panel" style={{marginTop:20}}>
          {candidates.map(([name,time,status], idx) => (
            <div className="row-item" key={idx} style={{justifyContent:'space-between', gap:12}}>
              <div>
                <div className="row-name">{name}</div>
                <div className="row-time">{time}</div>
              </div>
              <span className={`badge ${status === 'Confirmed' ? 'bg-green' : 'bg-yellow'}`}>{status}</span>
            </div>
          ))}
        </div>

        <div style={{display:'flex', justifyContent:'flex-end', marginTop:20}}>
          <button className="act-btn btn-outline" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// APP ROOT
// ─────────────────────────────────────────────────────────────
// SYSTEM CHECK PAGE  — with real permission handling
// ─────────────────────────────────────────────────────────────

// Detect browser name for fix instructions
function getBrowser() {
  const ua = navigator.userAgent;
  if (ua.includes("Edg"))     return "edge";
  if (ua.includes("Chrome"))  return "chrome";
  if (ua.includes("Firefox")) return "firefox";
  if (ua.includes("Safari"))  return "safari";
  return "chrome"; // default fallback
}

// Fix instructions per browser per permission type
const FIX_STEPS = {
  camera: {
    chrome:  ["Click the 🔒 lock icon in the address bar", "Find 'Camera' and set it to 'Allow'", "Refresh the page and try again"],
    edge:    ["Click the 🔒 lock icon in the address bar", "Find 'Camera' → set to 'Allow'", "Refresh the page and try again"],
    firefox: ["Click the 🔒 lock icon in the address bar", "Click 'Connection Secure' → 'More Information'", "Go to Permissions → allow Camera", "Refresh and retry"],
    safari:  ["Go to Safari → Settings → Websites → Camera", "Find this site and set to 'Allow'", "Refresh the page and try again"],
  },
  microphone: {
    chrome:  ["Click the 🔒 lock icon in the address bar", "Find 'Microphone' and set it to 'Allow'", "Refresh the page and try again"],
    edge:    ["Click the 🔒 lock icon in the address bar", "Find 'Microphone' → set to 'Allow'", "Refresh the page and try again"],
    firefox: ["Click the 🔒 lock icon in the address bar", "Click 'Connection Secure' → 'More Information'", "Go to Permissions → allow Microphone", "Refresh and retry"],
    safari:  ["Go to Safari → Settings → Websites → Microphone", "Find this site and set to 'Allow'", "Refresh the page and try again"],
  },
  screen: {
    chrome:  ["Chrome asks each time — click 'Share' in the popup", "If blocked: Settings → Privacy → Screen Capture → allow", "Refresh and try again"],
    edge:    ["Edge asks each time — click 'Allow' in the popup", "If blocked: Settings → Cookies and site permissions → Screen capture", "Refresh and try again"],
    firefox: ["Firefox asks each time — select a window and click 'Allow'", "If blocked: click the 🔒 icon → Permissions → Share the Screen", "Refresh and try again"],
    safari:  ["Safari may block screen share on older versions", "Update Safari to latest version", "Or use Chrome/Edge for best experience"],
  },
};

// PermissionGuide: shows step-by-step fix instructions
function PermissionGuide({ type, onClose }) {
  const browser = getBrowser();
  const steps   = FIX_STEPS[type]?.[browser] || FIX_STEPS[type]?.chrome || [];
  const icons   = { camera:"📷", microphone:"🎤", screen:"🖥" };
  const titles  = { camera:"Allow Camera Access", microphone:"Allow Microphone Access", screen:"Allow Screen Sharing" };
  const browserNames = { chrome:"Google Chrome", edge:"Microsoft Edge", firefox:"Mozilla Firefox", safari:"Apple Safari" };

  return (
    <div className="perm-overlay">
      <div className="perm-box">
        <div className="perm-icon">{icons[type]}</div>
        <div className="perm-title">{titles[type]}</div>
        <div className="perm-browser">Steps for {browserNames[browser]}</div>

        <div className="perm-steps">
          {steps.map((step, i) => (
            <div className="perm-step" key={i}>
              <div className="perm-step-num">{i + 1}</div>
              <div className="perm-step-txt">{step}</div>
            </div>
          ))}
        </div>

        <div className="perm-note">
          💡 After allowing, click <strong>Retry</strong> on the check card.
          You may need to refresh the page if the browser already denied permanently.
        </div>

        <div style={{display:"flex", gap:10, marginTop:18}}>
          <button className="perm-close-btn" onClick={onClose}>Got it, I'll fix it</button>
          <button className="perm-refresh-btn" onClick={() => window.location.reload()}>
            🔄 Refresh Page
          </button>
        </div>
      </div>
    </div>
  );
}

function SystemCheck({ user, onBack, onProceed }) {
  const videoRef    = useRef(null);
  const streamRef   = useRef(null);
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const animRef     = useRef(null);

  // Each check state: { status: "idle"|"checking"|"pass"|"fail", result: string }
  const [cam,     setCam]     = useState({ status:"idle", result:"" });
  const [mic,     setMic]     = useState({ status:"idle", result:"" });
  const [speaker, setSpeaker] = useState({ status:"idle", result:"" });
  const [net,     setNet]     = useState({ status:"idle", result:"" });
  const [scr,     setScr]     = useState({ status:"idle", result:"" });

  // Mic visualizer
  const [micBars,   setMicBars]   = useState(Array(16).fill(4));
  const [micActive, setMicActive] = useState(false);

  // Network speed
  const [netSpeed, setNetSpeed] = useState(null);

  // Which permission guide is open: null | "camera" | "microphone" | "screen"
  const [guide, setGuide] = useState(null);

  // Pre-check: query existing permission state on mount
  useEffect(() => {
    const checkPerm = async (name, setter) => {
      try {
        const result = await navigator.permissions.query({ name });
        if (result.state === "denied") {
          setter({ status:"fail", result:`Permission permanently denied — see fix steps below` });
        }
        // watch for changes (user clicks Allow in browser UI)
        result.onchange = () => {
          if (result.state === "granted") setter({ status:"idle", result:"" });
          if (result.state === "denied")  setter({ status:"fail", result:"Permission denied — see fix steps" });
        };
      } catch { /* some browsers don't support permissions.query for all types */ }
    };
    checkPerm("camera",     setCam);
    checkPerm("microphone", setMic);
    return () => {
      streamRef.current?.getTracks().forEach(tr => tr.stop());
      audioCtxRef.current?.close();
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  // ── CAMERA ──────────────────────────────────────────────
  const runCameraCheck = async () => {
    setCam({ status:"checking", result:"Requesting camera permission…" });
    streamRef.current?.getVideoTracks().forEach(tr => tr.stop());
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video:{ width:640, height:480 }, audio:false });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      const label = stream.getVideoTracks()[0]?.label || "Camera";
      setCam({ status:"pass", result:`✓ ${label.length > 40 ? label.slice(0,40)+"…" : label}` });
    } catch (err) {
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setCam({ status:"fail", result:"Camera permission denied — click 'How to fix' below" });
      } else if (err.name === "NotFoundError") {
        setCam({ status:"fail", result:"No camera found — please connect a webcam and retry" });
      } else if (err.name === "NotReadableError") {
        setCam({ status:"fail", result:"Camera is in use by another app — close it and retry" });
      } else {
        setCam({ status:"fail", result:`Camera error: ${err.message}` });
      }
    }
  };

  // ── MICROPHONE ──────────────────────────────────────────
  const runMicCheck = async () => {
    setMic({ status:"checking", result:"Requesting microphone permission…" });
    setMicActive(false);
    setMicBars(Array(16).fill(4));
    try {
      const stream   = await navigator.mediaDevices.getUserMedia({ audio:true, video:false });
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioCtxRef.current = audioCtx;
      const source   = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyserRef.current = analyser;

      const data = new Uint8Array(analyser.frequencyBinCount);
      let maxVol = 0, frames = 0;
      setMicActive(true);
      setMic({ status:"checking", result:"🎤 Speak now — detecting your voice for 3 seconds…" });

      const tick = () => {
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a,b) => a+b, 0) / data.length;
        maxVol = Math.max(maxVol, avg);
        frames++;
        setMicBars(Array.from({length:16}, (_,i) => Math.max(4, Math.round((data[i]||0) / 255 * 100))));

        if (frames < 90) {
          animRef.current = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(animRef.current);
          stream.getTracks().forEach(tr => tr.stop());
          audioCtx.close();
          setMicActive(false);
          setMicBars(Array(16).fill(4));
          if (maxVol > 4) {
            setMic({ status:"pass", result:"✓ Microphone working — audio signal detected" });
          } else {
            setMic({ status:"fail", result:"No audio detected — speak louder or check mic settings" });
          }
        }
      };
      animRef.current = requestAnimationFrame(tick);
    } catch (err) {
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setMic({ status:"fail", result:"Microphone permission denied — click 'How to fix' below" });
      } else if (err.name === "NotFoundError") {
        setMic({ status:"fail", result:"No microphone found — connect one and retry" });
      } else if (err.name === "NotReadableError") {
        setMic({ status:"fail", result:"Microphone is in use by another app — close it and retry" });
      } else {
        setMic({ status:"fail", result:`Mic error: ${err.message}` });
      }
    }
  };

  // ── SPEAKER ─────────────────────────────────────────────
  const runSpeakerCheck = () => {
    setSpeaker({ status:"checking", result:"Playing test tone — listen carefully…" });
    try {
      const ctx  = new (window.AudioContext || window.webkitAudioContext)();
      // Play a pleasant two-note chime: A4 then C#5
      const playNote = (freq, startTime, dur) => {
        const osc  = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.25, startTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
        osc.start(startTime);
        osc.stop(startTime + dur);
      };
      const now = ctx.currentTime;
      playNote(440,  now,       0.8);  // A4
      playNote(554,  now + 0.5, 0.8);  // C#5
      playNote(659,  now + 1.0, 1.0);  // E5
      setTimeout(() => {
        ctx.close();
        setSpeaker({ status:"pass", result:"✓ Tone played — if you heard it, speakers are working" });
      }, 2200);
    } catch {
      setSpeaker({ status:"fail", result:"Could not play audio — check system volume / speakers" });
    }
  };

  // ── INTERNET ────────────────────────────────────────────
  const runNetCheck = async () => {
    setNet({ status:"checking", result:"Measuring connection speed…" });
    setNetSpeed(null);
    try {
      // Ping test
      const t0   = performance.now();
      await fetch(`https://www.gstatic.com/generate_204?_=${Date.now()}`, { cache:"no-store", mode:"no-cors" });
      const ping = Math.round(performance.now() - t0);

      // Download speed estimate via navigator.connection
      const conn     = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      const downlink = conn?.downlink ?? null;
      const effType  = conn?.effectiveType ?? null;

      setNetSpeed(downlink);

      const speedStr = downlink  ? ` · ${downlink} Mbps` : "";
      const typeStr  = effType   ? ` · ${effType.toUpperCase()}` : "";

      if (ping < 800) {
        setNet({ status:"pass", result:`✓ Connected — Ping: ${ping}ms${speedStr}${typeStr}` });
      } else {
        setNet({ status:"fail", result:`Slow connection: ${ping}ms ping${speedStr}. Use a stable WiFi or cable.` });
      }
    } catch {
      // fetch with mode:no-cors still throws on total network failure
      setNet({ status:"fail", result:"No internet connection — check your WiFi or cable and retry" });
    }
  };

  // ── SCREEN SHARE ────────────────────────────────────────
  const runScrCheck = async () => {
    setScr({ status:"checking", result:"Opening screen share dialog…" });
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video:{ cursor:"always" }, audio:false,
      });
      // immediately stop — we only needed the permission grant
      stream.getTracks().forEach(tr => tr.stop());
      setScr({ status:"pass", result:"✓ Screen sharing enabled and ready" });
    } catch (err) {
      if (err.name === "NotAllowedError") {
        setScr({ status:"fail", result:"Screen share was cancelled or denied — click 'How to fix'" });
      } else if (err.name === "NotSupportedError") {
        setScr({ status:"fail", result:"Screen share not supported — use Chrome, Edge, or Firefox" });
      } else {
        setScr({ status:"fail", result:`Screen share error: ${err.message}` });
      }
    }
  };

  // ── RUN ALL ─────────────────────────────────────────────
  const runAll = async () => {
    await runCameraCheck();
    await runMicCheck();
    runSpeakerCheck();
    await runNetCheck();
    await runScrCheck();
  };

  // ── HELPERS ─────────────────────────────────────────────
  const checks     = [cam, mic, speaker, net, scr];
  const passed     = checks.filter(c => c.status === "pass").length;
  const failed     = checks.filter(c => c.status === "fail").length;
  const allDone    = checks.every(c => c.status === "pass" || c.status === "fail");
  const canProceed = passed === 5;

  const pct   = Math.round((passed / 5) * 100);
  const pColor = failed > 0 ? t.red : passed === 5 ? t.green : t.accent;

  const lbl = s => ({ idle:"Not Tested", checking:"Testing…", pass:"Pass ✓", fail:"Failed" }[s]);

  // ── CARD RENDERER ───────────────────────────────────────
  const Card = ({ icon, name, desc, state, onRun, onGuide, children }) => (
    <div className={`sc-card ${state.status}`}>
      <div className="sc-card-top">
        <div className={`sc-card-ico ${state.status}`}>{icon}</div>
        <div className={`sc-status ${state.status}`}>
          <div className={`sc-status-dot ${state.status}`}/>
          {lbl(state.status)}
        </div>
      </div>
      <div className="sc-card-name">{name}</div>
      <div className="sc-card-desc">{desc}</div>
      <div className={`sc-card-result ${state.status}`}>
        {state.status === "checking" && <span className="sc-spin"/>}
        {state.result}
      </div>
      {children}
      <div style={{display:"flex", gap:8, marginTop:12, flexWrap:"wrap"}}>
        {state.status === "idle" && (
          <button className="sc-run-btn" onClick={onRun}>▶ Run Test</button>
        )}
        {state.status === "pass" && (
          <button className="sc-run-btn" onClick={onRun}>↺ Re-test</button>
        )}
        {state.status === "fail" && (<>
          <button className="sc-run-btn retry" onClick={onRun}>↺ Retry</button>
          {onGuide && (
            <button className="sc-fix-btn" onClick={onGuide}>🔧 How to fix</button>
          )}
        </>)}
      </div>
    </div>
  );

  return (
    <div className="sc-wrap">
      <Nav user={user} onLogout={onBack}/>

      <div className="sc-body">

        {/* Header */}
        <div className="sc-header">
          <button className="sc-back" onClick={onBack}>← Back to Dashboard</button>
          <div className="sc-title">System Check 🔍</div>
          <div className="sc-sub">All 5 checks must pass before you can enter the interview room.</div>
        </div>

        {/* Permission notice banner */}
        <div className="sc-perm-banner">
          <span style={{fontSize:20}}>🔐</span>
          <div>
            <div style={{fontWeight:700, fontSize:13, marginBottom:2}}>Browser permissions required</div>
            <div style={{fontSize:12, color:t.muted}}>
              When prompted, click <strong style={{color:t.accent}}>"Allow"</strong> for Camera, Microphone and Screen Share.
              If you accidentally clicked Block, click <strong style={{color:t.accent}}>"How to fix"</strong> on the failed card.
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="sc-progress-wrap">
          <div className="sc-progress-info">
            <div className="sc-progress-title">
              {passed === 5 ? "✅ All checks passed — ready to enter the room!"
               : failed > 0 ? `⚠ ${failed} check${failed>1?"s":""} failed — fix and retry`
               : "Run each check to verify your system"}
            </div>
            <div className="sc-progress-bar-wrap">
              <div className="sc-progress-bar" style={{width:`${pct}%`, background:pColor}}/>
            </div>
          </div>
          <div className="sc-progress-count" style={{color:pColor}}>{passed}/5</div>
        </div>

        {/* Check cards */}
        <div className="sc-grid">

          <Card icon="📷" name="Camera Test"
            desc="Checks your webcam is accessible and streaming. Click Allow when the browser asks."
            state={cam} onRun={runCameraCheck} onGuide={() => setGuide("camera")}>
            {(cam.status === "checking" || cam.status === "pass") && (
              <div className="sc-cam-preview">
                <video ref={videoRef} className="sc-cam-video" autoPlay muted playsInline/>
                {cam.status === "checking" && (
                  <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",
                    justifyContent:"center",background:"#00000088",color:"#fff",fontSize:12}}>
                    Connecting camera…
                  </div>
                )}
              </div>
            )}
          </Card>

          <Card icon="🎤" name="Microphone Test"
            desc="Speak into your mic after clicking Run — we'll detect your voice for 3 seconds. Click Allow when asked."
            state={mic} onRun={runMicCheck} onGuide={() => setGuide("microphone")}>
            {micActive && (
              <div className="sc-mic-bars">
                {micBars.map((h,i) => (
                  <div key={i} className={`sc-mic-bar${h > 15 ? " active" : ""}`}
                    style={{height:`${h}%`}}/>
                ))}
              </div>
            )}
          </Card>

          <Card icon="🔊" name="Speaker / Headphone Test"
            desc="Plays a 3-note chime — make sure your volume is turned up. No permission needed."
            state={speaker} onRun={runSpeakerCheck} onGuide={null}>
            {speaker.status === "pass" && (
              <div style={{marginTop:8, fontSize:12, color:t.muted}}>
                Did you hear it? If yes you're good. If not, check system volume ↗
              </div>
            )}
          </Card>

          <Card icon="🌐" name="Internet Connection"
            desc="Measures your network ping and download speed. No permission needed."
            state={net} onRun={runNetCheck} onGuide={null}>
            {net.status === "pass" && netSpeed !== null && (
              <div style={{marginTop:8}}>
                <div className="sc-speed">{netSpeed}<span style={{fontSize:13}}> Mbps</span></div>
                <div className="sc-speed-label">Estimated download speed</div>
              </div>
            )}
          </Card>

          {/* Screen share — full width */}
          <div style={{gridColumn:"1 / -1"}}>
            <Card icon="🖥" name="Screen Sharing"
              desc="Click Run Test — your browser will show a popup asking which screen to share. Select your screen and click Share. This is required for the interview."
              state={scr} onRun={runScrCheck} onGuide={() => setGuide("screen")}>
              {scr.status === "fail" && (
                <div className="sc-screen-tip">
                  <strong>⚠ Did the browser popup appear?</strong> If yes — you must click <em>Share</em> (not Cancel).
                  If no popup appeared, your permission may be blocked — click "How to fix".
                </div>
              )}
            </Card>
          </div>

        </div>

        {/* Bottom action bar */}
        <div className="sc-actions">
          <div className="sc-actions-left">
            <div className="sc-actions-title">
              {canProceed          ? "🎉 All systems ready!"
               : allDone          ? "❌ Fix the failed checks above"
               : `${5-passed-failed} check${5-passed-failed!==1?"s":""} not yet run`}
            </div>
            <div className="sc-actions-sub">
              {passed} passed · {failed} failed · {5-passed-failed} not tested
            </div>
          </div>
          <div style={{display:"flex", gap:10, flexWrap:"wrap"}}>
            {!allDone && (
              <button className="sc-run-all-btn" onClick={runAll}>▶ Run All Checks</button>
            )}
            <button className="sc-proceed-btn" disabled={!canProceed} onClick={onProceed}>
              Enter Interview Room →
            </button>
          </div>
        </div>

      </div>

      {/* Permission guide overlay */}
      {guide && <PermissionGuide type={guide} onClose={() => setGuide(null)}/>}

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
const QUESTIONS = [
  { id:1, tag:"JavaScript", text:"Explain the difference between let, const, and var in JavaScript. When would you use each one?" },
  { id:2, tag:"React",      text:"What is the virtual DOM in React and how does it improve performance compared to direct DOM manipulation?" },
  { id:3, tag:"CSS",        text:"What is the CSS box model? Explain the difference between content-box and border-box." },
  { id:4, tag:"General",    text:"Describe a challenging project you worked on. What was the problem and how did you solve it?" },
  { id:5, tag:"Python",     text:"What is the difference between a list and a tuple in Python? When would you prefer one over the other?" },
];

function InterviewRoom({ user, onExit }) {
  const videoRef  = useRef(null);
  const streamRef = useRef(null);

  // Session state
  const [qIdx,      setQIdx]      = useState(0);
  const [answers,   setAnswers]   = useState({});
  const [elapsed,   setElapsed]   = useState(0);       // seconds
  const [saved,     setSaved]     = useState(false);

  // Monitoring state
  const [violations, setViolations] = useState([]);
  const [riskScore,  setRiskScore]  = useState(0);
  const [camOk,      setCamOk]      = useState(false);
  const [warning,    setWarning]    = useState(null);  // { icon, title, msg }
  const [showEnd,    setShowEnd]    = useState(false);
  const [tabCount,   setTabCount]   = useState(0);
  const [faceSupport, setFaceSupport] = useState(false);
  const faceDetectorRef = useRef(null);
  const faceAlertRef = useRef({ lastMulti: 0, lastNone: 0 });

  const totalTime = 45 * 60; // 45 minute session

  // ── Start webcam ──
  useEffect(() => {
    if (window.FaceDetector) {
      faceDetectorRef.current = new window.FaceDetector();
      setFaceSupport(true);
    }
    navigator.mediaDevices?.getUserMedia({ video: true, audio: false })
      .then(stream => {
        streamRef.current = stream;
        if (videoRef.current) videoRef.current.srcObject = stream;
        setCamOk(true);
      })
      .catch(() => setCamOk(false));
    return () => streamRef.current?.getTracks().forEach(t => t.stop());
  }, []);

  // ── Session timer ──
  useEffect(() => {
    const id = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // ── Tab / visibility monitoring ──
  useEffect(() => {
    const onHide = () => {
      if (document.hidden) {
        setTabCount(c => c + 1);
        addViolation("red", "🔀", "Tab switched / window hidden");
        setWarning({
          icon: "⚠️",
          title: "Tab Switch Detected!",
          msg: "You left the interview window. This activity has been recorded and reported to the interviewer.",
        });
      }
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);

  // ── Copy/paste monitoring ──
  useEffect(() => {
    const onCopy  = () => addViolation("yellow", "📋", "Copy activity detected");
    const onPaste = () => {
      addViolation("red", "📋", "Paste activity detected");
      setWarning({
        icon: "🚫",
        title: "Paste Detected!",
        msg: "Pasting content from external sources is not allowed. This has been logged.",
      });
    };
    document.addEventListener("copy",  onCopy);
    document.addEventListener("paste", onPaste);
    return () => {
      document.removeEventListener("copy",  onCopy);
      document.removeEventListener("paste", onPaste);
    };
  }, []);

  // ── Window blur (another app focused) ──
  useEffect(() => {
    const onBlur = () => addViolation("yellow", "🖥", "Interview window lost focus");
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, []);

  // ── Face monitoring ──
  useEffect(() => {
    if (!faceDetectorRef.current || !camOk || !videoRef.current) return;
    const interval = setInterval(async () => {
      const video = videoRef.current;
      if (!video || video.readyState < 2) return;
      try {
        const faces = await faceDetectorRef.current.detect(video);
        const now = Date.now();
        if (faces.length > 1 && now - faceAlertRef.current.lastMulti > 15000) {
          faceAlertRef.current.lastMulti = now;
          addViolation("red", "👥", "Multiple faces detected in camera frame");
          setWarning({
            icon: "🚨",
            title: "Multiple Faces Detected!",
            msg: "Only the candidate should be visible in the camera frame. This has been logged.",
          });
        } else if (faces.length === 0 && now - faceAlertRef.current.lastNone > 20000) {
          faceAlertRef.current.lastNone = now;
          addViolation("yellow", "👤", "Face not detected in camera frame");
          setWarning({
            icon: "⚠️",
            title: "No Face Detected",
            msg: "Please keep your face clearly visible to the camera while the interview is in progress.",
          });
        }
      } catch {
        // ignore detection errors and continue monitoring
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [camOk]);

  // ── Recalculate risk score whenever violations change ──
  useEffect(() => {
    const redCount    = violations.filter(v => v.level === "red").length;
    const yellowCount = violations.filter(v => v.level === "yellow").length;
    const score = Math.min(100, redCount * 18 + yellowCount * 7);
    setRiskScore(score);
  }, [violations]);

  const addViolation = (level, icon, msg) => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour:"2-digit", minute:"2-digit", second:"2-digit" });
    setViolations(prev => [{ level, icon, msg, time }, ...prev]);
  };

  // ── Format elapsed time ──
  const fmtTime = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const remaining  = totalTime - elapsed;
  const timerClass = remaining < 300 ? "danger" : remaining < 600 ? "warn" : "";

  // ── Answer save ──
  const handleAnswer = (val) => {
    setAnswers(a => ({ ...a, [qIdx]: val }));
    setSaved(false);
  };
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  // ── Risk helpers ──
  const riskClass = riskScore >= 60 ? "high" : riskScore >= 30 ? "med" : "low";
  const riskLabel = riskScore >= 60 ? "High Risk" : riskScore >= 30 ? "Medium" : "Low Risk";
  const riskColor = riskScore >= 60 ? t.red : riskScore >= 30 ? t.yellow : t.green;

  const answered   = Object.keys(answers).filter(k => answers[k]?.trim()).length;
  const progress   = Math.round((answered / QUESTIONS.length) * 100);

  const currentQ   = QUESTIONS[qIdx];

  return (
    <div className="page" style={{ minHeight:"100vh" }}>

      {/* ── TOP BAR ── */}
      <div className="room-bar">
        <div className="room-bar-left">
          <div className="nav-brand-icon" style={{width:30,height:30,fontSize:13}}>🛡</div>
          <div>
            <div className="room-title">Frontend Developer Round 1</div>
            <div className="room-sub">Candidate: {user.name}</div>
          </div>
          <div className="live-pill"><div className="live-dot"/>LIVE</div>
        </div>

        <div className="room-bar-right">
          {/* Timer */}
          <div className={`timer-box ${timerClass}`}>
            ⏱ {fmtTime(remaining > 0 ? remaining : 0)}
          </div>

          {/* Violation count */}
          <div className={`viol-pill ${violations.length > 0 ? "has-viol" : ""}`}>
            ⚠ {violations.length} {violations.length === 1 ? "Violation" : "Violations"}
          </div>

          {/* End button */}
          <button className="end-btn" onClick={() => setShowEnd(true)}>End Session</button>
        </div>
      </div>

      {/* ── MAIN BODY ── */}
      <div className="room-body">

        {/* ── LEFT: Question + Answer ── */}
        <div className="room-main">

          {/* Question card */}
          <div className="q-card">
            <div className="q-header">
              <span className="q-num">Question {qIdx + 1} of {QUESTIONS.length}</span>
              <div className="q-nav">
                <button className="q-nav-btn" onClick={() => setQIdx(q => q - 1)} disabled={qIdx === 0}>← Prev</button>
                {qIdx < QUESTIONS.length - 1
                  ? <button className="q-nav-btn" onClick={() => setQIdx(q => q + 1)}>Next →</button>
                  : <button className="q-nav-btn primary" onClick={() => setShowEnd(true)}>Submit ✓</button>
                }
              </div>
            </div>
            <div style={{ marginBottom: 10 }}>
              <span className="q-tag">{currentQ.tag}</span>
            </div>
            <div className="q-text">{currentQ.text}</div>
          </div>

          {/* Answer box */}
          <div className="ans-card">
            <div className="ans-header">
              <span className="ans-label">Your Answer</span>
              <span className="ans-chars">{(answers[qIdx] || "").length} chars</span>
            </div>
            <textarea
              className="ans-textarea"
              placeholder="Type your answer here… Be clear and detailed."
              value={answers[qIdx] || ""}
              onChange={e => handleAnswer(e.target.value)}
            />
            <div className="ans-footer">
              <span className="save-pill">
                {saved ? "✅ Saved" : ""}
              </span>
              <button className="act-btn btn-primary" onClick={handleSave} style={{padding:"7px 16px", fontSize:12}}>
                💾 Save Answer
              </button>
            </div>
          </div>
        </div>

        {/* ── RIGHT SIDEBAR ── */}
        <div className="room-side">

          {/* Webcam */}
          <div className="cam-card">
            <div className="cam-inner">
              {camOk
                ? <video ref={videoRef} className="cam-video" autoPlay muted playsInline />
                : <div className="cam-placeholder">
                    <span className="cam-ico">📷</span>
                    <span>Camera not available</span>
                    <span style={{fontSize:11, color:t.red}}>Please allow camera access</span>
                  </div>
              }
              <div className="cam-overlay">
                <span className="cam-name">{user.name}</span>
                <span className={`cam-status ${camOk ? "ok" : "warn"}`}>
                  {camOk ? "● Camera On" : "● No Camera"}
                </span>
                {!faceSupport && camOk && (
                  <span className="cam-status warn" style={{marginTop:6, fontSize:11}}>
                    Face detection unavailable in this browser.
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="prog-card">
            <div className="prog-title">Session Progress</div>
            <div className="prog-row">
              <span className="prog-lbl">Questions Answered</span>
              <span className="prog-val" style={{color:t.accent}}>{answered}/{QUESTIONS.length}</span>
            </div>
            <div className="prog-bar-wrap">
              <div className="prog-bar-fill" style={{ width:`${progress}%`, background:`linear-gradient(90deg,${t.accent},#7C3AED)` }} />
            </div>
            <div className="prog-row">
              <span className="prog-lbl">Time Elapsed</span>
              <span className="prog-val" style={{color:t.muted}}>{fmtTime(elapsed)}</span>
            </div>
            <div className="prog-bar-wrap">
              <div className="prog-bar-fill" style={{ width:`${Math.min(100,(elapsed/totalTime)*100)}%`, background:t.yellow }} />
            </div>
          </div>

          {/* Risk Score */}
          <div className="risk-card">
            <div className="risk-title">Integrity Score</div>
            <div className="risk-score-row">
              <div className={`risk-score-num ${riskClass}`}>{riskScore}</div>
              <div>
                <span className={`risk-label ${riskClass}`}>{riskLabel}</span>
                <div style={{fontSize:11, color:t.muted, marginTop:4}}>
                  {violations.length} event{violations.length !== 1 ? "s" : ""} logged
                </div>
              </div>
            </div>
            <div className="risk-bar-wrap">
              <div className="risk-bar-fill" style={{ width:`${riskScore}%`, background:riskColor }} />
            </div>
          </div>

          {/* Violation Log */}
          <div className="vlog-card">
            <div className="vlog-title">⚠ Activity Log</div>
            <div className="vlog-list">
              {violations.length === 0
                ? <div className="vlog-empty">✅ No violations yet</div>
                : violations.map((v, i) => (
                    <div key={i} className={`vlog-item ${v.level}`}>
                      <span className="vlog-ico">{v.icon}</span>
                      <div>
                        <div className="vlog-msg">{v.msg}</div>
                        <div className="vlog-time">{v.time}</div>
                      </div>
                    </div>
                  ))
              }
            </div>
          </div>

        </div>
      </div>

      {/* ── WARNING POPUP ── */}
      {warning && (
        <div className="warn-overlay">
          <div className="warn-box">
            <div className="warn-icon">{warning.icon}</div>
            <div className="warn-title">{warning.title}</div>
            <div className="warn-msg">{warning.msg}</div>
            <button className="warn-ok-btn" onClick={() => setWarning(null)}>
              I Understand
            </button>
          </div>
        </div>
      )}

      {/* ── END SESSION CONFIRM ── */}
      {showEnd && (
        <div className="end-overlay">
          <div className="end-box">
            <div className="end-icon">🏁</div>
            <div className="end-title">End Interview?</div>
            <div className="end-msg">
              You have answered <strong style={{color:t.accent}}>{answered}</strong> of{" "}
              <strong>{QUESTIONS.length}</strong> questions.
              {answered < QUESTIONS.length && " Some questions are still unanswered."}
              {" "}This action cannot be undone.
            </div>
            <div className="end-btns">
              <button className="end-cancel" onClick={() => setShowEnd(false)}>Keep Going</button>
              <button className="end-confirm" onClick={onExit}>Submit & Exit</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// APP ROOT  — holds the in-memory accounts database
// ─────────────────────────────────────────────────────────────
export default function App() {
  const [screen,   setScreen]   = useState("login");
  const [user,     setUser]     = useState(null);
  const [accounts, setAccounts] = useState([]);

  const registerAccount = (account) => setAccounts(prev => [...prev, account]);

  return (
    <>
      <style>{styles}</style>
      <div className="grid-bg"/>
      <div className="orb orb1"/><div className="orb orb2"/>

      {screen==="signup" && (
        <SignupPage
          accounts={accounts}
          onDone={(a) => { registerAccount(a); setScreen("signup-success"); }}
          onGoLogin={() => setScreen("login")}
        />
      )}
      {screen==="signup-success" && (
        <SignupSuccess onGoLogin={() => setScreen("login")} />
      )}
      {screen==="login" && (
        <LoginPage
          accounts={accounts}
          onLogin={u => { setUser(u); setScreen("home"); }}
          onGoSignup={() => setScreen("signup")}
        />
      )}

      {/* Home dashboard */}
      {screen==="home" && user && (
        <div className="page">
          <Nav user={user} onLogout={() => { setUser(null); setScreen("login"); }} />
          {user.role === "admin"
            ? <AdminHome user={user} onMonitor={() => setScreen("monitor")} onReports={() => setScreen("reports")} onManage={() => setScreen("candidates")} />
            : user.role === "interviewer"
              ? <InterviewerHome user={user} onMonitor={() => setScreen("monitor")} onReports={() => setScreen("reports")} onManage={() => setScreen("candidates")} />
              : <CandidateHome
                  user={user}
                  onSystemCheck={() => setScreen("syscheck")}
                  onEnterRoom={()   => setScreen("room")}
                  onReadRules={() => setScreen("rules")}
                />}
        </div>
      )}

      {screen==="rules" && user && (
        <RulesPage user={user} onBack={() => setScreen("home")} onLogout={() => { setUser(null); setScreen("login"); }} />
      )}

      {screen==="monitor" && user && (
        <LiveMonitorPage user={user} onBack={() => setScreen("home")} onLogout={() => { setUser(null); setScreen("login"); }} />
      )}

      {screen==="reports" && user && (
        <ReportsPage user={user} onBack={() => setScreen("home")} onLogout={() => { setUser(null); setScreen("login"); }} />
      )}

      {screen==="candidates" && user && (
        <CandidatesPage user={user} onBack={() => setScreen("home")} onLogout={() => { setUser(null); setScreen("login"); }} />
      )}

      {/* System Check — candidate must pass before entering room */}
      {screen==="syscheck" && user && (
        <SystemCheck
          user={user}
          onBack={()    => setScreen("home")}
          onProceed={() => setScreen("room")}
        />
      )}

      {/* Interview Room — full screen, no nav bar */}
      {screen==="room" && user && (
        <InterviewRoom
          user={user}
          onExit={() => setScreen("home")}
        />
      )}
    </>
  );
}
