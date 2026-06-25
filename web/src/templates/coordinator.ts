export function coordinatorTemplate(): string {
  return `
<div id="app-coordinador" class="screen">
  <div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-logo"><div class="logo">Med<span>Sync</span></div></div>
      <div class="sidebar-user">
        <div style="margin-bottom:6px;">
          <select id="coord-role-select" class="search-select" style="width:100%;border:2px solid var(--border);border-radius:8px;padding:6px 10px;font-size:.8rem;">
            <option value="veronica" selected>Ver&oacute;nica Salazar &ndash; Terapia F&iacute;sica</option>
            <option value="julian">Juli&aacute;n &ndash; Radiolog&iacute;a e Imagen</option>
          </select>
        </div>
        <div class="name" id="coord-user-name">Ver&oacute;nica Salazar</div>
        <div class="role" id="coord-user-role">Coordinadora &ndash; Terapia F&iacute;sica</div>
      </div>
      <div class="nav-section">
        <div class="nav-label">Servicio</div>
        <div class="nav-item active" data-view="coord-agenda"><span class="ni"><i data-lucide="calendar-days"></i></span> Agenda del Servicio</div>
        <div class="nav-item" data-view="coord-asistencia"><span class="ni"><i data-lucide="check-circle"></i></span> Control Asistencia</div>
        <div class="nav-item" data-view="coord-estadisticas"><span class="ni"><i data-lucide="bar-chart-3"></i></span> Estad&iacute;sticas</div>
        <div class="nav-item" data-view="coord-notif"><span class="ni"><i data-lucide="bell"></i></span> Notificaciones <span style="margin-left:auto;background:var(--danger);color:white;font-size:.65rem;padding:1px 6px;border-radius:10px;font-weight:700;">2</span></div>
        <div class="nav-label">Radiolog&iacute;a</div>
        <div class="nav-item" data-view="coord-radiologia"><span class="ni"><i data-lucide="microscope"></i></span> Agenda Radiolog&iacute;a</div>
      </div>
      <div class="sidebar-bottom"><button class="logout-btn" data-logout><i data-lucide="log-out" class="icon-inline"></i> Cerrar sesi&oacute;n</button></div>
    </aside>
    <main class="main-area">

      <div id="coord-agenda" class="coord-view">
        <div class="topbar"><div><div class="page-title">Agenda Terapia F&iacute;sica</div><div class="page-subtitle">8 terapeutas &middot; 25 Jun 2026</div></div><button class="btn-sm">+ Nuevo turno</button></div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="calendar"></i></div><div class="stat-val">38</div><div class="stat-lbl">Sesiones hoy</div></div>
          <div class="stat-card"><div class="stat-icon text-success"><i data-lucide="check-circle"></i></div><div class="stat-val">22</div><div class="stat-lbl">Completadas</div></div>
          <div class="stat-card"><div class="stat-icon text-danger"><i data-lucide="x-circle"></i></div><div class="stat-val">4</div><div class="stat-lbl">Ausentismos</div></div>
          <div class="stat-card"><div class="stat-icon text-warning"><i data-lucide="hourglass"></i></div><div class="stat-val">12</div><div class="stat-lbl">Pendientes</div></div>
        </div>
        <div class="card">
          <table>
            <thead><tr><th>Paciente</th><th>Terapeuta</th><th>Tipo sesi&oacute;n</th><th>Hora</th><th>Estado</th><th>Asistencia</th></tr></thead>
            <tbody>
              <tr><td><strong>Carlos Mej&iacute;a</strong><div style="font-size:.72rem;color:var(--muted);">Sesi&oacute;n 8/12</div></td><td>Lic. Romero</td><td>Rehabilitaci&oacute;n lumbar</td><td>09:00</td><td><span class="status-badge badge-green">Atendido</span></td><td><button class="btn-sm" style="background:var(--success);">&check; Presente</button></td></tr>
              <tr><td><strong>Luisa Fern&aacute;ndez</strong><div style="font-size:.72rem;color:var(--muted);">Sesi&oacute;n 3/10</div></td><td>Lic. Castro</td><td>Terapia de hombro</td><td>09:30</td><td><span class="status-badge badge-red">Ausentismo</span></td><td><button class="btn-sm" style="background:var(--danger);">&cross; Falta</button></td></tr>
              <tr><td><strong>Miguel Torres</strong><div style="font-size:.72rem;color:var(--muted);">Sesi&oacute;n 5/8</div></td><td>Lic. Romero</td><td>Recuperaci&oacute;n rodilla</td><td>10:00</td><td><span class="status-badge badge-blue">En curso</span></td><td><button class="btn-sm">Marcar</button></td></tr>
              <tr><td><strong>Ana Castillo</strong><div style="font-size:.72rem;color:var(--muted);">Sesi&oacute;n 1/15</div></td><td>Lic. Vega</td><td>Post-quir&uacute;rgica</td><td>10:30</td><td><span class="status-badge badge-yellow">Pendiente</span></td><td><button class="btn-sm">Marcar</button></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div id="coord-asistencia" class="coord-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Control de Asistencia</div><div class="page-subtitle">Adherencia terap&eacute;utica</div></div></div>
        <div class="grid-2">
          <div class="card">
            <div class="section-title mb8">Adherencia por paciente (Junio)</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Carlos Mej&iacute;a</span><span style="font-weight:700;color:var(--success);">85%</span></div><div class="sat-bar"><div class="sat-fill" style="width:85%;background:var(--success);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Luisa Fern&aacute;ndez</span><span style="font-weight:700;color:var(--danger);">45%</span></div><div class="sat-bar"><div class="sat-fill" style="width:45%;background:var(--danger);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Miguel Torres</span><span style="font-weight:700;color:var(--warning);">70%</span></div><div class="sat-bar"><div class="sat-fill" style="width:70%;background:var(--warning);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Ana Castillo</span><span style="font-weight:700;color:var(--success);">92%</span></div><div class="sat-bar"><div class="sat-fill" style="width:92%;background:var(--success);"></div></div></div>
            </div>
          </div>
          <div class="card">
            <div class="section-title mb8">Resumen del mes</div>
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
              <div class="highlight-box"><div class="hb-label">Sesiones programadas</div><div class="hb-val">980</div></div>
              <div class="highlight-box" style="background:#E8F8F2;border-left-color:var(--success);"><div class="hb-label">Sesiones completadas</div><div class="hb-val" style="color:var(--success);">890 (90.8%)</div></div>
              <div class="highlight-box" style="background:#FDEDEC;border-left-color:var(--danger);"><div class="hb-label">Ausentismos</div><div class="hb-val" style="color:var(--danger);">90 (9.2%)</div></div>
            </div>
          </div>
        </div>
      </div>

      <div id="coord-estadisticas" class="coord-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Estad&iacute;sticas del Servicio</div><div class="page-subtitle">Listo para presentar a direcci&oacute;n</div></div><button class="btn-sm"><i data-lucide="download" class="icon-inline"></i> Exportar reporte</button></div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="trending-up"></i></div><div class="stat-val">90.8%</div><div class="stat-lbl">Adherencia global</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="trophy"></i></div><div class="stat-val">72%</div><div class="stat-lbl">Ciclos completados</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="star"></i></div><div class="stat-val">4.6</div><div class="stat-lbl">Satisfacci&oacute;n</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="users"></i></div><div class="stat-val">48</div><div class="stat-lbl">Pacientes activos</div></div>
        </div>
        <div class="card">
          <div class="section-title mb8">Ausentismo semanal</div>
          <div class="chart-wrap"><div class="chart-bar-wrap" style="height:120px;">
            <div class="chart-bar" style="height:80%;background:var(--danger);"><span class="bar-val">18%</span><span class="bar-label">S1</span></div>
            <div class="chart-bar" style="height:60%;background:var(--warning);"><span class="bar-val">13%</span><span class="bar-label">S2</span></div>
            <div class="chart-bar" style="height:42%;background:var(--warning);"><span class="bar-val">9%</span><span class="bar-label">S3</span></div>
            <div class="chart-bar" style="height:22%;background:var(--success);"><span class="bar-val">5%</span><span class="bar-label">S4</span></div>
          </div></div>
          <div class="highlight-box mt12"><div class="hb-label"><i data-lucide="trending-down" class="icon-inline"></i> Impacto recordatorios autom&aacute;ticos MedSync</div><div class="hb-val">Reducci&oacute;n del 72% en ausentismo</div></div>
        </div>
      </div>

      <div id="coord-notif" class="coord-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Notificaciones</div></div></div>
        <div class="card">
          <div class="notif-list">
            <div class="notif-item"><div class="notif-icon ni-yellow"><i data-lucide="alert-triangle"></i></div><div class="notif-text"><div class="nt-title">Adherencia cr&iacute;tica</div><div class="nt-body">Luisa Fern&aacute;ndez ha faltado a 3 sesiones consecutivas. Adherencia cr&iacute;tica: 45%</div><div class="nt-time">Hace 1 hora</div></div></div>
            <div class="notif-item"><div class="notif-icon ni-blue"><i data-lucide="calendar"></i></div><div class="notif-text"><div class="nt-title">Nuevo paciente asignado</div><div class="nt-body">Pedro Ram&iacute;rez &ndash; Rehabilitaci&oacute;n lumbar &ndash; Inicio: 28 Jun</div><div class="nt-time">Hace 3 horas</div></div></div>
          </div>
        </div>
      </div>

      <div id="coord-radiologia" class="coord-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Servicio de Radiolog&iacute;a e Imagen</div><div class="page-subtitle">Juli&aacute;n &ndash; Coordinador &middot; 25 Jun 2026</div></div></div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="microscope"></i></div><div class="stat-val">3</div><div class="stat-lbl">Equipos activos</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="calendar"></i></div><div class="stat-val">24</div><div class="stat-lbl">Estudios hoy</div></div>
          <div class="stat-card"><div class="stat-icon text-warning"><i data-lucide="alert-triangle"></i></div><div class="stat-val">2</div><div class="stat-lbl">Sin preparaci&oacute;n</div></div>
          <div class="stat-card"><div class="stat-icon text-warning"><i data-lucide="clock"></i></div><div class="stat-val">12 min</div><div class="stat-lbl">Espera promedio</div></div>
        </div>
        <div class="grid-2">
          <div class="card">
            <div class="section-title mb8">Estado de equipos</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              <div style="background:var(--bg);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:.9rem;"><i data-lucide="monitor" class="icon-inline"></i> Tom&oacute;grafo 1</div><div style="font-size:.78rem;color:var(--muted);">Sala A</div></div><span class="status-badge badge-yellow">En uso (50 min)</span></div>
              <div style="background:var(--bg);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:.9rem;"><i data-lucide="radio" class="icon-inline"></i> Rayos X 1</div><div style="font-size:.78rem;color:var(--muted);">Sala B</div></div><span class="status-badge badge-green">Libre</span></div>
              <div style="background:var(--bg);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:.9rem;"><i data-lucide="scan-line" class="icon-inline"></i> Ec&oacute;grafo 1</div><div style="font-size:.78rem;color:var(--muted);">Sala C</div></div><span class="status-badge badge-blue">Pr&oacute;ximo: 11:00</span></div>
            </div>
          </div>
          <div class="card">
            <div class="section-title mb8">Pr&oacute;ximos estudios</div>
            <table>
              <thead><tr><th>Paciente</th><th>Tipo</th><th>Hora</th><th>Preparaci&oacute;n</th></tr></thead>
              <tbody>
                <tr><td>Mar&iacute;a L&oacute;pez</td><td>Tomograf&iacute;a</td><td>10:30</td><td><span class="status-badge badge-green">OK</span></td></tr>
                <tr><td>Pedro V&aacute;squez</td><td>Rayos X</td><td>10:45</td><td><span class="status-badge badge-green">OK</span></td></tr>
                <tr><td>Rosa Camacho</td><td>Ecograf&iacute;a</td><td>11:00</td><td><span class="status-badge badge-yellow">Pendiente</span></td></tr>
                <tr><td>Luis Torres</td><td>Tomograf&iacute;a</td><td>11:30</td><td><span class="status-badge badge-red">Sin ayuno <i data-lucide="alert-triangle" class="icon-inline"></i></span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </main>
  </div>
</div>`;
}
