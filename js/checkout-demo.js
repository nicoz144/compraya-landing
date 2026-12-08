(() => {
  const botonFinalizar = document.getElementById("finalizar-compra");
  if (!botonFinalizar) return;

  const formatoARS = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

  // Crear modal de pago simulado (checkout demo estático)
  const modalPago = document.createElement("dialog");
  modalPago.id = "dialogo-checkout";
  modalPago.setAttribute("aria-labelledby", "titulo-checkout");
  modalPago.innerHTML = `
    <button type="button" id="cerrar-checkout" class="cerrar-login" aria-label="Cerrar pago">×</button>
    <p class="etiqueta">CHECKOUT DE DEMOSTRACIÓN</p>
    <h2 id="titulo-checkout">Finalizar compra</h2>
    <p class="nota-login">Simulación de pago estático. No se realizan cobros reales.</p>
    <p id="resumen-checkout" style="font-weight: 700; margin: 10px 0;"></p>
    <form id="formulario-checkout" class="formulario-login">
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

  function obtenerItemsCarrito() {
    if (typeof carrito !== "undefined" && Array.isArray(carrito.items)) {
      return carrito.items;
    }
    try {
      const guardado = JSON.parse(localStorage.getItem("compraya_carrito") || "[]");
      return Array.isArray(guardado) ? guardado : [];
    } catch {
      return [];
    }
  }

  function calcularTotal(items) {
    return items.reduce((acc, item) => acc + Number(item.precio || 0) * Number(item.cantidad || 1), 0);
  }

  // Clonar el botón para limpiar cualquier listener previo que intente llamar a /api/pedidos
  const nuevoBotonFinalizar = botonFinalizar.cloneNode(true);
  botonFinalizar.parentNode.replaceChild(nuevoBotonFinalizar, botonFinalizar);

  nuevoBotonFinalizar.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopImmediatePropagation();

    const items = obtenerItemsCarrito();
    if (!items.length) {
      const msgCarrito = document.getElementById("mensaje-carrito");
      if (msgCarrito) msgCarrito.textContent = "Agregá al menos un producto al carrito antes de finalizar.";
      return;
    }

    const total = calcularTotal(items);
    const unidades = items.reduce((acc, i) => acc + Number(i.cantidad || 1), 0);
    resumenCheckout.textContent = `Total a pagar (${unidades} ${unidades === 1 ? "unidad" : "unidades"}): ${formatoARS.format(total)}`;
    mensajeCheckout.textContent = "";

    const panelCarrito = document.getElementById("carrito");
    if (panelCarrito && panelCarrito.open) panelCarrito.close();

    if (typeof modalPago.showModal === "function") {
      modalPago.showModal();
    } else {
      modalPago.setAttribute("open", "");
    }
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

    const items = obtenerItemsCarrito();
    const total = calcularTotal(items);
    const numeroPedido = "CY-" + Math.floor(100000 + Math.random() * 900000);

    // Guardar pedido en localStorage para el historial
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

    // Vaciar carrito local
    if (typeof carrito !== "undefined") {
      if (typeof carrito.vaciar === "function") {
        carrito.vaciar();
      } else if (Array.isArray(carrito.items)) {
        carrito.items.length = 0;
      }
    }
    localStorage.removeItem("compraya_carrito");

    if (typeof actualizarCarrito === "function") {
      actualizarCarrito(`¡Pedido ${numeroPedido} confirmado por ${formatoARS.format(total)}!`);
    } else {
      const contador = document.getElementById("cantidad-carrito");
      if (contador) contador.textContent = "0";
    }

    formCheckout.reset();
    if (typeof modalPago.close === "function") modalPago.close();
    else modalPago.removeAttribute("open");

    const panelCarrito = document.getElementById("carrito");
    if (panelCarrito && typeof panelCarrito.showModal === "function") {
      panelCarrito.showModal();
    }
    const msgCarrito = document.getElementById("mensaje-carrito");
    if (msgCarrito) {
      msgCarrito.textContent = `¡Compra confirmada! Pedido #${numeroPedido} a nombre de ${nombre} (${formatoARS.format(total)}).`;
    }
  });
})();
