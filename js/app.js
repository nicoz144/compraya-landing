const PRODUCTOS_ESTATICOS = [
  { id: 1, nombre: "MSI GeForce RTX 5080 16G The Mandalorian Edition OC", categoria: "Tarjetas gráficas", precio: 2150000, stock: 4, imagen: "images/productos/modelo-geforce-rtx-5080-16g-the-mandalorian-and-grogu-edition-oc.png", descripcion: "Placa de video NVIDIA GeForce RTX 5080 con 16 GB GDDR7 y edición coleccionista." },
  { id: 2, nombre: "MSI GeForce RTX 5070 Ti 16G Gaming Trio OC", categoria: "Tarjetas gráficas", precio: 1580000, stock: 6, imagen: "images/productos/modelo-geforce-rtx-5070-ti-16g-gaming-trio-oc-tarjetas-graficas.png", descripcion: "Gráfica de alto rendimiento con refrigeración triple ventilador TRI FROZR." },
  { id: 3, nombre: "MSI GeForce RTX 5060 Ti 16G Ventus 2X Plus", categoria: "Tarjetas gráficas", precio: 920000, stock: 8, imagen: "images/productos/modelo-geforce-rtx-5060-ti-16g-ventus-2x-plus-tarjetas-graficas.png", descripcion: "Ideal para gaming 1440p con 16 GB de memoria dedicada y diseño compacto." },
  { id: 4, nombre: "MSI GeForce RTX 5050 8G Ventus 2X OC", categoria: "Tarjetas gráficas", precio: 610000, stock: 10, imagen: "images/productos/modelo-geforce-rtx-5050-8g-ventus-2x-oc.png", descripcion: "Excelente relación precio-rendimiento para esports y creación de contenido." },
  { id: 5, nombre: "Monitor MSI MAG 325CQRF QD 32\" Curvo QHD", categoria: "Monitores", precio: 690000, stock: 5, imagen: "images/productos/modelo-msi-mag-325cqrf-qd-monitores-gaming.png", descripcion: "Panel curvo Quantum Dot QHD de 32 pulgadas y alta tasa de refresco." },
  { id: 6, nombre: "Monitor MSI MAG 272PF X24 27\" 240Hz", categoria: "Monitores", precio: 485000, stock: 7, imagen: "images/productos/modelo-mag-272pf-x24-monitores-gaming.png", descripcion: "Monitor competitivo de 27 pulgadas con respuesta ultrarrápida para shooters." },
  { id: 7, nombre: "Monitor MSI MAG 245C X24 24\" Curvo", categoria: "Monitores", precio: 340000, stock: 9, imagen: "images/productos/modelo-mag-245c-x24-monitores-gaming.png", descripcion: "Monitor gamer curvo de 24 pulgadas con sincronización adaptativa." },
  { id: 8, nombre: "Notebook MSI Titan 18 HX Dragon Edition", categoria: "Portátiles", precio: 4890000, stock: 2, imagen: "images/productos/modelo-titan-18-hx-dragon-edition-draco-epic-a2wj-1292es-portatiles.png", descripcion: "Estación portátil extrema de 18 pulgadas con procesador Intel Core HX y gráfica RTX." },
  { id: 9, nombre: "Notebook MSI Cyborg 15 Gaming", categoria: "Portátiles", precio: 1750000, stock: 5, imagen: "images/productos/modelo-cyborg-15-b13wfkg-687xes-portatiles.png", descripcion: "Laptop gamer liviana con chasis translúcido y pantalla Full HD 144Hz." },
  { id: 10, nombre: "Auriculares HyperX Cloud III Wireless", categoria: "Auriculares", precio: 245000, stock: 12, imagen: "images/productos/modelo-hyperx-cloud-iii-wireless-gaming-headset.jpg", descripcion: "Audio inalámbrico de baja latencia con hasta 120 horas de batería y micrófono desmontable." },
  { id: 11, nombre: "Auriculares HyperX Cloud Alpha S", categoria: "Auriculares", precio: 189000, stock: 14, imagen: "images/productos/modelo-hyperx-cloud-alpha-s.jpg", descripcion: "Sonido envolvente 7.1 virtual con control deslizante de graves y almohadillas viscoelásticas." },
  { id: 12, nombre: "Micrófono HyperX QuadCast 2 S USB", categoria: "Micrófonos", precio: 265000, stock: 8, imagen: "images/productos/modelo-hyperx-quadcast-2-s-usb-microphone.jpg", descripcion: "Micrófono condensador USB para streaming y podcast con iluminación personalizable." },
  { id: 13, nombre: "Teclado Mecánico Redragon Galatin Pro K719", categoria: "Teclados", precio: 118000, stock: 15, imagen: "images/productos/modelo-galatin-pro-k719-black.png", descripcion: "Teclado mecánico inalámbrico tri-modo con switches lineales lubricados y pantalla OLED." },
  { id: 14, nombre: "Teclado Mecánico Redragon Eisa K768 Pro", categoria: "Teclados", precio: 112000, stock: 11, imagen: "images/productos/modelo-eisa-k768-pro.png", descripcion: "Teclado mecánico compacto hot-swap con retroiluminación RGB y estructura gasket." },
  { id: 15, nombre: "Mouse Gamer Redragon Mirage Max M690", categoria: "Mouse", precio: 64000, stock: 18, imagen: "images/productos/modelo-mirage-max-m690.png", descripcion: "Mouse ergonómico inalámbrico con sensor óptico de alta precisión y botones programables." },
  { id: 16, nombre: "Mouse Pad Blizzard Overwatch XXL Desk Mat", categoria: "Mouse Pads", precio: 58000, stock: 20, imagen: "images/productos/modelo-blizzard-overwatch-xxl-gaming-mouse-pad-desk-mat.png", descripcion: "Alfombrilla extendida de tela microtejida con bordes cosidos y base antideslizante." },
  { id: 17, nombre: "SSD MSI Spatium M571 PCIe 5.0 NVMe M.2 2TB", categoria: "Discos SSD", precio: 395000, stock: 9, imagen: "images/productos/modelo-spatium-m571-dlp-pcie-5-0-nvme-m-2-2tb-ssd.png", descripcion: "Unidad de estado sólido NVMe Gen5 de 2 TB con velocidades extremas de lectura y escritura." },
  { id: 18, nombre: "Joystick HyperX Clutch Gladiate RGB", categoria: "Joysticks", precio: 89000, stock: 13, imagen: "images/productos/modelo-hyperx-clutch-gladiate-rgb-gaming-controller.jpg", descripcion: "Control cableado oficial para PC y Xbox con bloqueo de gatillos y botones traseros." },
  { id: 19, nombre: "Webcam Logitech Brio 500 Full HD", categoria: "Webcams", precio: 195000, stock: 7, imagen: "images/productos/brio-500-webcam.png", descripcion: "Cámara web 1080p con encuadre automático, corrección de luz y micrófonos duales." },
  { id: 20, nombre: "Parlantes Gamer Redragon Airburst GS821", categoria: "Parlantes", precio: 76000, stock: 10, imagen: "images/productos/modelo-airburst-gs821.png", descripcion: "Parlantes estéreo compactos para escritorio con conexión Bluetooth/AUX e iluminación RGB." }
];

var productos = [...PRODUCTOS_ESTATICOS];
const formatoPrecio = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim();
}

const listaProductos = document.getElementById("lista-productos");
const estadoProductos = document.getElementById("estado-productos");
const listaCategorias = document.getElementById("lista-categorias");
const menuCategorias = document.getElementById("menu-categorias");
const categoriaSeleccionadaEl = document.getElementById("categoria-seleccionada");
const formBusqueda = document.getElementById("formulario-busqueda");
const inputBusqueda = document.getElementById("buscar-productos");
const btnBuscar = formBusqueda ? formBusqueda.querySelector("button") : null;
const btnLimpiarFiltros = document.getElementById("limpiar-filtros");

const panelCarrito = document.getElementById("carrito");
const listaCarritoEl = document.getElementById("lista-carrito");
const cantidadCarritoEl = document.getElementById("cantidad-carrito");
const unidadesResumenEl = document.getElementById("unidades-resumen");
const totalCarritoEl = document.getElementById("total-carrito");
const mensajeCarritoEl = document.getElementById("mensaje-carrito");
const btnFinalizar = document.getElementById("finalizar-compra");

let categoriaActiva = "";
let textoBusqueda = "";

const carrito = {
  items: JSON.parse(localStorage.getItem("compraya_carrito") || "[]"),
  guardar() {
    localStorage.setItem("compraya_carrito", JSON.stringify(this.items));
  },
  obtenerItems() {
    return this.items;
  },
  agregarProducto(producto) {
    const existente = this.items.find((i) => i.id === producto.id);
    const stockMax = Number(producto.stock) || 99;
    if (existente) {
      if (existente.cantidad >= stockMax) return false;
      existente.cantidad += 1;
    } else {
      this.items.push({ ...producto, cantidad: 1 });
    }
    this.guardar();
    return true;
  },
  cambiarCantidad(id, delta) {
    const idx = this.items.findIndex((i) => i.id === id);
    if (idx === -1) return;
    const item = this.items[idx];
    const nueva = item.cantidad + delta;
    if (nueva <= 0) {
      this.items.splice(idx, 1);
    } else if (nueva <= (Number(item.stock) || 99)) {
      item.cantidad = nueva;
    }
    this.guardar();
  },
  eliminar(id) {
    this.items = this.items.filter((i) => i.id !== id);
    this.guardar();
  },
  vaciar() {
    this.items = [];
    this.guardar();
  }
};

function abrirCarrito() {
  if (!panelCarrito) return;
  if (typeof panelCarrito.showModal === "function") {
    if (!panelCarrito.open) panelCarrito.showModal();
  } else {
    panelCarrito.setAttribute("open", "");
  }
}

function cerrarCarrito() {
  if (!panelCarrito) return;
  if (typeof panelCarrito.close === "function") panelCarrito.close();
  else panelCarrito.removeAttribute("open");
}

function actualizarCarrito(mensaje = "") {
  const items = carrito.obtenerItems();
  const totalUnidades = items.reduce((acc, i) => acc + i.cantidad, 0);
  const totalPrecio = items.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  if (cantidadCarritoEl) cantidadCarritoEl.textContent = String(totalUnidades);
  if (unidadesResumenEl) unidadesResumenEl.textContent = String(totalUnidades);
  if (totalCarritoEl) totalCarritoEl.textContent = formatoPrecio.format(totalPrecio);
  if (mensajeCarritoEl && mensaje) mensajeCarritoEl.textContent = mensaje;
  if (btnFinalizar) btnFinalizar.disabled = items.length === 0;

  if (!listaCarritoEl) return;
  if (!items.length) {
    listaCarritoEl.innerHTML = `<p class="vacio">Tu carrito está vacío. Buscá un producto en el catálogo y agregalo al carrito.</p>`;
    return;
  }

  listaCarritoEl.innerHTML = "";
  items.forEach((item) => {
    const fila = document.createElement("article");
    fila.className = "item-carrito";
    fila.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}" />
      <div>
        <h3>${item.nombre}</h3>
        <p>${formatoPrecio.format(item.precio)} c/u · Subtotal: <strong>${formatoPrecio.format(item.precio * item.cantidad)}</strong></p>
      </div>
      <div class="controles-cantidad">
        <button type="button" data-accion="restar" aria-label="Quitar una unidad">−</button>
        <span>${item.cantidad}</span>
        <button type="button" data-accion="sumar" aria-label="Sumar una unidad">+</button>
        <button type="button" data-accion="eliminar" aria-label="Eliminar producto">🗑</button>
      </div>
    `;
    fila.querySelector('[data-accion="restar"]').addEventListener("click", () => {
      carrito.cambiarCantidad(item.id, -1);
      actualizarCarrito();
    });
    fila.querySelector('[data-accion="sumar"]').addEventListener("click", () => {
      carrito.cambiarCantidad(item.id, 1);
      actualizarCarrito();
    });
    fila.querySelector('[data-accion="eliminar"]').addEventListener("click", () => {
      carrito.eliminar(item.id);
      actualizarCarrito("Producto eliminado del carrito.");
    });
    listaCarritoEl.appendChild(fila);
  });
}

function renderizarCategorias() {
  if (!listaCategorias) return;
  const categorias = [...new Set(productos.map((p) => p.categoria))];
  listaCategorias.innerHTML = "";

  const btnTodas = document.createElement("button");
  btnTodas.type = "button";
  btnTodas.textContent = `Todas las categorías (${productos.length})`;
  btnTodas.addEventListener("click", () => {
    categoriaActiva = "";
    if (categoriaSeleccionadaEl) categoriaSeleccionadaEl.textContent = "Todas las categorías";
    if (menuCategorias) menuCategorias.open = false;
    renderizarProductos();
  });
  listaCategorias.appendChild(btnTodas);

  categorias.forEach((cat) => {
    const count = productos.filter((p) => p.categoria === cat).length;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = `${cat} (${count})`;
    btn.addEventListener("click", () => {
      categoriaActiva = cat;
      if (categoriaSeleccionadaEl) categoriaSeleccionadaEl.textContent = cat;
      if (menuCategorias) menuCategorias.open = false;
      renderizarProductos();
    });
    listaCategorias.appendChild(btn);
  });
}

function renderizarProductos() {
  if (!listaProductos) return;
  const q = normalizarTexto(textoBusqueda);

  const filtrados = productos.filter((p) => {
    const coincideCat = !categoriaActiva || p.categoria === categoriaActiva;
    const coincideTexto = !q || normalizarTexto(`${p.nombre} ${p.categoria} ${p.descripcion || ""}`).includes(q);
    return coincideCat && coincideTexto;
  });

  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.hidden = !categoriaActiva && !textoBusqueda;
  }

  if (estadoProductos) {
    estadoProductos.textContent = filtrados.length
      ? `Mostrando ${filtrados.length} de ${productos.length} productos disponibles.`
      : "No se encontraron productos con ese filtro.";
  }

  listaProductos.innerHTML = "";
  filtrados.forEach((prod) => {
    const card = document.createElement("article");
    card.className = "producto-card";
    card.innerHTML = `
      <div class="producto-imagen">
        <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy" />
      </div>
      <p class="categoria">${prod.categoria}</p>
      <h3>${prod.nombre}</h3>
      <p class="stock">Stock disponible: ${prod.stock} u.</p>
      <div class="producto-pie">
        <strong class="precio">${formatoPrecio.format(prod.precio)}</strong>
        <button type="button" class="boton">Agregar</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      const ok = carrito.agregarProducto(prod);
      actualizarCarrito(ok ? `${prod.nombre} agregado al carrito.` : "Alcanzaste el stock máximo disponible.");
      if (ok) abrirCarrito();
    });
    listaProductos.appendChild(card);
  });
}

// Inicialización catálogo
if (inputBusqueda) {
  inputBusqueda.disabled = false;
  inputBusqueda.addEventListener("input", () => {
    textoBusqueda = inputBusqueda.value;
    renderizarProductos();
  });
}
if (btnBuscar) btnBuscar.disabled = false;
if (formBusqueda) {
  formBusqueda.addEventListener("submit", (e) => {
    e.preventDefault();
    textoBusqueda = inputBusqueda ? inputBusqueda.value : "";
    renderizarProductos();
  });
}
if (btnLimpiarFiltros) {
  btnLimpiarFiltros.addEventListener("click", () => {
    categoriaActiva = "";
    textoBusqueda = "";
    if (inputBusqueda) inputBusqueda.value = "";
    if (categoriaSeleccionadaEl) categoriaSeleccionadaEl.textContent = "Todas las categorías";
    renderizarProductos();
  });
}

// Botones del banner que filtran por categoría
document.querySelectorAll("[data-busqueda-banner]").forEach((enlace) => {
  enlace.addEventListener("click", () => {
    const cat = enlace.dataset.busquedaBanner;
    const encontrada = [...new Set(productos.map((p) => p.categoria))].find(
      (c) => normalizarTexto(c) === normalizarTexto(cat)
    );
    if (encontrada) {
      categoriaActiva = encontrada;
      if (categoriaSeleccionadaEl) categoriaSeleccionadaEl.textContent = encontrada;
      renderizarProductos();
    }
  });
});

// Eventos panel carrito
const btnAbrirCarrito = document.getElementById("abrir-carrito");
const btnCerrarCarrito = document.getElementById("cerrar-carrito");
if (btnAbrirCarrito) btnAbrirCarrito.addEventListener("click", () => abrirCarrito());
if (btnCerrarCarrito) btnCerrarCarrito.addEventListener("click", () => cerrarCarrito());

// Validación del formulario de contacto
const formContacto = document.getElementById("formulario-contacto");
const mensajeContacto = document.getElementById("mensaje-contacto");
if (formContacto && mensajeContacto) {
  formContacto.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("contacto-nombre").value.trim();
    const email = document.getElementById("contacto-email").value.trim();
    const consulta = document.getElementById("contacto-mensaje").value.trim();

    if (!nombre || !email.includes("@") || !consulta) {
      mensajeContacto.textContent = "Por favor completá tu nombre, un correo electrónico válido y tu consulta.";
      return;
    }
    mensajeContacto.textContent = `¡Gracias, ${nombre}! Recibimos tu consulta y te responderemos pronto a ${email}.`;
    formContacto.reset();
  });
}

renderizarCategorias();
renderizarProductos();
actualizarCarrito();
