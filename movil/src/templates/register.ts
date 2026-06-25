export function registerTemplate(): string {
  return `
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
</div>`;
}
