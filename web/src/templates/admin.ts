export function adminTemplate(): string {
  return `
<div id="app-admin" class="screen">
  <div class="app-shell">
    <aside class="sidebar">
      <div class="sidebar-logo"><div class="logo">Med<span>Sync</span></div></div>
      <div class="sidebar-user"><div class="name">Ana Rodr&iacute;guez</div><div class="role">Gerente Hospitalaria</div></div>
      <div class="nav-section">
        <div class="nav-label">Gesti&oacute;n</div>
        <div class="nav-item active" data-view="admin-dashboard"><span class="ni"><i data-lucide="bar-chart-3"></i></span> Dashboard</div>
        <div class="nav-item" data-view="admin-servicios"><span class="ni"><i data-lucide="building-2"></i></span> Servicios</div>
        <div class="nav-item" data-view="admin-prediccion"><span class="ni"><i data-lucide="sparkles"></i></span> Predicci&oacute;n IA</div>
        <div class="nav-item" data-view="admin-reportes"><span class="ni"><i data-lucide="file-text"></i></span> Reportes</div>
        <div class="nav-label">Juli&aacute;n &middot; Radiolog&iacute;a</div>
        <div class="nav-item" data-view="admin-radiologia"><span class="ni"><i data-lucide="microscope"></i></span> Agenda Radiolog&iacute;a</div>
      </div>
      <div class="sidebar-bottom"><button class="logout-btn" data-logout><i data-lucide="log-out" class="icon-inline"></i> Cerrar sesi&oacute;n</button></div>
    </aside>
    <main class="main-area">

      <div id="admin-dashboard" class="admin-view">
        <div class="topbar"><div><div class="page-title">Dashboard Operacional</div><div class="page-subtitle">Hospital Metropolitano &middot; Tiempo real</div></div><div class="flex gap8"><button class="btn-outline"><i data-lucide="download" class="icon-inline"></i> Exportar</button><button class="btn-sm"><i data-lucide="refresh-cw" class="icon-inline"></i> Actualizar</button></div></div>
        <div class="grid-4 mb16">
          <div class="stat-card"><div class="stat-icon"><i data-lucide="building-2"></i></div><div class="stat-val">342</div><div class="stat-lbl">Citas hoy</div></div>
          <div class="stat-card"><div class="stat-icon text-warning"><i data-lucide="clock"></i></div><div class="stat-val">18 min</div><div class="stat-lbl">Espera promedio</div></div>
          <div class="stat-card"><div class="stat-icon text-success"><i data-lucide="trending-down"></i></div><div class="stat-val" style="color:var(--success);">8.2%</div><div class="stat-lbl">Tasa no-show</div></div>
          <div class="stat-card"><div class="stat-icon"><i data-lucide="stethoscope"></i></div><div class="stat-val">47</div><div class="stat-lbl">M&eacute;dicos activos</div></div>
        </div>
        <div class="grid-2 mb16">
          <div class="card">
            <div class="section-title mb8">Saturaci&oacute;n por servicio</div>
            <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Urgencias</span><span style="color:var(--danger);font-weight:700;">88%</span></div><div class="sat-bar"><div class="sat-fill" style="width:88%;background:var(--danger);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Ginecolog&iacute;a</span><span style="color:var(--warning);font-weight:700;">62%</span></div><div class="sat-bar"><div class="sat-fill" style="width:62%;background:var(--warning);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Radiolog&iacute;a</span><span style="color:var(--warning);font-weight:700;">55%</span></div><div class="sat-bar"><div class="sat-fill" style="width:55%;background:var(--warning);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Gastroenterolog&iacute;a</span><span style="color:var(--success);font-weight:700;">28%</span></div><div class="sat-bar"><div class="sat-fill" style="width:28%;background:var(--success);"></div></div></div>
              <div><div class="flex justify-between mb8" style="font-size:.82rem;"><span>Terapia F&iacute;sica</span><span style="color:var(--success);font-weight:700;">40%</span></div><div class="sat-bar"><div class="sat-fill" style="width:40%;background:var(--success);"></div></div></div>
            </div>
          </div>
          <div class="card">
            <div class="section-title mb8">Demanda diaria (esta semana)</div>
            <div class="chart-wrap"><div class="chart-bar-wrap" style="height:120px;">
              <div class="chart-bar" style="height:65%;background:var(--primary);"><span class="bar-val">220</span><span class="bar-label">Lun</span></div>
              <div class="chart-bar" style="height:80%;background:var(--primary);"><span class="bar-val">270</span><span class="bar-label">Mar</span></div>
              <div class="chart-bar" style="height:100%;background:var(--accent);"><span class="bar-val">342</span><span class="bar-label">Hoy</span></div>
              <div class="chart-bar" style="height:70%;background:#dde4ee;"><span class="bar-val">~235</span><span class="bar-label">Jue</span></div>
              <div class="chart-bar" style="height:60%;background:#dde4ee;"><span class="bar-val">~200</span><span class="bar-label">Vie</span></div>
            </div></div>
            <div class="highlight-box mt8"><div class="hb-label"><i data-lucide="sparkles" class="icon-inline"></i> Predicci&oacute;n IA</div><div class="hb-val">Pico ma&ntilde;ana: ~285 citas</div></div>
          </div>
        </div>
        <div class="card">
          <div class="section-header"><div class="section-title">Alertas Operativas</div><span class="see-all">Ver todas</span></div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div style="background:#FDEDEC;border-radius:8px;padding:12px 16px;border-left:4px solid var(--danger);display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:.875rem;color:var(--danger);"><i data-lucide="alert-circle" class="icon-inline"></i> Urgencias al 88% – Riesgo de colapso</div><div style="font-size:.78rem;color:var(--muted);">Habilitar sala auxiliar B &middot; Capacidad: +15 pacientes</div></div><button class="btn-sm" style="background:var(--danger);">Tomar acci&oacute;n</button></div>
            <div style="background:#FEF9E7;border-radius:8px;padding:12px 16px;border-left:4px solid var(--warning);display:flex;justify-content:space-between;align-items:center;"><div><div style="font-weight:700;font-size:.875rem;color:var(--warning);"><i data-lucide="alert-triangle" class="icon-inline"></i> Pico en Ginecolog&iacute;a (14:00–16:00)</div><div style="font-size:.78rem;color:var(--muted);">Redistribuir 8 pacientes a Cl&iacute;nica del Sol</div></div><button class="btn-sm" style="background:var(--warning);">Redistribuir</button></div>
          </div>
        </div>
      </div>

      <div id="admin-servicios" class="admin-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Servicios y Recursos</div><div class="page-subtitle">Capacidad operativa en tiempo real</div></div></div>
        <div class="grid-3">
          <div class="card"><div style="margin-bottom:8px;"><i data-lucide="siren" style="width:32px;height:32px;color:var(--danger);"></i></div><div style="font-weight:700;margin-bottom:4px;">Urgencias</div><div style="font-size:.8rem;color:var(--muted);margin-bottom:12px;">18/20 camas &middot; 4 m&eacute;dicos</div><div class="sat-bar"><div class="sat-fill" style="width:88%;background:var(--danger);"></div></div><div class="flex justify-between mt8" style="font-size:.75rem;color:var(--muted);"><span>88%</span><span style="color:var(--danger);font-weight:700;">Cr&iacute;tico</span></div></div>
          <div class="card"><div style="margin-bottom:8px;"><i data-lucide="stethoscope" style="width:32px;height:32px;color:var(--primary);"></i></div><div style="font-weight:700;margin-bottom:4px;">Ginecolog&iacute;a</div><div style="font-size:.8rem;color:var(--muted);margin-bottom:12px;">26/40 citas &middot; 3 m&eacute;dicos</div><div class="sat-bar"><div class="sat-fill" style="width:62%;background:var(--warning);"></div></div><div class="flex justify-between mt8" style="font-size:.75rem;color:var(--muted);"><span>62%</span><span style="color:var(--warning);font-weight:700;">Moderado</span></div></div>
          <div class="card"><div style="margin-bottom:8px;"><i data-lucide="scan" style="width:32px;height:32px;color:var(--primary);"></i></div><div style="font-weight:700;margin-bottom:4px;">Radiolog&iacute;a</div><div style="font-size:.8rem;color:var(--muted);margin-bottom:12px;">3 equipos &middot; 6 t&eacute;cnicos</div><div class="sat-bar"><div class="sat-fill" style="width:55%;background:var(--warning);"></div></div><div class="flex justify-between mt8" style="font-size:.75rem;color:var(--muted);"><span>55%</span><span style="color:var(--warning);font-weight:700;">Moderado</span></div></div>
          <div class="card"><div style="margin-bottom:8px;"><i data-lucide="activity" style="width:32px;height:32px;color:var(--primary);"></i></div><div style="font-weight:700;margin-bottom:4px;">Terapia F&iacute;sica</div><div style="font-size:.8rem;color:var(--muted);margin-bottom:12px;">8 terapeutas &middot; 40 cupos</div><div class="sat-bar"><div class="sat-fill" style="width:40%;background:var(--success);"></div></div><div class="flex justify-between mt8" style="font-size:.75rem;color:var(--muted);"><span>40%</span><span style="color:var(--success);font-weight:700;">&check; &Oacute;ptimo</span></div></div>
          <div class="card"><div style="margin-bottom:8px;"><i data-lucide="heart-pulse" style="width:32px;height:32px;color:var(--primary);"></i></div><div style="font-weight:700;margin-bottom:4px;">Gastroenterolog&iacute;a</div><div style="font-size:.8rem;color:var(--muted);margin-bottom:12px;">5 m&eacute;dicos &middot; 60 cupos</div><div class="sat-bar"><div class="sat-fill" style="width:28%;background:var(--success);"></div></div><div class="flex justify-between mt8" style="font-size:.75rem;color:var(--muted);"><span>28%</span><span style="color:var(--success);font-weight:700;">&check; &Oacute;ptimo</span></div></div>
          <div class="card"><div style="margin-bottom:8px;"><i data-lucide="pill" style="width:32px;height:32px;color:var(--primary);"></i></div><div style="font-weight:700;margin-bottom:4px;">Medicina General</div><div style="font-size:.8rem;color:var(--muted);margin-bottom:12px;">6 m&eacute;dicos &middot; 80 cupos</div><div class="sat-bar"><div class="sat-fill" style="width:48%;background:var(--success);"></div></div><div class="flex justify-between mt8" style="font-size:.75rem;color:var(--muted);"><span>48%</span><span style="color:var(--success);font-weight:700;">&check; &Oacute;ptimo</span></div></div>
        </div>
      </div>

      <div id="admin-prediccion" class="admin-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Predicci&oacute;n de Demanda</div><div class="page-subtitle">Modelo de IA &middot; Pr&oacute;ximas 4 semanas</div></div></div>
        <div class="card mb16">
          <div class="section-title mb8">Proyecci&oacute;n de citas por semana</div>
          <div class="chart-wrap" style="padding-bottom:28px;"><div class="chart-bar-wrap" style="height:140px;">
            <div class="chart-bar" style="height:65%;background:var(--primary);"><span class="bar-val">1,540</span><span class="bar-label">S.Actual</span></div>
            <div class="chart-bar" style="height:78%;background:#5b9bd5;opacity:.85;"><span class="bar-val">1,850</span><span class="bar-label">S+1</span></div>
            <div class="chart-bar" style="height:90%;background:#5b9bd5;opacity:.7;"><span class="bar-val">2,130</span><span class="bar-label">S+2</span></div>
            <div class="chart-bar" style="height:85%;background:#5b9bd5;opacity:.55;"><span class="bar-val">2,010</span><span class="bar-label">S+3</span></div>
          </div></div>
        </div>
        <div class="grid-2">
          <div class="card"><div class="section-title mb8"><i data-lucide="shield-alert" class="icon-inline"></i> Factores de riesgo</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              <div style="background:#FDEDEC;border-radius:8px;padding:10px 12px;border-left:3px solid var(--danger);font-size:.82rem;"><strong>Feriado 10 Jul</strong> — Pico post-feriado: +35% el 11 Jul</div>
              <div style="background:#FEF9E7;border-radius:8px;padding:10px 12px;border-left:3px solid var(--warning);font-size:.82rem;"><strong>Temporada gripal</strong> — Medicina General: +22%</div>
              <div style="background:#E8F8F2;border-radius:8px;padding:10px 12px;border-left:3px solid var(--success);font-size:.82rem;"><strong>Terapia F&iacute;sica</strong> — Demanda estable hasta S+4</div>
            </div>
          </div>
          <div class="card"><div class="section-title mb8"><i data-lucide="lightbulb" class="icon-inline"></i> Recomendaciones IA</div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              <div style="background:#EEF5FC;border-radius:8px;padding:10px 12px;font-size:.82rem;"><strong>Urgencias:</strong> Activar sala B para semana S+1</div>
              <div style="background:#EEF5FC;border-radius:8px;padding:10px 12px;font-size:.82rem;"><strong>Ginecolog&iacute;a:</strong> Redistribuir 15% de citas electivas</div>
              <div style="background:#EEF5FC;border-radius:8px;padding:10px 12px;font-size:.82rem;"><strong>Medicina Gral.:</strong> Contratar 2 m&eacute;dicos temporales S+2</div>
            </div>
          </div>
        </div>
      </div>

      <div id="admin-reportes" class="admin-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Reportes</div><div class="page-subtitle">Generaci&oacute;n y exportaci&oacute;n de an&aacute;lisis</div></div><button class="btn-sm"><i data-lucide="download" class="icon-inline"></i> Exportar CSV</button></div>
        <div class="card">
          <div class="flex gap8 mb16">
            <select class="search-select" style="border:2px solid var(--border);border-radius:8px;"><option>Junio 2026</option><option>Mayo 2026</option></select>
            <select class="search-select" style="border:2px solid var(--border);border-radius:8px;"><option>Todos los servicios</option><option>Urgencias</option><option>Ginecolog&iacute;a</option></select>
            <button class="btn-sm">Generar</button>
          </div>
          <table>
            <thead><tr><th>Servicio</th><th>Citas totales</th><th>Atendidas</th><th>No-shows</th><th>Espera prom.</th><th>Satisfacci&oacute;n</th></tr></thead>
            <tbody>
              <tr><td><strong>Urgencias</strong></td><td>1,240</td><td>1,108</td><td><span style="color:var(--danger);font-weight:700;">132 (10.6%)</span></td><td>35 min</td><td><i data-lucide="star" class="filled-star" style="width:14px;height:14px;display:inline;"></i> 3.8</td></tr>
              <tr><td><strong>Ginecolog&iacute;a</strong></td><td>870</td><td>810</td><td>60 (6.9%)</td><td>18 min</td><td><i data-lucide="star" class="filled-star" style="width:14px;height:14px;display:inline;"></i> 4.7</td></tr>
              <tr><td><strong>Radiolog&iacute;a</strong></td><td>640</td><td>605</td><td>35 (5.5%)</td><td>12 min</td><td><i data-lucide="star" class="filled-star" style="width:14px;height:14px;display:inline;"></i> 4.5</td></tr>
              <tr><td><strong>Terapia F&iacute;sica</strong></td><td>980</td><td>890</td><td>90 (9.2%)</td><td>8 min</td><td><i data-lucide="star" class="filled-star" style="width:14px;height:14px;display:inline;"></i> 4.6</td></tr>
              <tr><td><strong>Gastroenterolog&iacute;a</strong></td><td>430</td><td>418</td><td>12 (2.8%)</td><td>10 min</td><td><i data-lucide="star" class="filled-star" style="width:14px;height:14px;display:inline;"></i> 4.9</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Radiology view: also accessible from the coordinator role (coord-radiologia in coordinator.ts) -->
      <div id="admin-radiologia" class="admin-view" style="display:none;">
        <div class="topbar"><div><div class="page-title">Servicio de Radiolog&iacute;a e Imagen</div><div class="page-subtitle">Juli&aacute;n – Coordinador &middot; 25 Jun 2026</div></div></div>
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
