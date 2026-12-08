(() => {
  const CATALOGO_CHAT = [
    { id: 1, nombre: "MSI GeForce RTX 5080 16G The Mandalorian Edition OC", categoria: "Tarjetas gráficas", precio: 2150000, stock: 4, imagen: "images/productos/modelo-geforce-rtx-5080-16g-the-mandalorian-and-grogu-edition-oc.png" },
    { id: 2, nombre: "MSI GeForce RTX 5070 Ti 16G Gaming Trio OC", categoria: "Tarjetas gráficas", precio: 1580000, stock: 6, imagen: "images/productos/modelo-geforce-rtx-5070-ti-16g-gaming-trio-oc-tarjetas-graficas.png" },
    { id: 3, nombre: "MSI GeForce RTX 5060 Ti 16G Ventus 2X Plus", categoria: "Tarjetas gráficas", precio: 920000, stock: 8, imagen: "images/productos/modelo-geforce-rtx-5060-ti-16g-ventus-2x-plus-tarjetas-graficas.png" },
    { id: 4, nombre: "MSI GeForce RTX 5050 8G Ventus 2X OC", categoria: "Tarjetas gráficas", precio: 610000, stock: 10, imagen: "images/productos/modelo-geforce-rtx-5050-8g-ventus-2x-oc.png" },
    { id: 5, nombre: "Monitor MSI MAG 325CQRF QD 32\" Curvo QHD", categoria: "Monitores", precio: 690000, stock: 5, imagen: "images/productos/modelo-msi-mag-325cqrf-qd-monitores-gaming.png" },
    { id: 6, nombre: "Monitor MSI MAG 272PF X24 27\" 240Hz", categoria: "Monitores", precio: 485000, stock: 7, imagen: "images/productos/modelo-mag-272pf-x24-monitores-gaming.png" },
    { id: 7, nombre: "Monitor MSI MAG 245C X24 24\" Curvo", categoria: "Monitores", precio: 340000, stock: 9, imagen: "images/productos/modelo-mag-245c-x24-monitores-gaming.png" },
    { id: 8, nombre: "Notebook MSI Titan 18 HX Dragon Edition", categoria: "Portátiles", precio: 4890000, stock: 2, imagen: "images/productos/modelo-titan-18-hx-dragon-edition-draco-epic-a2wj-1292es-portatiles.png" },
    { id: 9, nombre: "Notebook MSI Cyborg 15 Gaming", categoria: "Portátiles", precio: 1750000, stock: 5, imagen: "images/productos/modelo-cyborg-15-b13wfkg-687xes-portatiles.png" },
    { id: 10, nombre: "Auriculares HyperX Cloud III Wireless", categoria: "Auriculares", precio: 245000, stock: 12, imagen: "images/productos/modelo-hyperx-cloud-iii-wireless-gaming-headset.jpg" },
    { id: 11, nombre: "Auriculares HyperX Cloud Alpha S", categoria: "Auriculares", precio: 189000, stock: 14, imagen: "images/productos/modelo-hyperx-cloud-alpha-s.jpg" },
    { id: 12, nombre: "Micrófono HyperX QuadCast 2 S USB", categoria: "Micrófonos", precio: 265000, stock: 8, imagen: "images/productos/modelo-hyperx-quadcast-2-s-usb-microphone.jpg" },
    { id: 13, nombre: "Teclado Mecánico Redragon Galatin Pro K719", categoria: "Teclados", precio: 118000, stock: 15, imagen: "images/productos/modelo-galatin-pro-k719-black.png" },
    { id: 14, nombre: "Teclado Mecánico Redragon Eisa K768 Pro", categoria: "Teclados", precio: 112000, stock: 11, imagen: "images/productos/modelo-eisa-k768-pro.png" },
    { id: 15, nombre: "Mouse Gamer Redragon Mirage Max M690", categoria: "Mouse", precio: 64000, stock: 18, imagen: "images/productos/modelo-mirage-max-m690.png" },
    { id: 16, nombre: "Mouse Pad Blizzard Overwatch XXL Desk Mat", categoria: "Mouse Pads", precio: 58000, stock: 20, imagen: "images/productos/modelo-blizzard-overwatch-xxl-gaming-mouse-pad-desk-mat.png" },
    { id: 17, nombre: "SSD MSI Spatium M571 PCIe 5.0 NVMe M.2 2TB", categoria: "Discos SSD", precio: 395000, stock: 9, imagen: "images/productos/modelo-spatium-m571-dlp-pcie-5-0-nvme-m-2-2tb-ssd.png" },
    { id: 18, nombre: "Joystick HyperX Clutch Gladiate RGB", categoria: "Joysticks", precio: 89000, stock: 13, imagen: "images/productos/modelo-hyperx-clutch-gladiate-rgb-gaming-controller.jpg" },
    { id: 19, nombre: "Webcam Logitech Brio 500 Full HD", categoria: "Webcams", precio: 195000, stock: 7, imagen: "images/productos/brio-500-webcam.png" },
    { id: 20, nombre: "Parlantes Gamer Redragon Airburst GS821", categoria: "Parlantes", precio: 76000, stock: 10, imagen: "images/productos/modelo-airburst-gs821.png" }
  ];

  const formatoARS = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

  function limpiarTexto(txt) {
    return String(txt).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es").trim();
  }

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
      btn.textContent = `+ Agregar ${prod.nombre} (${formatoARS.format(prod.precio)})`;
      btn.addEventListener("click", () => {
        if (typeof carrito !== "undefined" && typeof actualizarCarrito === "function") {
          const ok = carrito.agregarProducto(prod);
          actualizarCarrito(ok ? `${prod.nombre} agregado desde el asistente.` : "Stock máximo alcanzado.");
          if (ok && typeof abrirCarrito === "function") abrirCarrito();
        }
      });
      burbuja.appendChild(btn);
    });

    mensajes.appendChild(burbuja);
    mensajes.scrollTop = mensajes.scrollHeight;
  }

  function responder(consultaOriginal) {
    const texto = limpiarTexto(consultaOriginal).replace(/\bmause\b/g, "mouse");
    const catalogo = (typeof productos !== "undefined" && Array.isArray(productos) && productos.length > 0)
      ? productos
      : CATALOGO_CHAT;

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
          `Con ${formatoARS.format(presupuesto)} no llegamos a cubrir un componente del catálogo. Nuestro producto más accesible hoy es ${masBarato.nombre} a ${formatoARS.format(masBarato.precio)}.`,
          false,
          [masBarato]
        );
        return;
      }

      agregarMensaje(
        `Armé este combo de ${combo.length} producto${combo.length > 1 ? "s" : ""} por ${formatoARS.format(acumulado)} (dentro de tu presupuesto de ${formatoARS.format(presupuesto)}):`,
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

    const categoriasDetectadas = sinonimos
      .filter((s) => s.palabras.some((p) => texto.includes(p)))
      .map((s) => s.categoria);

    const palabrasClave = texto.split(/\s+/).filter((p) => p.length > 2 && p !== "stock" && p !== "con" && p !== "los" && p !== "las");

    const resultados = catalogo.filter((p) => {
      if (categoriasDetectadas.includes(p.categoria)) return true;
      const info = limpiarTexto(`${p.nombre} ${p.categoria}`);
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
