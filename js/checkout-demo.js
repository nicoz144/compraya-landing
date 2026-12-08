(() => {
  const formatoARS = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

  const modalPago = document.createElement("dialog");
  modalPago.id = "dialogo-checkout";
  modalPago.setAttribute("aria-labelledby", "titulo-checkout");
  modalPago.innerHTML = `
    <button type="button" id="cerrar-checkout" class="cerrar-login" aria-label="Cerrar pago">×</button>
    <p class="etiqueta">CHECKOUT DE DEMOSTRACIÓN</p>
    <h2 id="titulo-checkout">Finalizar compra</h2>
    <p class="nota-login">Simulación de pago estático. No se realizan cobros reales.</p>
    <p id="resumen-checkout" style="font-weight: 700; margin: 10px 0;"></p>
    <form id="formulario-checkout" class="formulario-login" novalidate>
      <label for="pago-nombre">Nombre del titular</label>
      <input id="pago-nombre" type="text" placeholder="Ej. Fabricio Zelaya" required maxlength="60" />

      <label for="pago-email">Correo para comprobante</label>
      <input id="pago-email" type="email" placeholder="tuemail@ejemplo.com" required maxlength="120" />

      <label for="pago-tarjeta">Tarjeta ficticia (16 dígitos)</label>
      <input id="pago-tarjeta" type="text" inputmode="numeric" placeholder="4509 0000 0000 1234" required maxlength="19" />

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <div>
          <label for="pago-vencimiento">Vencimiento</label>
          <input id="pago-vencimiento" type="text" placeholder="12/29" required maxlength="5" />
        </div>
        <div>
          <label for="pago-cvv">Código</label>
          <input id="pago-cvv" type="text" inputmode="numeric" placeholder="123" required maxlength="4" />
        </div>
      </div>

      <p id="mensaje-checkout" role="status" aria-live="polite"></p>
      <button type="submit" class="boton">Confirmar pedido</button>
    </form>
  `;
  document.body.appendChild(modalPago);

  const cerrarBtn = modalPago.querySelector("#cerrar-checkout");
  const formCheckout = modalPago.querySelector("#formulario-checkout");
  const resumenCheckout = modalPago.querySelector("#resumen-checkout");
  const mensajeCheckout = modalPago.querySelector("#mensaje-checkout");

  function obtenerItemsActivos() {
    if (typeof carrito !== "undefined" && typeof carrito.obtenerItems === "function") {
      return carrito.obtenerItems();
    }
    try {
      return JSON.parse(localStorage.getItem("compraya_carrito") || "[]");
    } catch {
      return [];
    }
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#finalizar-compra");
    if (!btn) return;

    e.preventDefault();
    const items = obtenerItemsActivos();
    if (!items.length) {
      const msgCarrito = document.getElementById("mensaje-carrito");
      if (msgCarrito) msgCarrito.textContent = "Agregá al menos un producto al carrito antes de finalizar.";
      return;
    }

    const total = items.reduce((acc, i) => acc + Number(i.precio) * Number(i.cantidad), 0);
    const unidades = items.reduce((acc, i) => acc + Number(i.cantidad), 0);

    resumenCheckout.textContent = `Total a pagar (${unidades} ${unidades === 1 ? "unidad" : "unidades"}): ${formatoARS.format(total)}`;
    mensajeCheckout.textContent = "";

    const sesion = JSON.parse(localStorage.getItem("compraya_usuario") || "null");
    if (sesion) {
      document.getElementById("pago-nombre").value = sesion.nombre || "";
      document.getElementById("pago-email").value = sesion.email || "";
    }

    const panelCarrito = document.getElementById("carrito");
    if (panelCarrito && panelCarrito.open) panelCarrito.close();

    if (typeof modalPago.showModal === "function") modalPago.showModal();
    else modalPago.setAttribute("open", "");
  });

  cerrarBtn.addEventListener("click", () => {
    if (typeof modalPago.close === "function") modalPago.close();
    else modalPago.removeAttribute("open");
  });

  formCheckout.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("pago-nombre").value.trim();
    const email = document.getElementById("pago-email").value.trim();
    const tarjeta = document.getElementById("pago-tarjeta").value.replace(/\s+/g, "");

    if (!nombre || !email.includes("@") || tarjeta.length < 12) {
      mensajeCheckout.textContent = "Completá nombre, un correo válido y al menos 12 dígitos de tarjeta ficticia.";
      return;
    }

    const items = [...obtenerItemsActivos()];
    const total = items.reduce((acc, i) => acc + Number(i.precio) * Number(i.cantidad), 0);
    const numeroPedido = "CY-" + Math.floor(100000 + Math.random() * 900000);

    try {
      const pedidosPrevios = JSON.parse(localStorage.getItem("compraya_pedidos") || "[]");
      pedidosPrevios.unshift({
        id: numeroPedido,
        fecha: new Date().toLocaleDateString("es-AR"),
        cliente: nombre,
        email,
        total,
        items
      });
      localStorage.setItem("compraya_pedidos", JSON.stringify(pedidosPrevios));
    } catch {}

    if (typeof carrito !== "undefined" && typeof carrito.vaciar === "function") {
      carrito.vaciar();
    } else {
      localStorage.removeItem("compraya_carrito");
    }

    const textoConfirmacion = `¡Compra confirmada! Pedido #${numeroPedido} a nombre de ${nombre} (${formatoARS.format(total)}).`;
    if (typeof actualizarCarrito === "function") {
      actualizarCarrito(textoConfirmacion);
    }

    window.dispatchEvent(new Event("compraya:sesion"));
    formCheckout.reset();

    if (typeof modalPago.close === "function") modalPago.close();
    else modalPago.removeAttribute("open");

    const panelCarrito = document.getElementById("carrito");
    if (panelCarrito && typeof panelCarrito.showModal === "function") {
      panelCarrito.showModal();
    }

    const msgCarrito = document.getElementById("mensaje-carrito");
    if (msgCarrito) msgCarrito.textContent = textoConfirmacion;
  });
})();
