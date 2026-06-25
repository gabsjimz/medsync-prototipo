export function bookingModalTemplate(): string {
  return `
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
</div>`;
}
