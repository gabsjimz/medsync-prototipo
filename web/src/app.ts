type Role = 'Médico' | 'Coordinador' | 'Administrador';

const ROLE_SCREEN_MAP: Record<Role, string> = {
  'Médico': 'app-medico',
  'Administrador': 'app-admin',
  'Coordinador': 'app-coordinador',
};

let currentRole: Role = 'Médico';

export function initApp(): void {
  setupRoleSelection();
  setupLogin();
  setupNavigation();
}

function setupRoleSelection(): void {
  document.addEventListener('click', (e) => {
    const roleBtn = (e.target as HTMLElement).closest('.role-btn') as HTMLElement | null;
    if (!roleBtn || !roleBtn.dataset.role) return;

    document.querySelectorAll('.role-btn').forEach((b) => b.classList.remove('selected'));
    roleBtn.classList.add('selected');
    currentRole = roleBtn.dataset.role as Role;
  });
}

function setupLogin(): void {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    if (target.id === 'btn-login') {
      showScreen(ROLE_SCREEN_MAP[currentRole] ?? 'app-medico');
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
    const prefix = viewId.split('-')[0];

    const viewClassMap: Record<string, string> = {
      doc: 'doc-view',
      admin: 'admin-view',
      coord: 'coord-view',
    };

    const viewClass = viewClassMap[prefix];
    if (!viewClass) return;

    document.querySelectorAll('.' + viewClass).forEach((v) => {
      (v as HTMLElement).style.display = 'none';
    });

    const view = document.getElementById(viewId);
    if (view) view.style.display = 'block';

    if (navItem.classList.contains('nav-item')) {
      const sidebar = navItem.closest('.sidebar');
      if (sidebar) {
        sidebar.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
        navItem.classList.add('active');
      }
    }
  });
}
