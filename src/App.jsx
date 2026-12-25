import { useEffect, useRef, useState } from 'react';

/* ==========================================================================
   INCA — DESIGN SYSTEM (CSS)
   ========================================================================== */
const CSS = `
:root{
  --green-900:#0E2A1D;
  --green-800:#173D2B;
  --green-700:#28583D;
  --green-600:#356B4B;

  --gold-600:#9A7331;
  --gold-500:#B58A45;
  --gold-400:#C9A266;
  --gold-300:#DDBE8A;

  --angola-red:#C8102E;
  --angola-black:#000000;
  --angola-gold:#FFCB00;

  --sand-050:#FBFAF6;
  --sand-100:#F4F2EA;
  --sand-200:#EAE7DB;
  --sand-300:#DDD9CC;
  --white:#FFFFFF;

  --ink:#252B27;
  --ink-2:#3C453F;
  --ink-3:#5E6962;
  --ink-4:#8A938C;

  --bg:var(--sand-100);
  --surface:var(--white);
  --text:var(--ink);
  --text-muted:var(--ink-3);
  --accent:var(--gold-500);
  --accent-text:var(--gold-600);
  --line:var(--sand-300);
  --line-strong:#C7C2B1;
  --line-on-dark:rgba(255,255,255,.16);

  --font-display:"Manrope",system-ui,-apple-system,"Segoe UI",sans-serif;
  --font-text:"Source Sans 3",system-ui,-apple-system,"Segoe UI",sans-serif;

  --fs-display:clamp(1.875rem,3.8vw,2.875rem);
  --fs-h1:clamp(1.75rem,3.2vw,2.375rem);
  --fs-h2:clamp(1.5rem,2.6vw,2rem);
  --fs-h3:clamp(1.125rem,1.5vw,1.3125rem);
  --fs-h4:1.0625rem;
  --fs-lead:clamp(1rem,1.05vw,1.125rem);
  --fs-body:1rem;
  --fs-sm:.875rem;
  --fs-xs:.75rem;
  --fs-label:.6875rem;

  --lh-tight:1.12;
  --lh-snug:1.3;
  --lh-body:1.6;

  --s-1:4px;  --s-2:8px;  --s-3:12px; --s-4:16px; --s-5:24px;
  --s-6:32px; --s-7:48px; --s-8:64px; --s-9:96px; --s-10:128px;

  --section-y:clamp(56px,7.5vw,112px);
  --gutter:clamp(20px,5vw,64px);
  --maxw:1280px;

  --radius:2px;
  --radius-lg:4px;

  --ease:cubic-bezier(.22,.61,.36,1);
  --dur:.35s;

  --shadow-header:0 1px 0 rgba(37,43,39,.05),0 10px 28px -20px rgba(37,43,39,.45);
}

*,*::before,*::after{box-sizing:border-box}
html{
  -webkit-text-size-adjust:100%;
  scroll-behavior:smooth;
}
html,body{overflow-x:clip}
body{
  margin:0;
  background:var(--bg);
  color:var(--text);
  font-family:var(--font-text);
  font-size:var(--fs-body);
  line-height:var(--lh-body);
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
}
img,svg{display:block;max-width:100%}
img{height:auto}
ul,ol{margin:0;padding:0;list-style:none}
figure{margin:0}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
a{color:inherit}
h1,h2,h3,h4,p{margin:0}

:focus-visible{
  outline:2px solid var(--gold-500);
  outline-offset:3px;
}
.on-dark :focus-visible{outline-color:var(--gold-300)}

.sr-only{
  position:absolute;width:1px;height:1px;padding:0;margin:-1px;
  overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;
}

.skip-link{
  position:absolute;left:var(--gutter);top:-100px;z-index:300;
  background:var(--green-800);color:#fff;padding:12px 20px;
  font-family:var(--font-display);font-weight:600;font-size:var(--fs-sm);
  text-decoration:none;border-radius:var(--radius);
  transition:top .2s var(--ease);
}
.skip-link:focus{top:12px}

.h-display,.h1,.h2,.h3,.h4{
  font-family:var(--font-display);
  font-weight:600;
  letter-spacing:-.02em;
  text-wrap:balance;
}
.h-display{font-size:var(--fs-display);line-height:var(--lh-tight)}
.h1{font-size:var(--fs-h1);line-height:1.15}
.h2{font-size:var(--fs-h2);line-height:1.2}
.h3{font-size:var(--fs-h3);line-height:1.32;letter-spacing:-.01em}
.h4{font-size:var(--fs-h4);line-height:1.4;letter-spacing:-.005em;font-weight:700}

.lead{
  font-size:var(--fs-lead);
  line-height:1.55;
  color:var(--ink-2);
  text-wrap:pretty;
}
.prose p + p{margin-top:1.1em}
.prose{color:var(--ink-2);max-width:62ch}
.prose strong{font-weight:600;color:var(--ink)}

.eyebrow{
  display:inline-flex;align-items:center;gap:10px;
  font-family:var(--font-display);
  font-size:var(--fs-label);font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;
  color:var(--accent-text);
}
.eyebrow::before{
  content:"";width:22px;height:1px;background:currentColor;opacity:.75;flex:none;
}
.on-dark .eyebrow{color:var(--gold-300)}

.meta{
  font-size:var(--fs-xs);
  letter-spacing:.04em;
  text-transform:uppercase;
  color:var(--ink-4);
  font-weight:500;
}

.tag{
  display:inline-flex;align-items:center;
  padding:3px 10px;
  border:1px solid var(--line-strong);
  border-radius:100px;
  font-family:var(--font-display);
  font-size:.625rem;font-weight:700;
  letter-spacing:.1em;text-transform:uppercase;
  color:var(--ink-3);
  white-space:nowrap;
}
.on-dark .tag{border-color:var(--line-on-dark);color:rgba(255,255,255,.7)}

.container{
  width:100%;
  max-width:var(--maxw);
  margin-inline:auto;
  padding-inline:var(--gutter);
}
.section{padding-block:var(--section-y)}
.section--white{background:var(--surface)}
.section--sand{background:var(--sand-100)}
.section--deep{background:var(--green-800);color:#fff}
.section--deep .lead{color:rgba(255,255,255,.78)}
.section--deep .prose{color:rgba(255,255,255,.78)}

.section-head{max-width:820px;margin-bottom:clamp(32px,4vw,56px)}
.section-head .eyebrow{margin-bottom:var(--s-4)}
.section-head .h2{margin-bottom:var(--s-4)}
.section-head .lead{max-width:64ch}

.section-head--wide{
  max-width:none;
  display:grid;
  grid-template-columns:minmax(0,7fr) minmax(0,5fr);
  gap:var(--s-5) clamp(24px,4vw,64px);
  align-items:end;
}
.section-head--wide .eyebrow{grid-column:1/-1;margin-bottom:0}
.section-head--wide .h2{margin-bottom:0}

.rule{height:1px;background:var(--line);border:0;margin:0}
.on-dark .rule{background:var(--line-on-dark)}

.btn{
  display:inline-flex;align-items:center;gap:10px;
  padding:12px 20px;
  font-family:var(--font-display);
  font-size:var(--fs-sm);font-weight:600;letter-spacing:.005em;
  text-decoration:none;
  border:1px solid transparent;
  border-radius:var(--radius);
  cursor:pointer;
  transition:background var(--dur) var(--ease),
             color var(--dur) var(--ease),
             border-color var(--dur) var(--ease);
  white-space:nowrap;
}
.btn--sm{padding:9px 14px;font-size:var(--fs-xs)}
.btn--primary{background:var(--green-800);color:#fff}
.btn--primary:hover{background:var(--green-700)}
.btn--gold{background:var(--gold-500);color:var(--green-900)}
.btn--gold:hover{background:var(--gold-400)}
.btn--ghost{border-color:rgba(255,255,255,.42);color:#fff}
.btn--ghost:hover{background:rgba(255,255,255,.1);border-color:#fff}
.btn--outline{border-color:var(--line-strong);color:var(--ink)}
.btn--outline:hover{border-color:var(--green-800);background:var(--green-800);color:#fff}

.arrow{
  display:inline-block;position:relative;
  width:18px;height:1px;background:currentColor;flex:none;
  transition:transform var(--dur) var(--ease);
}
.arrow::after{
  content:"";position:absolute;right:0;top:-3px;
  width:7px;height:7px;
  border-top:1px solid currentColor;
  border-right:1px solid currentColor;
  transform:rotate(45deg);
}
.link-arrow{
  display:inline-flex;align-items:center;gap:10px;
  font-family:var(--font-display);font-weight:600;font-size:var(--fs-sm);
  text-decoration:none;color:var(--green-800);
  padding-bottom:4px;
  border-bottom:1px solid var(--line-strong);
  transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease);
}
.link-arrow:hover{border-color:var(--gold-500);color:var(--gold-600)}
.link-arrow:hover .arrow{transform:translateX(4px)}
.on-dark .link-arrow{color:#fff;border-color:var(--line-on-dark)}
.on-dark .link-arrow:hover{color:var(--gold-300);border-color:var(--gold-300)}

.media{
  position:relative;overflow:hidden;
  background:var(--green-800);
  border-radius:var(--radius);
}
.media img{
  width:100%;height:100%;object-fit:cover;
  transition:transform .7s var(--ease);
}
.media__fallback{
  position:absolute;inset:0;display:none;
  align-items:center;justify-content:center;
  color:var(--gold-300);
  font-family:var(--font-display);
  font-size:var(--fs-label);letter-spacing:.18em;text-transform:uppercase;
}
.media.is-missing img{display:none}
.media.is-missing .media__fallback{display:flex}
.media--4x5{aspect-ratio:4/5}
.media--4x3{aspect-ratio:4/3}
.media--16x9{aspect-ratio:16/9}
.media--3x2{aspect-ratio:3/2}

.icon-btn{
  display:inline-flex;align-items:center;justify-content:center;
  width:40px;height:40px;
  border-radius:var(--radius);
  color:var(--ink);
  transition:background var(--dur) var(--ease);
}
.icon-btn:hover{background:var(--sand-200)}
.icon-btn svg{width:19px;height:19px;stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round;stroke-linejoin:round}

.utility{ 
  position:relative;
  background:var(--green-900);
  color:rgba(255,255,255,.82);
  font-size:var(--fs-xs);
  border-top:4px solid;
  border-image:linear-gradient(76deg,
    var(--angola-red) 0%,
    var(--angola-red) 33.33%,
    var(--angola-black) 33.33%,
    var(--angola-black) 66.66%,
    var(--angola-gold) 66.66%,
    var(--angola-gold) 100%) 1;
    display:none;
}
.utility .container{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:36px}
.utility a{text-decoration:none;color:inherit;transition:color var(--dur) var(--ease)}
.utility a:hover{color:#fff}
.utility__links{display:flex;gap:18px}
.utility__sep{opacity:.35;margin-inline:8px}

.site-header{
  border-bottom:4px solid;
  border-image:linear-gradient(90deg,
    var(--angola-red) 0%,
    var(--angola-red) 33.33%,
    var(--angola-black) 33.33%,
    var(--angola-black) 66.66%,
    var(--angola-gold) 66.66%,
    var(--angola-gold) 100%) 1;
}
  position:sticky;top:0;z-index:100;
  background:var(--surface);
  border-bottom:1px solid var(--line);
  transition:box-shadow var(--dur) var(--ease);
}
.site-header.is-stuck{box-shadow:var(--shadow-header)}
.header-inner{
  display:flex;align-items:center;justify-content:space-between;gap:24px;
  height:76px;
  transition:height var(--dur) var(--ease);
}
.site-header.is-stuck .header-inner{height:62px}

.brand{display:flex;align-items:center;gap:12px;text-decoration:none;color:var(--ink);flex:none}
.brand__mark{width:38px;height:38px;flex:none;border-radius:var(--radius);overflow:hidden}
.brand__name{
  display:block;
  font-family:var(--font-display);font-weight:800;
  font-size:1rem;letter-spacing:.14em;line-height:1.05;
}
.brand__sub{
  display:block;font-size:.6875rem;color:var(--ink-3);
  line-height:1.3;margin-top:3px;letter-spacing:.005em;
}

.nav{display:flex;align-items:center;gap:clamp(14px,1.8vw,24px)}
.nav a{
  position:relative;
  font-family:var(--font-display);font-size:var(--fs-sm);font-weight:500;
  text-decoration:none;padding-block:8px;white-space:nowrap;
}
.nav a::after{
  content:"";position:absolute;left:0;right:0;bottom:2px;height:1px;
  background:var(--gold-500);
  transform:scaleX(0);transform-origin:left;
  transition:transform var(--dur) var(--ease);
}
.nav a:hover::after,.nav a[aria-current="true"]::after{transform:scaleX(1)}

.header-actions{display:flex;align-items:center;gap:8px;flex:none}
.menu-toggle{display:none}

.search-panel{background:var(--sand-050);border-bottom:1px solid var(--line)}
.search-panel .container{padding-block:18px}
.search-form{display:flex;gap:12px;align-items:center}
.search-form input{
  flex:1;min-width:0;
  padding:12px 14px;
  font-family:var(--font-text);font-size:var(--fs-body);
  color:var(--ink);
  background:var(--white);
  border:1px solid var(--line-strong);
  border-radius:var(--radius);
}
.search-form input::placeholder{color:var(--ink-4)}
.search-form input:focus{border-color:var(--green-700);outline:none;box-shadow:0 0 0 3px rgba(40,88,61,.14)}

.mobile-nav{
  position:fixed;inset:0;z-index:200;
  display:flex;flex-direction:column;
  background:var(--green-900);color:#fff;
  padding:20px var(--gutter) 40px;
  transform:translateY(-102%);
  visibility:hidden;
  transition:transform .45s var(--ease),visibility .45s;
  overflow-y:auto;
}
.mobile-nav.is-open{transform:translateY(0);visibility:visible}
.mobile-nav__top{display:flex;align-items:center;justify-content:space-between;height:64px;flex:none}
.mobile-nav__close{width:44px;height:44px;display:inline-flex;align-items:center;justify-content:center;color:#fff}
.mobile-nav__close svg{width:22px;height:22px;stroke:currentColor;stroke-width:1.6;fill:none;stroke-linecap:round}
.mobile-nav__links{margin-top:32px;display:flex;flex-direction:column}
.mobile-nav__links a{
  display:flex;align-items:baseline;gap:14px;
  padding:18px 0;
  border-bottom:1px solid var(--line-on-dark);
  font-family:var(--font-display);font-size:1.375rem;font-weight:600;
  letter-spacing:-.01em;text-decoration:none;color:#fff;
}
.mobile-nav__links a span{
  font-size:.625rem;font-weight:700;letter-spacing:.12em;
  color:var(--gold-300);flex:none;
}
.mobile-nav__foot{margin-top:auto;padding-top:40px;display:flex;flex-direction:column;gap:16px}
.mobile-nav__foot .btn{align-self:flex-start}
.mobile-nav__contact{font-size:var(--fs-sm);color:rgba(255,255,255,.7);line-height:1.7}

.hero{
  position:relative;
  display:flex;flex-direction:column;justify-content:flex-end;
  min-height:clamp(520px,78vh,680px);
  background:var(--green-900);
  color:#fff;
  overflow:hidden;
}
.hero__slides{position:absolute;inset:0}
.hero__slide{
  position:absolute;inset:0;
  opacity:0;
  transition:opacity 1.1s var(--ease);
}
.hero__slide.is-active{opacity:1}
.hero__slide img{
  width:100%;height:100%;object-fit:cover;
  transform:scale(1.03);
  transition:transform 7s linear;
}
.hero__slide.is-active img{transform:scale(1)}
.hero__scrim{
  position:absolute;inset:0;
  background:linear-gradient(102deg,
    rgba(14,42,29,.96) 0%,
    rgba(14,42,29,.88) 32%,
    rgba(14,42,29,.52) 64%,
    rgba(14,42,29,.20) 100%);
}
.hero__inner{position:relative;z-index:2;width:100%;padding-block:clamp(48px,8vh,88px)}
.hero__content{max-width:680px}
.hero__content .eyebrow{margin-bottom:var(--s-4)}
.hero__content .h-display{margin-bottom:var(--s-4)}
.hero__lead{
  font-size:var(--fs-lead);line-height:1.55;
  color:rgba(255,255,255,.82);
  max-width:56ch;
  margin-bottom:var(--s-6);
}
.hero__actions{display:flex;flex-wrap:wrap;gap:10px}

.hero__controls{
  position:absolute;right:var(--gutter);bottom:calc(var(--s-9) + 12px);z-index:3;
  display:flex;align-items:center;gap:12px;
}
.hero__dots{display:flex;gap:8px}
.hero__dot{
  width:26px;height:2px;
  background:rgba(255,255,255,.32);
  transition:background var(--dur) var(--ease),width var(--dur) var(--ease);
  cursor:pointer;
  border:0;padding:0;
}
.hero__dot.is-active{background:var(--gold-500);width:40px}
.hero__dot:hover{background:rgba(255,255,255,.6)}
.hero__nav{display:flex;gap:6px}
.hero__nav button{
  width:34px;height:34px;
  display:inline-flex;align-items:center;justify-content:center;
  border:1px solid rgba(255,255,255,.28);
  color:#fff;
  transition:background var(--dur) var(--ease),border-color var(--dur) var(--ease);
}
.hero__nav button:hover{background:rgba(255,255,255,.12);border-color:#fff}
.hero__nav svg{width:13px;height:13px;stroke:currentColor;stroke-width:1.8;fill:none;stroke-linecap:round;stroke-linejoin:round}

.hero__chains{
  position:relative;z-index:2;
  border-top:1px solid var(--line-on-dark);
  background:rgba(14,42,29,.62);
}
.hero__chains ul{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
}
.hero__chains li + li{border-left:1px solid var(--line-on-dark)}
.hero__chains a{
  display:flex;align-items:baseline;gap:10px;
  padding:16px clamp(12px,1.6vw,24px);
  text-decoration:none;color:#fff;
  transition:background var(--dur) var(--ease),transform var(--dur) var(--ease);
}
.hero__chains a:hover{background:rgba(255,255,255,.07)}
.hero__chains .num{
  font-family:var(--font-display);font-size:.625rem;font-weight:700;
  letter-spacing:.12em;color:var(--gold-300);flex:none;
  transition:color var(--dur) var(--ease);
}
.hero__chains a:hover .num{color:var(--gold-500)}
.hero__chains .name{
  font-family:var(--font-display);font-size:var(--fs-sm);font-weight:600;
  letter-spacing:-.005em;
  transition:transform var(--dur) var(--ease);
}
.hero__chains a:hover .name{transform:translateX(3px)}

.hero__chains li{
  opacity:0;
  transform:translateY(10px);
  animation:chainIn .6s var(--ease) forwards;
}
.hero__chains li:nth-child(1){animation-delay:.2s}
.hero__chains li:nth-child(2){animation-delay:.32s}
.hero__chains li:nth-child(3){animation-delay:.44s}
.hero__chains li:nth-child(4){animation-delay:.56s}

@keyframes chainIn{
  to{opacity:1;transform:translateY(0)}
}

.intro__grid{
  display:grid;grid-template-columns:repeat(12,minmax(0,1fr));
  gap:var(--s-5) clamp(24px,4vw,64px);
}
.intro__head{grid-column:1/6}
.intro__body{grid-column:7/13}
.intro__head .eyebrow{margin-bottom:var(--s-4)}
.intro__body .lead{margin-bottom:var(--s-5)}
.intro__body .prose{margin-bottom:var(--s-6)}

.chains{border-top:1px solid var(--line)}
.chain{border-bottom:1px solid var(--line)}
.chain__link{
  display:grid;
  grid-template-columns:52px 190px minmax(0,1fr) 24px;
  gap:clamp(16px,3vw,40px);
  align-items:center;
  padding:clamp(18px,2vw,24px) 16px;
  margin-inline:-16px;
  text-decoration:none;color:inherit;
  transition:background var(--dur) var(--ease);
}
.chain__link:hover{background:var(--sand-050)}
.chain__link:hover .media img{transform:scale(1.05)}
.chain__link:hover .chain__title{color:var(--gold-600)}
.chain__link:hover .arrow{transform:translateX(5px)}
.chain__num{
  font-family:var(--font-display);font-size:var(--fs-xs);font-weight:700;
  letter-spacing:.12em;color:var(--ink-4);
}
.chain__title{
  font-family:var(--font-display);font-size:var(--fs-h3);font-weight:600;
  letter-spacing:-.015em;line-height:1.28;
  margin-bottom:6px;
  transition:color var(--dur) var(--ease);
}
.chain__text{color:var(--ink-3);font-size:var(--fs-sm);line-height:1.6;max-width:56ch}
.chain__arrow{color:var(--ink-4)}

.legal{
  display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);
  gap:clamp(24px,4vw,64px);
  padding:clamp(24px,3vw,40px);
  background:var(--sand-100);
  border-left:3px solid var(--gold-500);
}
.legal__label{
  font-family:var(--font-display);font-size:var(--fs-label);font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--accent-text);
  margin-bottom:var(--s-3);
}
.legal__title{
  font-family:var(--font-display);font-size:var(--fs-h3);font-weight:700;
  letter-spacing:-.015em;line-height:1.3;color:var(--green-800);
}
.legal__body p{color:var(--ink-2);font-size:var(--fs-sm);line-height:1.65;margin-bottom:var(--s-4)}
.legal__body p:last-child{margin-bottom:0}
.legal__source{
  font-size:var(--fs-xs);color:var(--ink-4);
  padding-top:var(--s-3);
  border-top:1px solid var(--line);
}
.legal__source a{color:var(--green-700);text-decoration:underline;text-underline-offset:2px}
.legal__source a:hover{color:var(--gold-600)}

.tutela{
  display:flex;flex-direction:column;gap:6px;
  padding:clamp(20px,2.5vw,32px);
  background:var(--sand-100);
  border-left:3px solid var(--gold-500);
  margin-bottom:var(--s-6);
}
.tutela__label{
  font-family:var(--font-display);font-size:var(--fs-label);font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--accent-text);
}
.tutela__name{
  font-family:var(--font-display);font-size:clamp(1.125rem,1.8vw,1.375rem);
  font-weight:700;letter-spacing:-.015em;color:var(--green-800);
}
.logo-grid{
  display:grid;grid-template-columns:repeat(4,minmax(0,1fr));
  gap:1px;background:var(--line);
  border:1px solid var(--line);
}
.logo-slot{
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;
  aspect-ratio:16/9;
  background:var(--white);
  color:var(--ink-3);
  text-align:center;padding:14px;
  transition:background var(--dur) var(--ease);
}
.logo-slot:hover{background:var(--sand-050)}
.logo-slot__name{
  font-family:var(--font-display);font-size:.6875rem;font-weight:700;
  letter-spacing:.06em;text-transform:uppercase;color:var(--ink-2);
  line-height:1.3;
}
.logo-slot__role{
  font-size:.5625rem;letter-spacing:.06em;text-transform:uppercase;
  color:var(--ink-4);
}
.partners-note{
  margin-top:var(--s-5);
  font-size:var(--fs-xs);color:var(--ink-4);
  line-height:1.6;max-width:80ch;
}

.site-footer{background:var(--green-900);color:rgba(255,255,255,.72);font-size:var(--fs-sm)}
.footer-main{
  display:grid;
  grid-template-columns:minmax(0,1.1fr) minmax(0,2fr);
  gap:var(--s-7) clamp(24px,4vw,64px);
  padding-block:clamp(40px,5vw,64px);
  align-items:start;
}
.footer-brand .brand{color:#fff}
.footer-brand .brand__sub{color:rgba(255,255,255,.55)}
.footer-brand p{
  margin-top:var(--s-4);
  max-width:36ch;
  line-height:1.65;
  color:rgba(255,255,255,.6);
  font-size:var(--fs-xs);
}

.footer-contact{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:var(--s-5) clamp(16px,2.5vw,32px);
  align-content:start;
}
.contact-block__label{
  font-family:var(--font-display);font-size:var(--fs-label);font-weight:700;
  letter-spacing:.16em;text-transform:uppercase;color:var(--gold-300);
  margin-bottom:8px;
}
.contact-block__value{font-size:var(--fs-sm);line-height:1.55;color:rgba(255,255,255,.82)}
.contact-block__value a{
  text-decoration:none;
  border-bottom:1px solid var(--line-on-dark);
  transition:border-color var(--dur) var(--ease),color var(--dur) var(--ease);
}
.contact-block__value a:hover{border-color:var(--gold-300);color:var(--gold-300)}

.footer-bottom{
  border-top:1px solid var(--line-on-dark);
  padding-block:20px;
  display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;
  font-size:var(--fs-xs);color:rgba(255,255,255,.55);
}
.footer-bottom__links{display:flex;flex-wrap:wrap;gap:20px}
.footer-bottom a{text-decoration:none;color:inherit;transition:color var(--dur) var(--ease)}
.footer-bottom a:hover{color:#fff}

.js [data-reveal]{
  opacity:0;transform:translateY(18px);
  transition:opacity .7s var(--ease),transform .7s var(--ease);
}
.js [data-reveal].is-visible{opacity:1;transform:none}

@media (max-width:1080px){
  .nav{display:none}
  .menu-toggle{display:inline-flex}
}

@media (max-width:960px){
  .intro__head,.intro__body{grid-column:1/-1}

  .section-head--wide{grid-template-columns:1fr}
  .section-head--wide .lead{margin-top:var(--s-4)}

  .legal{grid-template-columns:1fr}

  .footer-main{grid-template-columns:1fr}
}

@media (max-width:760px){
  .header-inner{height:62px}
  .site-header.is-stuck .header-inner{height:56px}
  .brand__sub{display:none}
  .brand__mark{width:32px;height:32px}
  .brand__name{font-size:.875rem}

  .utility__links{display:none}
  .hero__chains ul{grid-template-columns:repeat(2,minmax(0,1fr))}
  .hero__chains li:nth-child(3){border-left:0}
  .hero__chains li:nth-child(n+3){border-top:1px solid var(--line-on-dark)}
  .hero__chains a{padding:12px 0}
  .hero__chains li{padding-inline:12px}

  .hero__controls{right:var(--gutter);bottom:auto;top:calc(var(--s-9) + 12px)}
  .hero__dot{width:18px}
  .hero__dot.is-active{width:28px}

  .chain__link{
    grid-template-columns:1fr;
    gap:14px;padding-inline:0;margin-inline:0;
  }
  .chain__media{order:-1;width:100%}
  .chain__num{display:none}
  .chain__arrow{display:none}
  .chain__link{padding-block:20px}

  .logo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .footer-contact{grid-template-columns:1fr}

  .footer-bottom{flex-direction:column;align-items:flex-start}
}

@media (max-width:480px){
  .hero__actions{flex-direction:column;align-items:stretch}
  .hero__actions .btn{justify-content:center}
  .search-form{flex-direction:column;align-items:stretch}
  .search-form .btn{justify-content:center}
}

@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  *,*::before,*::after{
    animation-duration:.001ms !important;
    transition-duration:.001ms !important;
  }
  .js [data-reveal]{opacity:1;transform:none}
  .hero__slide{transition:none}
  .hero__slide img{transition:none}
  .hero__chains li{animation:none;opacity:1;transform:none}
}
`;

/* ==========================================================================
   DADOS
   ========================================================================== */
const HERO_SLIDES = [
  {
    src: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=2000&q=80',
    alt: 'Plantação de café — imagem de referência',
  },
  {
    src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=80',
    alt: 'Colheita de café — imagem de referência',
  },
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2000&q=80',
    alt: 'Preparação do café — imagem de referência',
  },
];

const NAV_LINKS = [
  { href: '#instituicao', label: 'Instituição' },
  { href: '#areas', label: 'Áreas de Actuação' },
  { href: '#enquadramento-legal', label: 'Enquadramento Legal' },
  { href: '#parceiros', label: 'Parceiros' },
  { href: '#contactos', label: 'Contactos' },
];

const HERO_CHAINS = [
  { num: '01', name: 'Café' },
  { num: '02', name: 'Cacau' },
  { num: '03', name: 'Palmeira de dendém' },
  { num: '04', name: 'Caju' },
];

const AREAS = [
  {
    num: '01',
    title: 'Café',
    text: 'Fomento da produção e coordenação técnica da cadeia de valor do café, com acompanhamento das diferentes fases do processo produtivo.',
    img: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
    alt: 'Grãos de café — imagem de referência',
    fallback: 'Café',
  },
  {
    num: '02',
    title: 'Cacau',
    text: 'Acompanhamento técnico e desenvolvimento da cadeia de valor do cacau, em articulação com os produtores e as estruturas locais.',
    img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=900&q=80',
    alt: 'Vagens de cacau — imagem de referência',
    fallback: 'Cacau',
  },
  {
    num: '03',
    title: 'Palmeira de dendém',
    text: 'Fomento e coordenação técnica da cadeia de valor da palmeira de dendém, com acompanhamento das estruturas de produção.',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=900&q=80',
    alt: 'Palmeira de dendém — imagem de referência',
    fallback: 'Palmeira de dendém',
  },
  {
    num: '04',
    title: 'Caju',
    text: 'Acompanhamento técnico e desenvolvimento da cadeia de valor do caju, no âmbito da actuação do instituto.',
    img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=900&q=80',
    alt: 'Cajueiros — imagem de referência',
    fallback: 'Caju',
  },
];

const PARTNERS = [
  { name: 'FADA', role: 'Fundo de Apoio ao Desenvolvimento Agrário' },
  { name: 'FDCA', role: 'Fundo de Desenvolvimento do Café de Angola' },
  { name: 'MUKAFE', role: 'Projecto de Revitalização da Produção de Café' },
  { name: 'PDAC', role: 'Projecto de Desenvolvimento da Agricultura Comercial' },
  { name: 'FIDA', role: 'Fundo Internacional de Desenvolvimento Agrícola' },
  { name: 'MINAGRIF', role: 'Tutela institucional' },
  { name: 'Banco Mundial', role: 'Financiador do PDAC' },
  { name: 'AFD', role: 'Agência Francesa de Desenvolvimento' },
];

/* ==========================================================================
   COMPONENTES AUXILIARES
   ========================================================================== */
function BrandMark({ onDark = false }) {
  const stroke = onDark ? '#DDBE8A' : '#B58A45';
  const bg = onDark ? '#0E2A1D' : '#173D2B';
  return (
    <svg viewBox="0 0 40 40" width="40" height="40" role="presentation" focusable="false">
      <rect width="40" height="40" fill={bg} />
      <ellipse
        cx="20"
        cy="20"
        rx="9.6"
        ry="11.4"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        transform="rotate(-28 20 20)"
      />
      <path
        d="M14.4 13.6c4.6 2.4 6.5 6.6 5.2 13"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={[className, visible ? 'is-visible' : ''].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* ==========================================================================
   APP
   ========================================================================== */
export default function App() {
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  const menuToggleRef = useRef(null);
  const menuCloseRef = useRef(null);
  const searchInputRef = useRef(null);

  /* html.js — activa as animações de reveal */
  useEffect(() => {
    document.documentElement.classList.add('js');
  }, []);

  /* Header sticky */
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Bloqueio de scroll com menu móvel aberto */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  /* Foco ao abrir/fechar menu móvel */
  useEffect(() => {
    if (menuOpen) {
      menuCloseRef.current?.focus();
    }
  }, [menuOpen]);

  /* Foco no input ao abrir pesquisa */
  useEffect(() => {
    if (searchOpen) {
      searchInputRef.current?.focus();
    }
  }, [searchOpen]);

  /* Escape fecha menu / pesquisa */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (menuOpen) setMenuOpen(false);
        if (searchOpen) {
          setSearchOpen(false);
          menuToggleRef.current?.blur();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, searchOpen]);

  /* prefers-reduced-motion */
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mq.matches);
    const handler = (e) => setReduceMotion(e.matches);
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else mq.addListener(handler);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', handler);
      else mq.removeListener(handler);
    };
  }, []);

  /* Carrossel */
  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = setInterval(() => {
      setSlide((s) => (s + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, [paused, reduceMotion, resetKey]);

  const goTo = (index) => {
    setSlide(((index % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length);
    setResetKey((k) => k + 1);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    menuToggleRef.current?.focus();
  };

  const onHeroKeyDown = (e) => {
    if (e.key === 'ArrowRight') goTo(slide + 1);
    if (e.key === 'ArrowLeft') goTo(slide - 1);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

   
      {/* ---------- CABEÇALHO UTILITÁRIO ---------- */}
      <div className="utility">
        <div className="container">
          <p style={{ margin: 0 }}>
            República de Angola
            <span className="utility__sep">·</span>
            Ministério da Agricultura e Florestas
          </p>
          <nav className="utility__links" aria-label="Navegação utilitária">
            <a href="#contactos">Contactos</a>
            <a href="#" lang="en">
              EN
            </a>
          </nav>
        </div>
      </div>

      {/* ---------- CABEÇALHO PRINCIPAL ---------- */}
      <header className={`site-header${stuck ? ' is-stuck' : ''}`} id="top">
        <div className="container">
          <div className="header-inner">
            <a
              className="brand"
              href="#top"
              aria-label="INCA — Instituto Nacional do Café de Angola, página inicial"
            >
              <span className="brand__mark" aria-hidden="true">
                <BrandMark />
              </span>
              <span className="brand__text">
                <span className="brand__name">INCA</span>
                <span className="brand__sub">Instituto Nacional do Café de Angola</span>
              </span>
            </a>

            <nav className="nav" aria-label="Navegação principal">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="header-actions">
              <button
                className="icon-btn"
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label={searchOpen ? 'Fechar pesquisa' : 'Abrir pesquisa'}
                aria-expanded={searchOpen}
                aria-controls="search-panel"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M16.5 16.5 21 21" />
                </svg>
              </button>

              <button
                ref={menuToggleRef}
                className="icon-btn menu-toggle"
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Abrir menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="search-panel" id="search-panel" hidden={!searchOpen}>
          <div className="container">
            <form
              className="search-form"
              role="search"
              action="#"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="sr-only" htmlFor="site-search">
                Pesquisar no site do INCA
              </label>
              <input
                ref={searchInputRef}
                id="site-search"
                name="q"
                type="search"
                autoComplete="off"
                placeholder="Pesquisar no site do INCA…"
              />
              <button className="btn btn--gold" type="submit">
                Pesquisar
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* ---------- NAVEGAÇÃO MÓVEL ---------- */}
      <div
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-nav"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav__top">
          <a className="brand" href="#top" style={{ color: '#fff' }} onClick={closeMenu}>
            <span className="brand__mark" aria-hidden="true">
              <BrandMark onDark />
            </span>
            <span className="brand__text">
              <span className="brand__name">INCA</span>
            </span>
          </a>
          <button
            ref={menuCloseRef}
            className="mobile-nav__close"
            type="button"
            onClick={closeMenu}
            aria-label="Fechar menu"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="mobile-nav__links" aria-label="Navegação principal (móvel)">
          {NAV_LINKS.map((link, i) => (
            <a key={link.href} href={link.href} onClick={closeMenu}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mobile-nav__foot">
          <a className="btn btn--gold" href="#contactos" onClick={closeMenu}>
            Falar com o INCA
          </a>
          <p className="mobile-nav__contact">
            Instituto Nacional do Café de Angola
            <br />
            Ministério da Agricultura e Florestas
          </p>
        </div>
      </div>

      <main id="main">
        {/* ---------- HERO — CARROSSEL ---------- */}
        <section
          className="hero"
          aria-labelledby="hero-title"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onKeyDown={onHeroKeyDown}
        >
          <div className="hero__slides">
            {HERO_SLIDES.map((s, i) => (
              <div
                key={i}
                className={`hero__slide${i === slide ? ' is-active' : ''}`}
              >
                <img
                  src={s.src}
                  alt={s.alt}
                  width="2000"
                  height="1200"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  fetchpriority={i === 0 ? 'high' : undefined}
                  onError={(e) => {
                    const slideEl = e.currentTarget.closest('.hero__slide');
                    if (slideEl) slideEl.style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>

          <div className="hero__scrim" aria-hidden="true" />

          <div className="hero__inner">
            <div className="container">
              <div className="hero__content">
                <p className="eyebrow">Instituto Nacional do Café de Angola</p>
                <h1 className="h-display" id="hero-title">
                  Coordenação técnica e fomento das cadeias de valor de café, cacau,
                  palmeira de dendém e caju.
                </h1>
                <p className="hero__lead">
                  Organismo público tutelado pelo Ministério da Agricultura e Florestas,
                  dedicado ao acompanhamento técnico, à investigação e ao desenvolvimento
                  destas cadeias de valor em Angola.
                </p>
                <div className="hero__actions">
                  <a className="btn btn--gold" href="#instituicao">
                    Conhecer o INCA <span className="arrow" aria-hidden="true" />
                  </a>
                  <a className="btn btn--ghost" href="#areas">
                    Áreas de actuação
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="hero__controls">
            <div className="hero__dots" role="tablist" aria-label="Seleccionar imagem do hero">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`hero__dot${i === slide ? ' is-active' : ''}`}
                  type="button"
                  role="tab"
                  aria-selected={i === slide}
                  aria-label={`Imagem ${i + 1}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <div className="hero__nav" aria-hidden="true">
              <button
                type="button"
                aria-label="Imagem anterior"
                onClick={() => goTo(slide - 1)}
              >
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Imagem seguinte"
                onClick={() => goTo(slide + 1)}
              >
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="hero__chains">
            <div className="container">
              <ul>
                {HERO_CHAINS.map((c) => (
                  <li key={c.num}>
                    <a href="#areas">
                      <span className="num">{c.num}</span>
                      <span className="name">{c.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---------- 01 — INTRODUÇÃO INSTITUCIONAL ---------- */}
        <section
          className="section section--sand"
          id="instituicao"
          aria-labelledby="intro-title"
        >
          <div className="container">
            <div className="intro__grid">
              <Reveal className="intro__head">
                <p className="eyebrow">A instituição</p>
                <h2 className="h2" id="intro-title">
                  Uma instituição pública ao serviço do desenvolvimento agrícola nacional.
                </h2>
              </Reveal>

              <Reveal className="intro__body">
                <p className="lead">
                  O INCA — Instituto Nacional do Café de Angola — é o organismo público
                  tutelado pelo Ministério da Agricultura e Florestas que acompanha as
                  cadeias de valor do café, do cacau, da palmeira de dendém e do caju.
                </p>
                <div className="prose">
                  <p>
                    A sua actuação desenvolve-se através do fomento, da coordenação
                    técnica, da assistência técnica, da investigação, da transferência
                    tecnológica, da capacitação e da cooperação institucional.
                  </p>
                </div>
                <a className="link-arrow" href="#areas">
                  Áreas de actuação <span className="arrow" aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- 02 — ÁREAS DE ACTUAÇÃO ---------- */}
        <section className="section section--white" id="areas" aria-labelledby="areas-title">
          <div className="container">
            <Reveal as="header" className="section-head section-head--wide">
              <p className="eyebrow">Áreas de actuação</p>
              <h2 className="h2" id="areas-title">
                Quatro cadeias de valor, uma mesma missão de desenvolvimento.
              </h2>
              <p className="lead">
                O acompanhamento técnico e o fomento da produção concentram-se nas
                culturas que estruturam a actividade agrícola sob tutela do INCA.
              </p>
            </Reveal>

            <ul className="chains">
              {AREAS.map((area) => (
                <Reveal as="li" key={area.num} className="chain">
                  <a className="chain__link" href="#contactos">
                    <span className="chain__num">{area.num}</span>
                    <figure className="media media--4x3 chain__media">
                      <img
                        src={area.img}
                        alt={area.alt}
                        loading="lazy"
                        width="900"
                        height="675"
                        onError={(e) => {
                          const mediaEl = e.currentTarget.closest('.media');
                          if (mediaEl) mediaEl.classList.add('is-missing');
                        }}
                      />
                      <span className="media__fallback" aria-hidden="true">
                        {area.fallback}
                      </span>
                    </figure>
                    <div className="chain__body">
                      <h3 className="chain__title">{area.title}</h3>
                      <p className="chain__text">{area.text}</p>
                    </div>
                    <span className="arrow chain__arrow" aria-hidden="true" />
                  </a>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- 03 — ENQUADRAMENTO LEGAL ---------- */}
        <section
          className="section section--sand"
          id="enquadramento-legal"
          aria-labelledby="legal-title"
        >
          <div className="container">
            <Reveal className="legal">
              <div>
                <p className="legal__label">Enquadramento Legal</p>
                <h2 className="legal__title" id="legal-title">
                  Decreto Presidencial n.º 7/14, de 8 de Janeiro
                </h2>
              </div>
              <div className="legal__body">
                <p>
                  O Instituto Nacional do Café de Angola (INCA) foi criado pelo{' '}
                  <strong>Decreto Presidencial n.º 7/14, de 8 de Janeiro</strong>, que
                  aprova o seu Estatuto Orgânico. O diploma estabelece a natureza, a
                  missão e as atribuições do INCA enquanto pessoa colectiva de direito
                  público, dotada de autonomia administrativa, financeira e patrimonial.
                </p>
                <p>
                  O Estatuto confere ao INCA a responsabilidade de assegurar o fomento e
                  a coordenação técnica das fileiras do café, palmeira de dendém, cacau
                  e caju, bem como o acompanhamento e o controlo da actividade e a
                  execução das políticas traçadas para o sector.
                </p>
                <p className="legal__source">
                  Fonte: Diário da República I Série n.º 5, de 8 de Janeiro de 2014
                  (pág. 73).{' '}
                  <a
                    href="https://lex.ao/docs/presidente-da-republica/2014/decreto-presidencial-n-o-7-14-de-08-de-janeiro/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Consultar o diploma
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- 04 — PARCEIROS INSTITUCIONAIS ---------- */}
        <section
          className="section section--white"
          id="parceiros"
          aria-labelledby="partners-title"
        >
          <div className="container">
            <Reveal as="header" className="section-head section-head--wide">
              <p className="eyebrow">Parcerias institucionais</p>
              <h2 className="h2" id="partners-title">
                Cooperação nacional e internacional.
              </h2>
              <p className="lead">
                O INCA desenvolve a sua actividade em articulação com instituições
                públicas, organismos de cooperação e programas de apoio ao sector
                agrícola.
              </p>
            </Reveal>

            <Reveal>
              <div className="tutela">
                <span className="tutela__label">Tutela</span>
                <span className="tutela__name">Ministério da Agricultura e Florestas</span>
              </div>

              <div
                className="logo-grid"
                role="list"
                aria-label="Entidades parceiras e programas confirmados"
              >
                {PARTNERS.map((p) => (
                  <div className="logo-slot" role="listitem" key={p.name}>
                    <span className="logo-slot__name">{p.name}</span>
                    <span className="logo-slot__role">{p.role}</span>
                  </div>
                ))}
              </div>

              <p className="partners-note">
                <strong>Nota de validação:</strong> a presença do INCA como parceiro
                institucional está documentada em fontes públicas para o FADA, FDCA
                (acordo de financiamento assinado em Agosto de 2024), MUKAFE (projecto
                implementado pelo INCA) e PDAC (projecto do MINAGRIF com financiamento
                do Banco Mundial e da AFD, no qual o INCA é parceiro de implementação).
                A FIDA consta como parceira de missões conjuntas de avaliação do
                potencial produtivo do café arábica. Os logótipos oficiais de cada
                entidade devem ser obtidos junto das respectivas instituições e
                integrados nesta grelha, preservando cores e proporções originais.
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ---------- RODAPÉ ---------- */}
      <footer className="site-footer" id="contactos">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="INCA — página inicial">
                <span className="brand__mark" aria-hidden="true">
                  <BrandMark onDark />
                </span>
                <span className="brand__text">
                  <span className="brand__name">INCA</span>
                  <span className="brand__sub">Instituto Nacional do Café de Angola</span>
                </span>
              </a>
              <p>
                Organismo público tutelado pelo Ministério da Agricultura e Florestas,
                dedicado ao fomento, coordenação técnica e desenvolvimento das cadeias
                de valor do café, cacau, palmeira de dendém e caju.
              </p>
            </div>

            <div className="footer-contact">
              <div className="contact-block">
                <p className="contact-block__label">Sede institucional</p>
                <p className="contact-block__value">
                  Instituto Nacional do Café de Angola
                  <br />
                  Avenida 4 de Fevereiro, 107/108
                  <br />
                  Luanda, Angola
                </p>
              </div>

              <div className="contact-block">
                <p className="contact-block__label">Correio electrónico</p>
                <p className="contact-block__value">
                  <a href="mailto:geral@inca.gov.ao">geral@inca.gov.ao</a>
                </p>
              </div>

              <div className="contact-block">
                <p className="contact-block__label">Telefone</p>
                <p className="contact-block__value">
                  <a href="tel:+244000000000">+244 000 000 000</a>
                </p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p style={{ margin: 0 }}>
              © <span id="year">{new Date().getFullYear()}</span> INCA — Instituto
              Nacional do Café de Angola. República de Angola. · Dados de contacto de
              demonstração.
            </p>
            <nav className="footer-bottom__links" aria-label="Navegação legal">
              <a href="#">Aviso legal</a>
              <a href="#">Protecção de dados</a>
              <a href="#">Acessibilidade</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}