export function loginTemplate(): string {
  return `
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
</div>`;
}
