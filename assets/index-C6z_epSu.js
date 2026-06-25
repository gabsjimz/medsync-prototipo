(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))s(t);new MutationObserver(t=>{for(const l of t)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function e(t){const l={};return t.integrity&&(l.integrity=t.integrity),t.referrerPolicy&&(l.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?l.credentials="include":t.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(t){if(t.ep)return;t.ep=!0;const l=e(t);fetch(t.href,l)}})();/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=([a,i,e])=>{const s=document.createElementNS("http://www.w3.org/2000/svg",a);return Object.keys(i).forEach(t=>{s.setAttribute(t,String(i[t]))}),e!=null&&e.length&&e.forEach(t=>{const l=f(t);s.appendChild(l)}),s},C=(a,i={})=>{const s={...b,...i};return f(["svg",s,a])};/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=a=>{for(const i in a)if(i.startsWith("aria-")||i==="role"||i==="title")return!0;return!1};/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k=(...a)=>a.filter((i,e,s)=>!!i&&i.trim()!==""&&s.indexOf(i)===e).join(" ").trim();/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(i,e,s)=>s?s.toUpperCase():e.toLowerCase());/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=a=>{const i=E(a);return i.charAt(0).toUpperCase()+i.slice(1)};/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=a=>Array.from(a.attributes).reduce((i,e)=>(i[e.name]=e.value,i),{}),m=a=>typeof a=="string"?a:!a||!a.class?"":a.class&&typeof a.class=="string"?a.class.split(" "):a.class&&Array.isArray(a.class)?a.class:"",g=(a,{nameAttr:i,icons:e,attrs:s})=>{var u;const t=a.getAttribute(i);if(t==null)return;const l=A(t),d=e[l];if(!d)return console.warn(`${a.outerHTML} icon name was not found in the provided icons object.`);const c=S(a),o=z(c)?{}:{"aria-hidden":"true"},v={...b,"data-lucide":t,...o,...s,...c},x=m(c),w=m(s),p=k("lucide",`lucide-${t}`,...x,...w);p&&Object.assign(v,{class:p});const M=C(d,v);return(u=a.parentNode)==null?void 0:u.replaceChild(M,a)};/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H=[["path",{d:"M10 12h4"}],["path",{d:"M10 8h4"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}],["path",{d:"M8 14h.01"}],["path",{d:"M12 14h.01"}],["path",{d:"M16 14h.01"}],["path",{d:"M8 18h.01"}],["path",{d:"M12 18h.01"}],["path",{d:"M16 18h.01"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G=[["path",{d:"M8 2v4"}],["path",{d:"M16 2v4"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2"}],["path",{d:"M3 10h18"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y=[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335"}],["path",{d:"m9 11 3 3L22 4"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=[["circle",{cx:"12",cy:"12",r:"10"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"}],["path",{d:"M12 11h4"}],["path",{d:"M12 16h4"}],["path",{d:"M8 11h.01"}],["path",{d:"M8 16h.01"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6l4 2"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=[["line",{x1:"12",x2:"12",y1:"2",y2:"22"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"m16 17 5-5-5-5"}],["path",{d:"M21 12H9"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Q=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2"}],["path",{d:"M12 18h.01"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const W=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Z=[["path",{d:"M11 2v2"}],["path",{d:"M5 2v2"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3"}],["circle",{cx:"20",cy:"10",r:"2"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["path",{d:"M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"}],["path",{d:"M7 10v12"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const K=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}],["circle",{cx:"12",cy:"7",r:"4"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const X=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]];/**
 * @license lucide v1.21.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h=({icons:a={},nameAttr:i="data-lucide",attrs:e={},root:s=document,inTemplates:t}={})=>{if(!Object.values(a).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof s>"u")throw new Error("`createIcons()` only works in a browser environment.");if(Array.from(s.querySelectorAll(`[${i}]`)).forEach(d=>g(d,{nameAttr:i,icons:a,attrs:e})),t&&Array.from(s.querySelectorAll("template")).forEach(c=>h({icons:a,nameAttr:i,attrs:e,root:c.content,inTemplates:t})),i==="data-lucide"){const d=s.querySelectorAll("[icon-name]");d.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(d).forEach(c=>g(c,{nameAttr:"icon-name",icons:a,attrs:e})))}};function aa(){return`
<div id="login" class="screen active">
  <div class="login-card">
    <div class="logo-big">Med<span>Sync</span></div>
    <div class="tagline">Gesti&oacute;n inteligente de citas m&eacute;dicas</div>
    <div class="form-group">
      <label>Correo electr&oacute;nico</label>
      <input type="email" value="demo@medsync.ec">
    </div>
    <div class="form-group">
      <label>Contrase&ntilde;a</label>
      <input type="password" value="••••••••">
    </div>
    <button class="btn-primary" id="btn-login" style="margin-top:8px;">Ingresar como Paciente</button>
    <p style="font-size:.9rem;color:var(--muted);margin-top:12px;">&iquest;No tienes cuenta? <span data-register style="color:var(--primary);cursor:pointer;font-weight:600;">Reg&iacute;strate gratis</span></p>
  </div>
</div>`}function ia(){return`
<div id="register" class="screen">
  <div style="background:linear-gradient(135deg,#0A6EBD 0%,#075a9a 50%,#054980 100%);min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;">
    <div class="login-card">
      <div class="logo-big">Med<span>Sync</span></div>
      <div class="tagline">Crear cuenta</div>
      <div class="form-group">
        <label>Nombre completo</label>
        <input type="text" placeholder="Ej: Rosa Camacho">
      </div>
      <div class="form-group">
        <label>C&eacute;dula</label>
        <input type="text" placeholder="0901234567">
      </div>
      <div class="form-group">
        <label>Tel&eacute;fono</label>
        <input type="tel" placeholder="+593 99 123 4567">
      </div>
      <div class="form-group">
        <label>Correo electr&oacute;nico</label>
        <input type="email" placeholder="correo@ejemplo.com">
      </div>
      <div class="form-group">
        <label>Contrase&ntilde;a</label>
        <input type="password" placeholder="M&iacute;nimo 8 caracteres">
      </div>
      <button class="btn-primary" id="btn-register" style="margin-top:8px;">Registrarse</button>
      <p style="font-size:.9rem;color:var(--muted);margin-top:12px;">&iquest;Ya tienes cuenta? <span data-login-back style="color:var(--primary);cursor:pointer;font-weight:600;">Inicia sesi&oacute;n</span></p>
    </div>
  </div>
</div>`}function ta(){return`
<div id="app-paciente" class="screen">
  <div class="app-shell">

    <header class="top-header">
      <div class="logo">Med<span>Sync</span></div>
      <div class="header-right">
        <span class="header-user">Rosa</span>
        <div class="notif-btn" data-view="pat-notifications"><i data-lucide="bell"></i><span class="badge">3</span></div>
      </div>
    </header>

    <div class="main-content">

      <!-- HOME -->
      <div id="pat-home" class="pat-view">
        <div style="margin-bottom:16px;">
          <div class="page-title">Hola, Rosa</div>
          <div class="page-subtitle">Mi&eacute;rcoles, 25 de junio de 2026</div>
        </div>
        <div class="search-hero">
          <h2>&iquest;Necesitas una cita m&eacute;dica?</h2>
          <p>Encuentra disponibilidad en tiempo real</p>
          <div class="search-bar">
            <input class="search-input" placeholder="Especialidad o m&eacute;dico..." type="text">
            <div class="flex gap8">
              <select class="search-select" style="flex:1;"><option>Cualquier zona</option><option>Norte de Quito</option><option>Cumbay&aacute;</option></select>
              <button class="btn-search" data-view="pat-search"><i data-lucide="search" class="icon-inline"></i> Buscar</button>
            </div>
          </div>
        </div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="calendar"></i></div><div class="stat-val">2</div><div class="stat-lbl">Citas pr&oacute;ximas</div></div>
          <div class="stat-card"><div class="stat-icon text-success"><i data-lucide="check-circle"></i></div><div class="stat-val">8</div><div class="stat-lbl">Realizadas</div></div>
          <div class="stat-card"><div class="stat-icon text-warning"><i data-lucide="clock"></i></div><div class="stat-val">12 min</div><div class="stat-lbl">Espera prom.</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="building-2"></i></div><div class="stat-val">3</div><div class="stat-lbl">Centros</div></div>
        </div>

        <div class="card mb16">
          <div class="section-header"><div class="section-title">Pr&oacute;ximas Citas</div><span class="see-all" data-view="pat-appointments">Ver todas</span></div>
          <div style="display:flex;flex-direction:column;gap:10px;">
            <div style="background:var(--bg);border-radius:10px;padding:10px;display:flex;gap:10px;align-items:center;">
              <div style="background:var(--primary);color:white;border-radius:8px;padding:6px 8px;text-align:center;min-width:42px;"><div style="font-size:.6rem;">JUN</div><div style="font-size:1.1rem;font-weight:800;line-height:1;">26</div></div>
              <div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:1.05rem;">Dr. Mart&iacute;nez</div><div style="font-size:.875rem;color:var(--muted);">Gastro &middot; 10:30 AM</div></div>
              <span class="status-badge badge-green">Confirmada</span>
            </div>
            <div style="background:var(--bg);border-radius:10px;padding:10px;display:flex;gap:10px;align-items:center;">
              <div style="background:var(--accent);color:white;border-radius:8px;padding:6px 8px;text-align:center;min-width:42px;"><div style="font-size:.6rem;">JUL</div><div style="font-size:1.1rem;font-weight:800;line-height:1;">3</div></div>
              <div style="flex:1;min-width:0;"><div style="font-weight:700;font-size:1.05rem;">Dra. Qui&ntilde;onez</div><div style="font-size:.875rem;color:var(--muted);">General &middot; 09:00 AM</div></div>
              <span class="status-badge badge-blue">Pendiente</span>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="section-header"><div class="section-title">Centros Cercanos</div><span class="see-all">Ver mapa</span></div>
          <div class="map-placeholder"><i data-lucide="map" style="width:48px;height:48px;color:var(--primary);opacity:.4;"></i><div class="map-pin" style="top:30%;left:35%;"><i data-lucide="map-pin" style="width:20px;height:20px;color:var(--danger);"></i></div><div class="map-pin" style="top:55%;left:60%;"><i data-lucide="map-pin" style="width:20px;height:20px;color:var(--danger);"></i></div><div class="map-pin" style="top:40%;left:70%;"><i data-lucide="map-pin" style="width:20px;height:20px;color:var(--danger);"></i></div></div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-top:8px;">
            <div style="background:var(--bg);border-radius:8px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-size:.95rem;font-weight:700;">Cl&iacute;nica del Sol</div><div style="font-size:.875rem;color:var(--muted);display:flex;align-items:center;gap:3px;"><i data-lucide="clock" class="icon-xs"></i> 8 min espera</div></div><div class="sat-bar" style="width:60px;"><div class="sat-fill" style="width:25%;background:var(--success);"></div></div></div>
            <div style="background:var(--bg);border-radius:8px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-size:.95rem;font-weight:700;">H. Metropolitano</div><div style="font-size:.875rem;color:var(--muted);display:flex;align-items:center;gap:3px;"><i data-lucide="clock" class="icon-xs"></i> 22 min espera</div></div><div class="sat-bar" style="width:60px;"><div class="sat-fill" style="width:60%;background:var(--warning);"></div></div></div>
            <div style="background:var(--bg);border-radius:8px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-size:.95rem;font-weight:700;">Cl&iacute;nica Guayaquil</div><div style="font-size:.875rem;color:var(--muted);display:flex;align-items:center;gap:3px;"><i data-lucide="clock" class="icon-xs"></i> 45 min espera</div></div><div class="sat-bar" style="width:60px;"><div class="sat-fill" style="width:85%;background:var(--danger);"></div></div></div>
          </div>
        </div>
      </div>

      <!-- SEARCH -->
      <div id="pat-search" class="pat-view" style="display:none;">
        <div style="margin-bottom:12px;"><div class="page-title">Buscar Cita</div><div class="page-subtitle">Disponibilidad en tiempo real</div></div>
        <div class="search-hero">
          <h2>&iquest;Qu&eacute; especialidad necesitas?</h2>
          <p>Filtra por m&eacute;dico, fecha o saturaci&oacute;n</p>
          <div class="search-bar">
            <input class="search-input" value="Gastroenterolog&iacute;a" type="text">
            <div class="flex gap8">
              <select class="search-select" style="flex:1;"><option>Norte de Quito</option><option>Cumbay&aacute;</option><option>Sur</option></select>
              <select class="search-select" style="flex:1;"><option>Esta semana</option><option>Este mes</option></select>
            </div>
            <button class="btn-search" style="width:100%;"><i data-lucide="search" class="icon-inline"></i> Buscar</button>
          </div>
        </div>
        <div class="flex gap8 mb16" style="flex-wrap:wrap;">
          <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;background:#EEF5FC;">Menor espera</button>
          <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;">Mejor valorado</button>
          <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;">Disponible hoy</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="doctor-card" data-booking='{"name":"Dr. Carlos Mart&iacute;nez","spec":"Gastroenter&oacute;logo","loc":"Cl&iacute;nica del Sol · Cumbay&aacute;","sat":25}'>
            <div class="doctor-avatar"><i data-lucide="user" style="width:28px;height:28px;color:white;"></i></div>
            <div class="doctor-info">
              <div class="doctor-name">Dr. Carlos Mart&iacute;nez</div>
              <div class="doctor-spec">Gastroenter&oacute;logo &middot; Cl&iacute;nica del Sol</div>
              <div class="doctor-meta"><span class="meta-chip chip-green"><i data-lucide="circle" class="icon-xs filled-green"></i> Baja</span><span class="meta-chip chip-blue"><i data-lucide="clock" class="icon-xs"></i> 8 min</span><span class="meta-chip chip-blue"><i data-lucide="star" class="icon-xs filled-star"></i> 4.9</span><span class="meta-chip chip-blue"><i data-lucide="dollar-sign" class="icon-xs"></i> $45</span></div>
              <div class="sat-bar mt8"><div class="sat-fill" style="width:25%;background:var(--success);"></div></div>
              <button class="btn-book" data-booking='{"name":"Dr. Carlos Mart&iacute;nez","spec":"Gastroenter&oacute;logo","loc":"Cl&iacute;nica del Sol · Cumbay&aacute;","sat":25}'>Agendar cita <i data-lucide="arrow-right" class="icon-inline"></i></button>
            </div>
          </div>
          <div class="doctor-card" data-booking='{"name":"Dra. Paola Herrera","spec":"Gastroenter&oacute;loga","loc":"Hospital Metropolitano · Norte","sat":60}'>
            <div class="doctor-avatar"><i data-lucide="user" style="width:28px;height:28px;color:white;"></i></div>
            <div class="doctor-info">
              <div class="doctor-name">Dra. Paola Herrera</div>
              <div class="doctor-spec">Gastroenter&oacute;loga &middot; H. Metropolitano</div>
              <div class="doctor-meta"><span class="meta-chip chip-yellow"><i data-lucide="circle" class="icon-xs filled-yellow"></i> Media</span><span class="meta-chip chip-blue"><i data-lucide="clock" class="icon-xs"></i> 22 min</span><span class="meta-chip chip-blue"><i data-lucide="star" class="icon-xs filled-star"></i> 4.7</span><span class="meta-chip chip-blue"><i data-lucide="dollar-sign" class="icon-xs"></i> $55</span></div>
              <div class="sat-bar mt8"><div class="sat-fill" style="width:60%;background:var(--warning);"></div></div>
              <button class="btn-book" data-booking='{"name":"Dra. Paola Herrera","spec":"Gastroenter&oacute;loga","loc":"Hospital Metropolitano · Norte","sat":60}'>Agendar cita <i data-lucide="arrow-right" class="icon-inline"></i></button>
            </div>
          </div>
          <div class="doctor-card" data-booking='{"name":"Dr. Roberto Andrade","spec":"Gastroenter&oacute;logo","loc":"Cl&iacute;nica Guayaquil &middot; Sur","sat":85}'>
            <div class="doctor-avatar"><i data-lucide="user" style="width:28px;height:28px;color:white;"></i></div>
            <div class="doctor-info">
              <div class="doctor-name">Dr. Roberto Andrade</div>
              <div class="doctor-spec">Gastroenter&oacute;logo &middot; Cl&iacute;nica Guayaquil</div>
              <div class="doctor-meta"><span class="meta-chip chip-red"><i data-lucide="circle" class="icon-xs filled-red"></i> Alta</span><span class="meta-chip chip-blue"><i data-lucide="clock" class="icon-xs"></i> 45 min</span><span class="meta-chip chip-blue"><i data-lucide="star" class="icon-xs filled-star"></i> 4.5</span><span class="meta-chip chip-blue"><i data-lucide="dollar-sign" class="icon-xs"></i> $40</span></div>
              <div class="sat-bar mt8"><div class="sat-fill" style="width:85%;background:var(--danger);"></div></div>
              <button class="btn-book" data-booking='{"name":"Dr. Roberto Andrade","spec":"Gastroenter&oacute;logo","loc":"Cl&iacute;nica Guayaquil · Sur","sat":85}'>Ver disponibilidad <i data-lucide="arrow-right" class="icon-inline"></i></button>
            </div>
          </div>
        </div>
      </div>

      <!-- APPOINTMENTS -->
      <div id="pat-appointments" class="pat-view" style="display:none;">
        <div class="flex justify-between items-center mb16"><div><div class="page-title">Mis Citas</div><div class="page-subtitle">Gestiona tus turnos</div></div><button class="btn-outline" data-view="pat-search" style="font-size:.875rem;"><i data-lucide="plus" class="icon-inline"></i> Nueva</button></div>
        <div class="flex gap8 mb16" style="flex-wrap:wrap;">
          <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;background:#EEF5FC;">Pr&oacute;ximas</button>
          <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;">Pasadas</button>
          <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;">Canceladas</button>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="card">
            <div class="flex gap12 items-center">
              <div style="background:var(--primary);color:white;border-radius:8px;padding:6px 8px;text-align:center;min-width:42px;"><div style="font-size:.6rem;">JUN</div><div style="font-size:1.1rem;font-weight:800;line-height:1;">26</div></div>
              <div style="flex:1;"><div style="font-weight:700;font-size:1.1rem;">Dr. Carlos Mart&iacute;nez</div><div style="font-size:.875rem;color:var(--muted);">Gastro &middot; 10:30 AM &middot; Cl&iacute;nica del Sol</div></div>
            </div>
            <div class="flex justify-between items-center mt8">
              <span class="status-badge badge-green">Confirmada</span>
              <div class="flex gap8"><button class="btn-sm" data-booking='{"name":"Dr. Carlos Mart&iacute;nez","spec":"Gastroenter&oacute;logo","loc":"Cl&iacute;nica del Sol &middot; Cumbay&aacute;","sat":25}'>Reprogramar</button><button data-cancel="Dr. Carlos Mart&iacute;nez" style="padding:4px 10px;font-size:.875rem;border:1px solid var(--danger);color:var(--danger);background:white;border-radius:6px;cursor:pointer;">Cancelar</button></div>
            </div>
          </div>
          <div class="card">
            <div class="flex gap12 items-center">
              <div style="background:var(--accent);color:white;border-radius:8px;padding:6px 8px;text-align:center;min-width:42px;"><div style="font-size:.6rem;">JUL</div><div style="font-size:1.1rem;font-weight:800;line-height:1;">3</div></div>
              <div style="flex:1;"><div style="font-weight:700;font-size:1.1rem;">Dra. Qui&ntilde;onez</div><div style="font-size:.875rem;color:var(--muted);">General &middot; 09:00 AM &middot; H. Metropolitano</div></div>
            </div>
            <div class="flex justify-between items-center mt8">
              <span class="status-badge badge-blue">Pendiente</span>
              <div class="flex gap8"><button class="btn-sm" data-booking='{"name":"Dra. Qui&ntilde;onez","spec":"General","loc":"H. Metropolitano &middot; Norte","sat":60}'>Reprogramar</button><button data-cancel="Dra. Qui&ntilde;onez" style="padding:4px 10px;font-size:.875rem;border:1px solid var(--danger);color:var(--danger);background:white;border-radius:6px;cursor:pointer;">Cancelar</button></div>
            </div>
          </div>
        </div>
      </div>

      <!-- HISTORY -->
      <div id="pat-history" class="pat-view" style="display:none;">
        <div style="margin-bottom:12px;"><div class="page-title">Historial M&eacute;dico</div><div class="page-subtitle">Registro de atenciones</div></div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div class="card"><div class="flex justify-between items-center"><div><div style="font-weight:700;font-size:1.1rem;">Dr. S&aacute;nchez</div><div style="font-size:.875rem;color:var(--muted);">Gastro &middot; Cl&iacute;nica del Sol &middot; 10 May 2026</div></div><span class="status-badge badge-green">Atendido</span></div><div class="flex justify-between items-center mt8"><div class="stars-display"><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i></div><button class="btn-sm" data-view="pat-rating"><i data-lucide="star" class="icon-inline"></i> Valorar</button></div></div>
          <div class="card"><div class="flex justify-between items-center"><div><div style="font-weight:700;font-size:1.1rem;">Dra. Qui&ntilde;onez</div><div style="font-size:.875rem;color:var(--muted);">General &middot; H. Metropolitano &middot; 2 Abr 2026</div></div><span class="status-badge badge-green">Atendido</span></div><div class="flex justify-between items-center mt8"><div class="stars-display"><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-empty"></i></div><button class="btn-sm" data-view="pat-rating"><i data-lucide="star" class="icon-inline"></i> Valorar</button></div></div>
          <div class="card"><div class="flex justify-between items-center"><div><div style="font-weight:700;font-size:1.1rem;">Dr. Flores</div><div style="font-size:.875rem;color:var(--muted);">Gastro &middot; Cl&iacute;nica Guayaquil &middot; 15 Mar 2026</div></div><span class="status-badge badge-yellow">Cancelado</span></div><div style="margin-top:6px;font-size:1rem;color:var(--muted);">&ndash;</div></div>
          <div class="card"><div class="flex justify-between items-center"><div><div style="font-weight:700;font-size:1.1rem;">Dr. Mart&iacute;nez</div><div style="font-size:.875rem;color:var(--muted);">Gastro &middot; Cl&iacute;nica del Sol &middot; 8 Feb 2026</div></div><span class="status-badge badge-green">Atendido</span></div><div class="flex justify-between items-center mt8"><div class="stars-display"><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i><i data-lucide="star" class="star-filled"></i></div><button class="btn-sm" data-view="pat-rating"><i data-lucide="star" class="icon-inline"></i> Valorar</button></div></div>
        </div>
      </div>

      <!-- NOTIFICATIONS -->
      <div id="pat-notifications" class="pat-view" style="display:none;">
        <div style="margin-bottom:12px;"><div class="page-title">Notificaciones</div><div class="page-subtitle">Recordatorios y avisos</div></div>
        <div class="card">
          <div class="notif-list">
            <div class="notif-item"><div class="notif-icon ni-blue"><i data-lucide="calendar"></i></div><div class="notif-text"><div class="nt-title">Recordatorio de cita ma&ntilde;ana</div><div class="nt-body">Tu cita con Dr. Carlos Mart&iacute;nez es ma&ntilde;ana a las 10:30 AM en Cl&iacute;nica del Sol</div><div class="nt-time">Hace 2 horas</div></div></div>
            <div class="notif-item"><div class="notif-icon ni-green"><i data-lucide="check-circle"></i></div><div class="notif-text"><div class="nt-title">Cita confirmada</div><div class="nt-body">Tu cita del 3 de julio con Dra. Qui&ntilde;onez ha sido confirmada</div><div class="nt-time">Hace 5 horas</div></div></div>
            <div class="notif-item"><div class="notif-icon ni-yellow"><i data-lucide="zap"></i></div><div class="notif-text"><div class="nt-title">Recomendaci&oacute;n disponible</div><div class="nt-body">Hay 3 turnos libres en Cl&iacute;nica del Sol (8 min espera) para Gastroenterolog&iacute;a</div><div class="nt-time">Hace 1 d&iacute;a</div></div></div>
          </div>
        </div>
      </div>

      <!-- RATING -->
      <div id="pat-rating" class="pat-view" style="display:none;">
        <div style="margin-bottom:12px;"><div class="page-title">Valorar Atenci&oacute;n</div><div class="page-subtitle">Tu opini&oacute;n mejora el servicio</div></div>
        <div class="card">
          <div style="text-align:center;padding:12px 0 20px;"><div class="doctor-avatar" style="width:56px;height:56px;margin:0 auto 8px;"><i data-lucide="stethoscope" style="width:28px;height:28px;color:white;"></i></div><div style="font-weight:700;font-size:1rem;">Dr. S&aacute;nchez</div><div style="font-size:1rem;color:var(--muted);">Gastroenterolog&iacute;a &middot; Cl&iacute;nica del Sol &middot; 10 May 2026</div></div>
          <div class="section-label">Calificaci&oacute;n general</div>
          <div class="star-row" id="star-rating"><span class="star lit" data-v="1"><i data-lucide="star"></i></span><span class="star lit" data-v="2"><i data-lucide="star"></i></span><span class="star lit" data-v="3"><i data-lucide="star"></i></span><span class="star lit" data-v="4"><i data-lucide="star"></i></span><span class="star" data-v="5"><i data-lucide="star"></i></span></div>
          <div class="section-label mt16">&iquest;C&oacute;mo fue tu experiencia?</div>
          <div class="flex gap8 mt8" style="flex-wrap:wrap;">
            <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;"><i data-lucide="smile" class="icon-inline"></i> Puntual</button>
            <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;background:#EEF5FC;"><i data-lucide="thumbs-up" class="icon-inline"></i> Buen trato</button>
            <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;"><i data-lucide="message-circle" class="icon-inline"></i> Clara explicaci&oacute;n</button>
          </div>
          <div class="section-label mt16">Comentario</div>
          <textarea>Excelente atenci&oacute;n, muy puntual y explic&oacute; todo con claridad.</textarea>
          <button class="confirm-btn" id="btn-send-rating">Enviar valoraci&oacute;n</button>
        </div>
      </div>

      <!-- PROFILE -->
      <div id="pat-profile" class="pat-view" style="display:none;">
        <div style="margin-bottom:12px;"><div class="page-title">Mi Perfil</div><div class="page-subtitle">Configuraci&oacute;n y datos</div></div>
        <div class="card" style="text-align:center;padding:24px 16px;">
          <div class="doctor-avatar" style="width:64px;height:64px;margin:0 auto 10px;"><i data-lucide="user" style="width:32px;height:32px;color:white;"></i></div>
          <div style="font-weight:700;font-size:1.15rem;">Rosa Camacho</div>
          <div style="font-size:1rem;color:var(--muted);margin-top:4px;">67 a&ntilde;os &middot; Guayaquil Norte</div>
          <div style="margin-top:8px;"><span class="status-badge badge-blue">IESS + Seguro privado familiar</span></div>
        </div>

        <div class="card mt16">
          <div class="section-label">Preferencias de notificaci&oacute;n</div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
            <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
              <span style="font-size:1rem;font-weight:600;display:flex;align-items:center;gap:6px;"><i data-lucide="message-circle" class="icon-inline"></i> WhatsApp</span>
              <input type="checkbox" checked style="width:18px;height:18px;accent-color:var(--primary);cursor:pointer;">
            </label>
            <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
              <span style="font-size:1rem;font-weight:600;display:flex;align-items:center;gap:6px;"><i data-lucide="mail" class="icon-inline"></i> Email</span>
              <input type="checkbox" checked style="width:18px;height:18px;accent-color:var(--primary);cursor:pointer;">
            </label>
            <label style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;">
              <span style="font-size:1rem;font-weight:600;display:flex;align-items:center;gap:6px;"><i data-lucide="smartphone" class="icon-inline"></i> SMS</span>
              <input type="checkbox" style="width:18px;height:18px;accent-color:var(--primary);cursor:pointer;">
            </label>
          </div>
        </div>

        <div class="card mt16">
          <div class="section-label">Accesibilidad</div>
          <div style="font-size:1rem;font-weight:600;margin-top:8px;margin-bottom:6px;">Tama&ntilde;o de fuente</div>
          <div class="flex gap8">
            <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;">Normal</button>
            <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;background:#EEF5FC;">Grande</button>
            <button class="btn-outline" style="font-size:.875rem;padding:5px 10px;">Muy grande</button>
          </div>
        </div>

        <div class="card mt16">
          <div class="section-label">Datos personales</div>
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
            <div>
              <div style="font-size:.9rem;color:var(--muted);font-weight:600;">C&eacute;dula</div>
              <div style="font-size:1rem;font-weight:700;margin-top:2px;">0901234567</div>
            </div>
            <div>
              <div style="font-size:.9rem;color:var(--muted);font-weight:600;">Tel&eacute;fono</div>
              <div style="font-size:1rem;font-weight:700;margin-top:2px;">+593 99 123 4567</div>
            </div>
            <div>
              <div style="font-size:.9rem;color:var(--muted);font-weight:600;">Email</div>
              <div style="font-size:1rem;font-weight:700;margin-top:2px;">rosa.camacho@email.com</div>
            </div>
          </div>
        </div>

        <button class="logout-btn" data-logout><i data-lucide="log-out" class="icon-inline"></i> Cerrar sesi&oacute;n</button>
      </div>

    </div>

    <nav class="bottom-nav">
      <div class="bottom-nav-item active" data-view="pat-home"><span class="bnav-icon"><i data-lucide="home"></i></span><span class="bnav-label">Inicio</span></div>
      <div class="bottom-nav-item" data-view="pat-search"><span class="bnav-icon"><i data-lucide="search"></i></span><span class="bnav-label">Buscar</span></div>
      <div class="bottom-nav-item" data-view="pat-appointments"><span class="bnav-icon"><i data-lucide="calendar-days"></i></span><span class="bnav-label">Citas</span></div>
      <div class="bottom-nav-item" data-view="pat-history"><span class="bnav-icon"><i data-lucide="clipboard-list"></i></span><span class="bnav-label">Historial</span></div>
      <div class="bottom-nav-item" data-view="pat-profile"><span class="bnav-icon"><i data-lucide="user"></i></span><span class="bnav-label">Perfil</span></div>
    </nav>

  </div>
</div>`}function ea(){return`
<div class="modal-overlay" id="bookingModal">
  <div class="modal">
    <div class="modal-header"><div class="modal-title" id="modal-doctor-name">Agendar Cita</div><button class="close-btn" id="btn-close-booking"><i data-lucide="x"></i></button></div>
    <div id="modal-doctor-info" style="font-size:1rem;color:var(--muted);margin-bottom:14px;"></div>
    <div id="booking-step-1">
      <div class="section-label">Selecciona fecha (Junio 2026)</div>
      <div class="calendar-grid mt8">
        <div class="cal-day header">DO</div><div class="cal-day header">LU</div><div class="cal-day header">MA</div><div class="cal-day header">MI</div><div class="cal-day header">JU</div><div class="cal-day header">VI</div><div class="cal-day header">SA</div>
        <div class="cal-day empty"></div><div class="cal-day empty"></div><div class="cal-day">1</div><div class="cal-day">2</div><div class="cal-day">3</div><div class="cal-day">4</div><div class="cal-day">5</div>
        <div class="cal-day">6</div><div class="cal-day">7</div><div class="cal-day">8</div><div class="cal-day">9</div><div class="cal-day">10</div><div class="cal-day">11</div><div class="cal-day">12</div>
        <div class="cal-day">13</div><div class="cal-day">14</div><div class="cal-day">15</div><div class="cal-day">16</div><div class="cal-day">17</div><div class="cal-day">18</div><div class="cal-day">19</div>
        <div class="cal-day">20</div><div class="cal-day">21</div><div class="cal-day">22</div><div class="cal-day">23</div><div class="cal-day">24</div><div class="cal-day today selected" data-selectable>25</div><div class="cal-day" data-selectable>26</div>
        <div class="cal-day" data-selectable>27</div><div class="cal-day" data-selectable>28</div><div class="cal-day" data-selectable>29</div><div class="cal-day" data-selectable>30</div>
      </div>
      <div class="section-label mt16">Horarios disponibles</div>
      <div class="time-grid">
        <div class="time-slot" data-time>08:00</div><div class="time-slot unavailable">08:30</div>
        <div class="time-slot" data-time>09:00</div><div class="time-slot unavailable">09:30</div>
        <div class="time-slot selected" data-time>10:00</div><div class="time-slot" data-time>10:30</div>
        <div class="time-slot unavailable">11:00</div><div class="time-slot" data-time>11:30</div>
        <div class="time-slot" data-time>14:00</div><div class="time-slot" data-time>14:30</div>
        <div class="time-slot unavailable">15:00</div><div class="time-slot" data-time>15:30</div>
      </div>
      <div class="section-label mt16">Motivo de consulta</div>
      <textarea style="margin-top:6px;height:55px;">Control de seguimiento gastroenterol&oacute;gico</textarea>
      <div class="highlight-box mt12"><div class="hb-label"><i data-lucide="clock" class="icon-inline"></i> Tiempo estimado de espera</div><div class="hb-val" id="modal-wait-time">8 minutos</div></div>
      <button class="confirm-btn" id="btn-confirm-booking">Confirmar Cita <i data-lucide="arrow-right" class="icon-inline"></i></button>
    </div>
    <div id="booking-step-2" style="display:none;">
      <div class="success-screen">
        <div class="success-icon"><i data-lucide="circle-check-big" style="width:56px;height:56px;color:var(--success);"></i></div>
        <div class="success-title">&iexcl;Cita agendada!</div>
        <div class="success-body">Recibir&aacute;s un recordatorio por WhatsApp y correo 24h antes.</div>
        <div style="background:var(--bg);border-radius:12px;padding:14px;text-align:left;margin-bottom:16px;">
          <div style="font-size:.9rem;color:var(--muted);margin-bottom:4px;">RESUMEN</div>
          <div style="font-weight:700;font-size:.95rem;" id="confirm-doctor"></div>
          <div style="font-size:1rem;color:var(--muted);margin-top:4px;display:flex;align-items:center;gap:4px;"><i data-lucide="calendar" class="icon-xs"></i> 25 de junio &middot; 10:00 AM<!-- Dynamic in production --></div>
          <div style="font-size:1rem;color:var(--muted);display:flex;align-items:center;gap:4px;"><i data-lucide="map-pin" class="icon-xs"></i> Cl&iacute;nica del Sol, Cumbay&aacute;</div>
          <div style="font-size:1rem;color:var(--muted);display:flex;align-items:center;gap:4px;"><i data-lucide="clock" class="icon-xs"></i> Espera estimada: <strong style="color:var(--success);">8 min</strong></div>
        </div>
        <button class="confirm-btn" id="btn-view-appointments">Ver mis citas</button>
      </div>
    </div>
  </div>
</div>`}function sa(){da(),la(),ca(),na(),ra(),va()}function da(){document.addEventListener("click",a=>{const i=a.target;i.id==="btn-login"&&n("app-paciente"),i.closest("[data-logout]")&&n("login")})}function n(a){document.querySelectorAll(".screen").forEach(e=>{e.style.display="none",e.classList.remove("active")});const i=document.getElementById(a);i&&(i.style.display="flex",i.classList.add("active"))}function la(){document.addEventListener("click",a=>{const e=a.target.closest("[data-view]");if(!e)return;const s=e.dataset.view;document.querySelectorAll(".pat-view").forEach(d=>{d.style.display="none"});const t=document.getElementById(s);t&&(t.style.display="block"),document.querySelectorAll(".bottom-nav-item").forEach(d=>d.classList.remove("active"));const l=document.querySelector(`.bottom-nav-item[data-view="${s}"]`);l&&l.classList.add("active")})}function ca(){document.addEventListener("click",a=>{const i=a.target,e=i.closest("[data-booking]");if(e){a.stopPropagation();const d=JSON.parse(e.dataset.booking);oa(d);return}if(i.id==="btn-close-booking"){r();return}if(i.id==="btn-confirm-booking"){const d=document.getElementById("booking-step-1"),c=document.getElementById("booking-step-2");d&&(d.style.display="none"),c&&(c.style.display="block");return}if(i.id==="btn-view-appointments"){r(),document.querySelectorAll(".pat-view").forEach(o=>{o.style.display="none"});const d=document.getElementById("pat-appointments");d&&(d.style.display="block"),document.querySelectorAll(".bottom-nav-item").forEach(o=>o.classList.remove("active"));const c=document.querySelector('.bottom-nav-item[data-view="pat-appointments"]');c&&c.classList.add("active");return}const s=document.getElementById("bookingModal");if(i===s){r();return}const t=i.closest(".time-slot[data-time]");if(t&&!t.classList.contains("unavailable")){document.querySelectorAll(".time-slot").forEach(d=>d.classList.remove("selected")),t.classList.add("selected");return}const l=i.closest(".cal-day[data-selectable]");l&&(document.querySelectorAll(".cal-day").forEach(d=>d.classList.remove("selected")),l.classList.add("selected"))})}function oa(a){const i=document.getElementById("modal-doctor-name"),e=document.getElementById("modal-doctor-info"),s=document.getElementById("confirm-doctor"),t=document.getElementById("modal-wait-time"),l=document.getElementById("booking-step-1"),d=document.getElementById("booking-step-2"),c=document.getElementById("bookingModal");i&&(i.textContent="Agendar con "+a.name),e&&(e.textContent=a.spec+" · "+a.loc),s&&(s.textContent=a.name+" – "+a.spec);const o={25:"8 minutos",60:"22 minutos",85:"45 minutos"};t&&(t.textContent=o[a.sat]??"8 minutos"),l&&(l.style.display="block"),d&&(d.style.display="none"),c&&c.classList.add("open")}function r(){const a=document.getElementById("bookingModal");a&&a.classList.remove("open")}function na(){document.addEventListener("click",a=>{const i=a.target;if(i.id==="btn-send-rating"){alert("¡Gracias por tu valoración!");return}const e=i.closest(".star");if(e&&e.dataset.v){const s=parseInt(e.dataset.v,10);document.querySelectorAll(".star").forEach((t,l)=>{t.classList.toggle("lit",l<s)})}})}function ra(){document.addEventListener("click",a=>{const e=a.target.closest("[data-cancel]");if(e){const s=e.dataset.cancel;if(window.confirm(`¿Estás segura de cancelar la cita con ${s}? Esta acción no se puede deshacer.`)){const l=e.closest(".card");l&&(l.remove(),alert("Cita cancelada exitosamente."))}}})}function va(){document.addEventListener("click",a=>{const i=a.target;i.closest("[data-register]")&&n("register"),i.closest("[data-login-back]")&&n("login")})}const pa=document.getElementById("app");pa.innerHTML=aa()+ia()+ta()+ea();h({icons:{Home:R,Search:Q,Calendar:G,CalendarDays:D,ClipboardList:j,Bell:I,CheckCircle:y,Clock:B,Building2:H,MapPin:O,Map:V,User:K,Star:W,Circle:N,DollarSign:P,ArrowRight:L,Plus:U,Zap:_,Stethoscope:Z,Smile:J,ThumbsUp:Y,MessageCircle:F,LogOut:q,X,CircleCheckBig:y,Mail:T,Smartphone:$}});sa();
