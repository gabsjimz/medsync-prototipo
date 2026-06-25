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
    <p style="font-size:.8rem;color:var(--muted);margin-bottom:12px;text-align:left;font-weight:600;">Ingresar como:</p>
    <div class="role-grid" style="grid-template-columns:1fr 1fr 1fr;">
      <div class="role-btn selected" data-role="Médico"><span class="icon"><i data-lucide="stethoscope" style="width:28px;height:28px;color:var(--primary);"></i></span><span class="label">M&eacute;dico</span></div>
      <div class="role-btn" data-role="Coordinador"><span class="icon"><i data-lucide="microscope" style="width:28px;height:28px;color:var(--primary);"></i></span><span class="label">Coordinador</span></div>
      <div class="role-btn" data-role="Administrador"><span class="icon"><i data-lucide="bar-chart-3" style="width:28px;height:28px;color:var(--primary);"></i></span><span class="label">Administrador</span></div>
    </div>
    <button class="btn-primary" id="btn-login">Ingresar a MedSync</button>
    <p style="font-size:.75rem;color:var(--muted);margin-top:12px;">&iquest;No tienes cuenta? <span style="color:var(--primary);cursor:pointer;font-weight:600;">Reg&iacute;strate gratis</span></p>
  </div>
</div>`;
}
