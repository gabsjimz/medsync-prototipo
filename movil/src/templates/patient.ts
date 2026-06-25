export function patientTemplate(): string {
  return `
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
</div>`;
}
