(() => {
  const seccionHistorial = document.getElementById("historial");
  const listaPedidos = document.getElementById("lista-pedidos");
  const mensajePedidos = document.getElementById("mensaje-pedidos");
  const enlaceHistorial = document.getElementById("enlace-historial");

  if (!seccionHistorial || !listaPedidos) return;

  const formatoARS = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

  function renderizarHistorial() {
    const sesion = JSON.parse(localStorage.getItem("compraya_usuario") || "null");
    const pedidos = JSON.parse(localStorage.getItem("compraya_pedidos") || "[]");

    if (!sesion) {
      seccionHistorial.hidden = true;
      return;
    }

    seccionHistorial.hidden = false;

    if (!pedidos.length) {
      if (mensajePedidos) mensajePedidos.textContent = "Todavía no realizaste compras simuladas en este navegador.";
      listaPedidos.innerHTML = "";
      return;
    }

    if (mensajePedidos) mensajePedidos.textContent = `Tenés ${pedidos.length} pedido${pedidos.length === 1 ? "" : "s"} registrado${pedidos.length === 1 ? "" : "s"}.`;
    listaPedidos.innerHTML = "";

    pedidos.forEach((pedido) => {
      const card = document.createElement("article");
      card.className = "producto-card";
      card.style.marginBottom = "12px";
      card.innerHTML = `
        <p class="categoria">PEDIDO #${pedido.id} · ${pedido.fecha || ""}</p>
        <h3>${pedido.cliente || sesion.nombre} — ${formatoARS.format(Number(pedido.total) || 0)}</h3>
        <p class="stock">Comprobante enviado a: ${pedido.email || sesion.email}</p>
      `;
      listaPedidos.appendChild(card);
    });
  }

  if (enlaceHistorial) {
    enlaceHistorial.addEventListener("click", () => {
      renderizarHistorial();
    });
  }

  window.addEventListener("compraya:sesion", renderizarHistorial);
  renderizarHistorial();
})();
