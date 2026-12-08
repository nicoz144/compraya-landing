(() => {
  const lanzador = document.createElement("button");
  lanzador.type = "button";
  lanzador.className = "chat-lanzador";
  lanzador.setAttribute("aria-label", "Abrir asistente de CompraYa");
  lanzador.innerHTML = `<span class="chat-indicador" aria-hidden="true"></span><span>Tu guía CompraYa</span>`;

  const chat = document.createElement("aside");
  chat.className = "chat";
  chat.hidden = true;
  chat.setAttribute("aria-label", "Asistente virtual de CompraYa");
  chat.innerHTML = `
    <div class="chat-encabezado">
      <div class="chat-avatar" aria-hidden="true">⚡</div>
      <div>
        <h2>Tu guía CompraYa</h2>
        <p>En línea · Asesoramiento y combos PC</p>
      </div>
      <button type="button" id="cerrar-chat" aria-label="Cerrar asistente">×</button>
    </div>
    <div id="chat-mensajes" class="chat-mensajes" role="log" aria-live="polite"></div>
    <div class="chat-sugerencias">
      <button type="button" data-pregunta="Combo por $250000">Combo $250.000</button>
      <button type="button" data-pregunta="Auriculares en stock">Auriculares</button>
      <button type="button" data-pregunta="Placas de video">Placas de video</button>
      <button type="button" data-pregunta="Teclados y mouse">Periféricos</button>
    </div>
    <form id="chat-formulario" class="chat-formulario">
      <label class="solo-lectores" for="chat-input">Escribí tu consulta</label>
      <input id="chat-input" type="text" placeholder="Ej. teclado, mouse o combo por $250000…" autocomplete="off" />
      <button type="submit" aria-label="Enviar mensaje">→</button>
    </form>
    <p class="chat-pie">Consultá stock, precios o armá tu combo al instante.</p>
  `;

  document.body.append(lanzador, chat);

  const mensajes = chat.querySelector("#chat-mensajes");
  const input = chat.querySelector("#chat-input");

  function agregarMensaje(texto, esUsuario = false, productosSugeridos = []) {
    const burbuja = document.createElement("div");
    burbuja.className = esUsuario ? "chat-mensaje chat-usuario" : "chat-mensaje";
    burbuja.textContent = texto;

    productosSugeridos.forEach((prod) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `+ Agregar ${prod.nombre} (${formatoPrecio.format(prod.precio)})`;
      btn.addEventListener("click", () => {
        const ok = carrito.agregarProducto(prod);
        actualizarCarrito(ok ? `${prod.nombre} agregado desde el asistente.` : "Stock máximo alcanzado.");
        if (ok) abrirCarrito();
      });
      burbuja.appendChild(btn);
    });

    mensajes.appendChild(burbuja);
    mensajes.scrollTop = mensajes.scrollHeight;
  }

  function responder(consultaOriginal) {
    const texto = normalizarTexto(consultaOriginal).replace(/\bmause\b/g, "mouse");
    const catalogo = Array.isArray(productos) ? productos : [];

    if (!catalogo.length) {
      agregarMensaje("El catálogo se está cargando, probá de nuevo en un segundo.");
      return;
    }

    if (/^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey)\b/.test(texto)) {
      agregarMensaje("¡Hola! Soy tu guía de CompraYa. Podés preguntarme por teclados, mouse, auriculares, placas de video o pedirme un combo por presupuesto (ej. «combo por $250000»).");
      return;
    }

    const coincidenciaMonto = texto.match(/\$?\s*(\d[\d.,]*)/);
    if (texto.includes("combo") || texto.includes("presupuesto") || coincidenciaMonto) {
      const presupuesto = coincidenciaMonto ? Number(coincidenciaMonto[1].replace(/[.,]/g, "")) : 250000;
      const ordenados = [...catalogo].filter((p) => Number(p.stock) > 0).sort((a, b) => a.precio - b.precio);
      const combo = [];
      let acumulado = 0;

      for (const item of ordenados) {
        if (acumulado + item.precio <= presupuesto && combo.length < 4) {
          combo.push(item);
          acumulado += item.precio;
        }
      }

      if (!combo.length) {
        const masBarato = ordenados[0];
        agregarMensaje(
          `Con ${formatoPrecio.format(presupuesto)} no llegamos a cubrir un componente del catálogo. Nuestro producto más accesible hoy es ${masBarato.nombre} a ${formatoPrecio.format(masBarato.precio)}.`,
          false,
          [masBarato]
        );
        return;
      }

      agregarMensaje(
        `Armé este combo de ${combo.length} producto${combo.length > 1 ? "s" : ""} por ${formatoPrecio.format(acumulado)} (dentro de tu presupuesto de ${formatoPrecio.format(presupuesto)}):`,
        false,
        combo
      );
      return;
    }

    const sinonimos = [
      { palabras: ["placa", "placas", "grafica", "graficas", "video", "rtx", "gpu"], categoria: "Tarjetas gráficas" },
      { palabras: ["auricular", "auriculares", "headset", "audio"], categoria: "Auriculares" },
      { palabras: ["teclado", "teclados"], categoria: "Teclados" },
      { palabras: ["mouse", "raton"], categoria: "Mouse" },
      { palabras: ["monitor", "monitores", "pantalla"], categoria: "Monitores" },
      { palabras: ["notebook", "portatil", "portatiles", "laptop"], categoria: "Portátiles" },
      { palabras: ["microfono", "microfonos"], categoria: "Micrófonos" },
      { palabras: ["ssd", "disco", "discos", "almacenamiento"], categoria: "Discos SSD" },
      { palabras: ["joystick", "joysticks", "mando", "control"], categoria: "Joysticks" },
      { palabras: ["webcam", "camara"], categoria: "Webcams" },
      { palabras: ["parlante", "parlantes"], categoria: "Parlantes" }
    ];

    const categoriaDetectada = sinonimos.find((s) => s.palabras.some((p) => texto.includes(p)));
    const palabrasClave = texto.split(/\s+/).filter((p) => p.length > 2 && p !== "stock" && p !== "con" && p !== "los" && p !== "las");

    const resultados = catalogo.filter((p) => {
      if (categoriaDetectada && p.categoria === categoriaDetectada.categoria) return true;
      const info = normalizarTexto(`${p.nombre} ${p.categoria}`);
      return palabrasClave.length > 0 && palabrasClave.every((palabra) => info.includes(palabra));
    });

    if (resultados.length) {
      const disponibles = resultados.filter((p) => Number(p.stock) > 0);
      agregarMensaje(
        `Encontré ${disponibles.length} opción${disponibles.length === 1 ? "" : "es"} en stock:`,
        false,
        disponibles.slice(0, 4)
      );
      return;
    }

    if (texto.includes("envio") || texto.includes("garantia") || texto.includes("pago")) {
      agregarMensaje("Hacemos envíos a todo el país en 24 a 72 hs hábiles, todos los productos cuentan con garantía oficial escrita y podés simular tu pago con tarjeta desde el carrito.");
      return;
    }

    agregarMensaje("No encontré ese producto exacto. Probá buscando por «teclado», «mouse», «auriculares», «placas de video» o pedime «combo por $250000».");
  }

  lanzador.addEventListener("click", () => {
    chat.hidden = !chat.hidden;
    if (!chat.hidden) input.focus();
  });

  chat.querySelector("#cerrar-chat").addEventListener("click", () => {
    chat.hidden = true;
    lanzador.focus();
  });

  chat.querySelectorAll(".chat-sugerencias button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pregunta = btn.dataset.pregunta;
      agregarMensaje(pregunta, true);
      responder(pregunta);
    });
  });

  chat.querySelector("#chat-formulario").addEventListener("submit", (e) => {
    e.preventDefault();
    const consulta = input.value.trim();
    if (!consulta) return;
    agregarMensaje(consulta, true);
    input.value = "";
    responder(consulta);
  });

  agregarMensaje("¡Hola! Soy tu guía de CompraYa. Consultame por productos en stock (teclado, mouse, auriculares, gráficas) o pedime un combo por presupuesto.");
})();
