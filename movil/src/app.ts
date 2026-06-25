export function initApp(): void {
  setupLogin();
  setupNavigation();
  setupBookingModal();
  setupRating();
  setupCancel();
  setupRegister();
}

function setupLogin(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.id === 'btn-login') {
      showScreen('app-paciente');
    }
    if (target.closest('[data-logout]')) {
      showScreen('login');
    }
  });
}

function showScreen(screenId: string): void {
  document.querySelectorAll('.screen').forEach((s) => {
    (s as HTMLElement).style.display = 'none';
    s.classList.remove('active');
  });
  const screen = document.getElementById(screenId);
  if (screen) {
    screen.style.display = 'flex';
    screen.classList.add('active');
  }
}

function setupNavigation(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const navItem = target.closest('[data-view]') as HTMLElement | null;
    if (!navItem) return;

    const viewId = navItem.dataset.view!;

    document.querySelectorAll('.pat-view').forEach((v) => {
      (v as HTMLElement).style.display = 'none';
    });
    const view = document.getElementById(viewId);
    if (view) view.style.display = 'block';

    document.querySelectorAll('.bottom-nav-item').forEach((n) => n.classList.remove('active'));
    const bottomItem = document.querySelector(`.bottom-nav-item[data-view="${viewId}"]`);
    if (bottomItem) bottomItem.classList.add('active');
  });
}

interface BookingData {
  name: string;
  spec: string;
  loc: string;
  sat: number;
}

function setupBookingModal(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    const bookingTrigger = target.closest('[data-booking]') as HTMLElement | null;
    if (bookingTrigger) {
      e.stopPropagation();
      const data: BookingData = JSON.parse(bookingTrigger.dataset.booking!);
      openBooking(data);
      return;
    }

    if (target.id === 'btn-close-booking') {
      closeBooking();
      return;
    }

    if (target.id === 'btn-confirm-booking') {
      const step1 = document.getElementById('booking-step-1');
      const step2 = document.getElementById('booking-step-2');
      if (step1) step1.style.display = 'none';
      if (step2) step2.style.display = 'block';
      return;
    }

    if (target.id === 'btn-view-appointments') {
      closeBooking();
      document.querySelectorAll('.pat-view').forEach((v) => {
        (v as HTMLElement).style.display = 'none';
      });
      const appts = document.getElementById('pat-appointments');
      if (appts) appts.style.display = 'block';
      document.querySelectorAll('.bottom-nav-item').forEach((n) => n.classList.remove('active'));
      const btn = document.querySelector('.bottom-nav-item[data-view="pat-appointments"]');
      if (btn) btn.classList.add('active');
      return;
    }

    const modal = document.getElementById('bookingModal');
    if (target === modal) {
      closeBooking();
      return;
    }

    const timeSlot = target.closest('.time-slot[data-time]') as HTMLElement | null;
    if (timeSlot && !timeSlot.classList.contains('unavailable')) {
      document.querySelectorAll('.time-slot').forEach((t) => t.classList.remove('selected'));
      timeSlot.classList.add('selected');
      return;
    }

    const calDay = target.closest('.cal-day[data-selectable]') as HTMLElement | null;
    if (calDay) {
      document.querySelectorAll('.cal-day').forEach((d) => d.classList.remove('selected'));
      calDay.classList.add('selected');
    }
  });
}

function openBooking(data: BookingData): void {
  const doctorName = document.getElementById('modal-doctor-name');
  const doctorInfo = document.getElementById('modal-doctor-info');
  const confirmDoctor = document.getElementById('confirm-doctor');
  const waitTime = document.getElementById('modal-wait-time');
  const step1 = document.getElementById('booking-step-1');
  const step2 = document.getElementById('booking-step-2');
  const modal = document.getElementById('bookingModal');

  if (doctorName) doctorName.textContent = 'Agendar con ' + data.name;
  if (doctorInfo) doctorInfo.textContent = data.spec + ' · ' + data.loc;
  if (confirmDoctor) confirmDoctor.textContent = data.name + ' – ' + data.spec;

  const waits: Record<number, string> = { 25: '8 minutos', 60: '22 minutos', 85: '45 minutos' };
  if (waitTime) waitTime.textContent = waits[data.sat] ?? '8 minutos';

  if (step1) step1.style.display = 'block';
  if (step2) step2.style.display = 'none';
  if (modal) modal.classList.add('open');
}

function closeBooking(): void {
  const modal = document.getElementById('bookingModal');
  if (modal) modal.classList.remove('open');
}

function setupRating(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    if (target.id === 'btn-send-rating') {
      alert('¡Gracias por tu valoración!');
      return;
    }

    const star = target.closest('.star') as HTMLElement | null;
    if (star && star.dataset.v) {
      const val = parseInt(star.dataset.v, 10);
      document.querySelectorAll('.star').forEach((s, i) => {
        s.classList.toggle('lit', i < val);
      });
    }
  });
}

function setupCancel(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const cancelBtn = target.closest('[data-cancel]') as HTMLElement | null;
    if (cancelBtn) {
      const doctor = cancelBtn.dataset.cancel;
      const confirmed = window.confirm(`¿Estás segura de cancelar la cita con ${doctor}? Esta acción no se puede deshacer.`);
      if (confirmed) {
        const card = cancelBtn.closest('.card');
        if (card) {
          card.remove();
          alert('Cita cancelada exitosamente.');
        }
      }
    }
  });
}

function setupRegister(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-register]')) {
      showScreen('register');
    }
    if (target.closest('[data-login-back]')) {
      showScreen('login');
    }
  });
}
