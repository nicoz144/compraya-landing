(() => {
  const dialogoLogin = document.getElementById("dialogo-login");
  const abrirLoginBtn = document.getElementById("abrir-login");
  const cerrarLoginBtn = document.getElementById("cerrar-login");
  const cerrarSesionBtn = document.getElementById("cerrar-sesion");
  const usuarioActualEl = document.getElementById("usuario-actual");
  const enlaceHistorial = document.getElementById("enlace-historial");
  const formLogin = document.getElementById("formulario-login");
  const alternarLoginBtn = document.getElementById("alternar-login");
  const campoNombre = document.getElementById("campo-nombre");
  const tituloLogin = document.getElementById("titulo-login");
  const enviarLoginBtn = document.getElementById("enviar-login");
  const mensajeLogin = document.getElementById("mensaje-login");

  if (!dialogoLogin || !formLogin) return;

  let modoRegistro = false;

  function renderizarSesion() {
    const sesion = JSON.parse(localStorage.getItem("compraya_usuario") || "null");
    if (sesion && sesion.email) {
      if (usuarioActualEl) {
        usuarioActualEl.textContent = `Hola, ${sesion.nombre || sesion.email}`;
        usuarioActualEl.hidden = false;
      }
      if (abrirLoginBtn) abrirLoginBtn.hidden = true;
      if (cerrarSesionBtn) cerrarSesionBtn.hidden = false;
      if (enlaceHistorial) enlaceHistorial.hidden = false;
    } else {
      if (usuarioActualEl) usuarioActualEl.hidden = true;
      if (abrirLoginBtn) abrirLoginBtn.hidden = false;
      if (cerrarSesionBtn) cerrarSesionBtn.hidden = true;
      if (enlaceHistorial) enlaceHistorial.hidden = true;
    }
  }

  if (abrirLoginBtn) {
    abrirLoginBtn.addEventListener("click", () => {
      if (mensajeLogin) mensajeLogin.textContent = "";
      if (typeof dialogoLogin.showModal === "function") dialogoLogin.showModal();
      else dialogoLogin.setAttribute("open", "");
    });
  }

  if (cerrarLoginBtn) {
    cerrarLoginBtn.addEventListener("click", () => {
      if (typeof dialogoLogin.close === "function") dialogoLogin.close();
      else dialogoLogin.removeAttribute("open");
    });
  }

  if (alternarLoginBtn) {
    alternarLoginBtn.addEventListener("click", () => {
      modoRegistro = !modoRegistro;
      if (campoNombre) campoNombre.hidden = !modoRegistro;
      if (tituloLogin) tituloLogin.textContent = modoRegistro ? "Crear cuenta" : "Iniciar sesión";
      if (enviarLoginBtn) enviarLoginBtn.textContent = modoRegistro ? "Registrarme" : "Ingresar";
      alternarLoginBtn.textContent = modoRegistro
        ? "¿Ya tenés cuenta? Iniciá sesión"
        : "¿No tenés cuenta? Registrate";
      if (mensajeLogin) mensajeLogin.textContent = "";
    });
  }

  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombreInput = document.getElementById("login-nombre");
    const emailInput = document.getElementById("login-email");
    const claveInput = document.getElementById("login-clave");

    const email = emailInput ? emailInput.value.trim() : "";
    const clave = claveInput ? claveInput.value : "";
    const nombre = (nombreInput && nombreInput.value.trim()) || email.split("@")[0] || "Cliente";

    if (!email.includes("@") || clave.length < 8) {
      if (mensajeLogin) mensajeLogin.textContent = "Ingresá un correo válido y una contraseña de al menos 8 caracteres.";
      return;
    }

    localStorage.setItem("compraya_usuario", JSON.stringify({ nombre, email }));
    formLogin.reset();
    if (typeof dialogoLogin.close === "function") dialogoLogin.close();
    else dialogoLogin.removeAttribute("open");

    renderizarSesion();
    window.dispatchEvent(new Event("compraya:sesion"));
  });

  if (cerrarSesionBtn) {
    cerrarSesionBtn.addEventListener("click", () => {
      localStorage.removeItem("compraya_usuario");
      renderizarSesion();
      window.dispatchEvent(new Event("compraya:sesion"));
    });
  }

  renderizarSesion();
})();
