export function doctorTemplate(): string {
  return `
<div id="app-medico" class="screen">
  <div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-logo"><div class="logo">Med<span>Sync</span></div></div>
      <div class="sidebar-user"><div class="name">Dra. Daniela Vargas</div><div class="role">M&eacute;dico &middot; Ginecolog&iacute;a</div></div>
      <div class="nav-section">
        <div class="nav-label">Mi Agenda</div>
        <div class="nav-item active" data-view="doc-agenda"><span class="ni"><i data-lucide="calendar-days"></i></span> Mi Agenda</div>
        <div class="nav-item" data-view="doc-pacientes"><span class="ni"><i data-lucide="users"></i></span> Mis Pacientes</div>
        <div class="nav-item" data-view="doc-metricas"><span class="ni"><i data-lucide="bar-chart-3"></i></span> M&eacute;tricas</div>
        <div class="nav-item" data-view="doc-detalle"><span class="ni"><i data-lucide="file-text"></i></span> Detalle Cita</div>
        <div class="nav-label">Avisos</div>
        <div class="nav-item" data-view="doc-notif"><span class="ni"><i data-lucide="bell"></i></span> Notificaciones <span style="margin-left:auto;background:var(--danger);color:white;font-size:.65rem;padding:1px 6px;border-radius:10px;font-weight:700;">2</span></div>
      </div>
      <div class="sidebar-bottom"><button class="logout-btn" data-logout><i data-lucide="log-out" class="icon-inline"></i> Cerrar sesi&oacute;n</button></div>
    </aside>
    <main class="main-area">

      <div id="doc-agenda" class="doc-view">
        <div class="topbar"><div><div class="page-title">Mi Agenda</div><div class="page-subtitle">Mi&eacute;rcoles 25 de junio &middot; <select class="search-select" style="border:2px solid var(--border);border-radius:8px;padding:4px 10px;font-size:.82rem;"><option selected>Cl&iacute;nica Privada Norte</option><option>Hospital Metropolitano</option></select></div></div><div class="flex gap8"><button class="btn-outline"><i data-lucide="chevron-left" class="icon-inline"></i> Ayer</button><button class="btn-outline">Hoy</button><button class="btn-outline">Ma&ntilde;ana <i data-lucide="chevron-right" class="icon-inline"></i></button></div></div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="calendar"></i></div><div class="stat-val">12</div><div class="stat-lbl">Citas hoy</div></div>
          <div class="stat-card"><div class="stat-icon text-success"><i data-lucide="check-circle"></i></div><div class="stat-val">7</div><div class="stat-lbl">Atendidas</div></div>
          <div class="stat-card"><div class="stat-icon text-danger"><i data-lucide="x-circle"></i></div><div class="stat-val">1</div><div class="stat-lbl">No-shows</div></div>
          <div class="stat-card"><div class="stat-icon text-warning"><i data-lucide="hourglass"></i></div><div class="stat-val">4</div><div class="stat-lbl">Pendientes</div></div>
        </div>
        <div class="card">
          <div class="agenda-grid">
            <div class="time-col">
              <div class="time-mark">08:00</div><div class="time-mark">09:00</div>
              <div class="time-mark" style="color:var(--danger);font-weight:700;">10:00 <i data-lucide="chevron-right" class="icon-inline"></i></div>
              <div class="time-mark">11:00</div><div class="time-mark">12:00</div>
              <div class="time-mark">13:00</div><div class="time-mark">14:00</div>
            </div>
            <div class="slot-col">
              <div class="agenda-slot"><div class="agenda-event"><div class="ev-name">Mar&iacute;a L&oacute;pez</div><div class="ev-spec">Control prenatal &middot; 30 min <i data-lucide="check-circle" class="icon-inline" style="color:var(--success);"></i></div></div></div>
              <div class="agenda-slot"><div class="agenda-event"><div class="ev-name">Carmen D&iacute;az</div><div class="ev-spec">Consulta ginecol&oacute;gica &middot; 45 min <i data-lucide="check-circle" class="icon-inline" style="color:var(--success);"></i></div></div></div>
              <div class="agenda-slot"><div class="agenda-event" style="border-left-color:var(--danger);background:linear-gradient(135deg,#dbeeff,#c8e4fc);"><div class="ev-name" style="color:var(--primary);">Ana Torres (En curso)</div><div class="ev-spec">Ecograf&iacute;a p&eacute;lvica &middot; 45 min</div></div></div>
              <div class="agenda-slot"><div class="agenda-event"><div class="ev-name">Sof&iacute;a Mendez</div><div class="ev-spec">Primera consulta &middot; 60 min</div></div></div>
              <div class="agenda-slot"><div class="agenda-event free"><div class="ev-name" style="color:var(--muted);">— Almuerzo —</div><div class="ev-spec" style="color:var(--muted);">60 min libre</div></div></div>
              <div class="agenda-slot"><div class="agenda-event"><div class="ev-name">Valentina Ruiz</div><div class="ev-spec">Control ginecol&oacute;gico &middot; 30 min</div></div></div>
              <div class="agenda-slot"><div class="agenda-event"><div class="ev-name">Luc&iacute;a Paredes</div><div class="ev-spec">Control prenatal &middot; 30 min</div></div></div>
            </div>
          </div>
        </div>
      </div>

      <div id="doc-pacientes" class="doc-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Mis Pacientes</div><div class="page-subtitle">Historial y pr&oacute;ximas citas</div></div></div>
        <div class="card">
          <div class="flex gap8 mb16"><input style="flex:1;padding:9px 14px;border:2px solid var(--border);border-radius:8px;font-size:.875rem;outline:none;" placeholder="Buscar paciente..."></div>
          <table>
            <thead><tr><th>Paciente</th><th>&Uacute;ltima cita</th><th>Pr&oacute;xima cita</th><th>Total citas</th><th>Estado</th></tr></thead>
            <tbody>
              <tr><td><div style="font-weight:700;">Mar&iacute;a L&oacute;pez</div><div style="font-size:.75rem;color:var(--muted);">31 a&ntilde;os</div></td><td>18 Jun 2026</td><td>25 Jun 10:30</td><td>6</td><td><span class="status-badge badge-green">Activa</span></td></tr>
              <tr><td><div style="font-weight:700;">Carmen D&iacute;az</div><div style="font-size:.75rem;color:var(--muted);">28 a&ntilde;os</div></td><td>25 Jun 2026</td><td>–</td><td>3</td><td><span class="status-badge badge-blue">Reciente</span></td></tr>
              <tr><td><div style="font-weight:700;">Sof&iacute;a Mendez</div><div style="font-size:.75rem;color:var(--muted);">45 a&ntilde;os</div></td><td>10 May 2026</td><td>25 Jun 11:30</td><td>1</td><td><span class="status-badge badge-yellow">Nueva</span></td></tr>
              <tr><td><div style="font-weight:700;">Valentina Ruiz</div><div style="font-size:.75rem;color:var(--muted);">25 a&ntilde;os</div></td><td>15 Abr 2026</td><td>25 Jun 14:00</td><td>8</td><td><span class="status-badge badge-green">Activa</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="doc-metricas" class="doc-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Mis M&eacute;tricas</div><div class="page-subtitle">Rendimiento – Junio 2026</div></div></div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="calendar"></i></div><div class="stat-val">87</div><div class="stat-lbl">Citas este mes</div></div>
          <div class="stat-card"><div class="stat-icon text-success"><i data-lucide="check-circle"></i></div><div class="stat-val">91%</div><div class="stat-lbl">Tasa asistencia</div></div>
          <div class="stat-card"><div class="stat-icon text-danger"><i data-lucide="x-circle"></i></div><div class="stat-val">8</div><div class="stat-lbl">No-shows</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="star"></i></div><div class="stat-val">4.9</div><div class="stat-lbl">Valoraci&oacute;n media</div></div>
        </div>
        <div class="grid-2">
          <div class="card">
            <div class="section-title mb8">Citas por d&iacute;a (&uacute;ltima semana)</div>
            <div class="chart-wrap"><div class="chart-bar-wrap">
              <div class="chart-bar" style="height:60%;background:var(--primary);"><span class="bar-val">11</span><span class="bar-label">Lun</span></div>
              <div class="chart-bar" style="height:75%;background:var(--primary);"><span class="bar-val">14</span><span class="bar-label">Mar</span></div>
              <div class="chart-bar" style="height:90%;background:var(--accent);"><span class="bar-val">17</span><span class="bar-label">Hoy</span></div>
              <div class="chart-bar" style="height:55%;background:#dde4ee;"><span class="bar-val">~10</span><span class="bar-label">Jue</span></div>
              <div class="chart-bar" style="height:65%;background:#dde4ee;"><span class="bar-val">~12</span><span class="bar-label">Vie</span></div>
            </div></div>
          </div>
          <div class="card">
            <div class="section-title mb8">No-shows por semana</div>
            <div class="chart-wrap"><div class="chart-bar-wrap">
              <div class="chart-bar" style="height:65%;background:var(--danger);"><span class="bar-val">15%</span><span class="bar-label">S1</span></div>
              <div class="chart-bar" style="height:45%;background:var(--warning);"><span class="bar-val">11%</span><span class="bar-label">S2</span></div>
              <div class="chart-bar" style="height:28%;background:var(--warning);"><span class="bar-val">7%</span><span class="bar-label">S3</span></div>
              <div class="chart-bar" style="height:14%;background:var(--success);"><span class="bar-val">4%</span><span class="bar-label">S4</span></div>
            </div></div>
            <div class="highlight-box mt12"><div class="hb-label"><i data-lucide="trending-down" class="icon-inline"></i> Impacto recordatorios</div><div class="hb-val">–73% no-shows</div></div>
          </div>
        </div>
      </div>

      <div id="doc-notif" class="doc-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Notificaciones</div></div></div>
        <div class="card">
          <div class="notif-list">
            <div class="notif-item"><div class="notif-icon ni-yellow"><i data-lucide="alert-triangle"></i></div><div class="notif-text"><div class="nt-title">Posible no-show detectado</div><div class="nt-body">Sof&iacute;a Mendez (11:30 AM) no ha confirmado. Recordatorio autom&aacute;tico enviado.</div><div class="nt-time">Hace 30 min</div></div></div>
            <div class="notif-item"><div class="notif-icon ni-blue"><i data-lucide="calendar"></i></div><div class="notif-text"><div class="nt-title">Nueva cita agendada</div><div class="nt-body">Luc&iacute;a Paredes agend&oacute; una cita para el 26 Jun a las 09:00 AM</div><div class="nt-time">Hace 2 horas</div></div></div>
          </div>
        </div>
      </div>

      <div id="doc-detalle" class="doc-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Detalle de Cita</div><div class="page-subtitle">Consulta en curso</div></div></div>
        <div class="grid-2">
          <div class="card">
            <div class="section-title mb8"><i data-lucide="users" class="icon-inline"></i> Informaci&oacute;n del Paciente</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
              <div style="font-size:.9rem;"><strong>Nombre:</strong> Ana Torres</div>
              <div style="font-size:.9rem;"><strong>Edad:</strong> 34 a&ntilde;os</div>
              <div style="font-size:.9rem;"><strong>Contacto:</strong> +593 99 812 3456</div>
              <div style="font-size:.9rem;"><strong>Email:</strong> ana.torres@email.com</div>
            </div>
            <div class="section-title mb8" style="margin-top:20px;"><i data-lucide="calendar" class="icon-inline"></i> Detalles de la Cita</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
              <div style="font-size:.9rem;"><strong>Tipo:</strong> Ecograf&iacute;a p&eacute;lvica</div>
              <div style="font-size:.9rem;"><strong>Duraci&oacute;n:</strong> 45 minutos</div>
              <div style="font-size:.9rem;"><strong>Hora:</strong> 10:00 AM</div>
              <div style="font-size:.9rem;"><strong>Estado:</strong> <span class="status-badge badge-blue">En curso</span></div>
            </div>
          </div>
          <div class="card">
            <div class="section-title mb8"><i data-lucide="file-text" class="icon-inline"></i> Historial M&eacute;dico Relevante</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
              <div style="background:var(--bg);border-radius:8px;padding:10px 12px;font-size:.82rem;"><strong>18 Jun 2026</strong> &ndash; Control prenatal &middot; Resultados normales. Peso: 62 kg.</div>
              <div style="background:var(--bg);border-radius:8px;padding:10px 12px;font-size:.82rem;"><strong>04 Jun 2026</strong> &ndash; Ecograf&iacute;a obst&eacute;trica &middot; Semana 28. Desarrollo fetal normal.</div>
              <div style="background:var(--bg);border-radius:8px;padding:10px 12px;font-size:.82rem;"><strong>15 May 2026</strong> &ndash; An&aacute;lisis de laboratorio &middot; Hemoglobina: 12.5 g/dL. Sin anomal&iacute;as.</div>
            </div>
            <div class="section-title mb8" style="margin-top:20px;"><i data-lucide="file-text" class="icon-inline"></i> Notas de consulta</div>
            <textarea style="width:100%;min-height:100px;border:2px solid var(--border);border-radius:8px;padding:10px 14px;font-size:.875rem;font-family:inherit;resize:vertical;outline:none;" placeholder="Escriba las notas de la consulta aqu&iacute;..."></textarea>
            <div style="margin-top:12px;text-align:right;"><button class="btn-sm" style="background:var(--success);padding:10px 24px;font-size:.9rem;">Finalizar consulta</button></div>
          </div>
        </div>
      </div>

    </main>
  </div>
</div>`;
}
