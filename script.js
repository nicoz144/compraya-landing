document.addEventListener("DOMContentLoaded", () => {
  // =========================================
  // 1. MENÚ RESPONSIVE (MÓVIL)
  // =========================================
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // =========================================
  // 2. FILTRO INTERACTIVO DE PRODUCTOS
  // =========================================
  const filterButtons = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const category = button.dataset.filter;

      productCards.forEach((card) => {
        const matches = category === "todos" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // =========================================
  // 3. PRE-CARGAR PRODUCTO AL TOCAR "CONSULTAR"
  // =========================================
  const consultButtons = document.querySelectorAll(".product-card .btn-sm");
  const motivoSelect = document.getElementById("motivo");
  const mensajeInput = document.getElementById("mensaje");

  consultButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".product-card");
      const productName = card ? card.querySelector("h3")?.textContent : "";

      if (motivoSelect) motivoSelect.value = "producto";
      if (mensajeInput && productName) {
        mensajeInput.value = `Hola, quisiera consultar disponibilidad y medios de pago para: ${productName}.`;
      }
    });
  });

  // =========================================
  // 4. VALIDACIÓN Y CONFIRMACIÓN DEL FORMULARIO
  // =========================================
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensaje = mensajeInput.value.trim();
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      formFeedback.hidden = false;

      if (!nombre || !emailValido || mensaje.length < 10) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent =
          "Por favor, completá tu nombre, un correo electrónico válido y un mensaje de al menos 10 caracteres.";
        return;
      }

      formFeedback.className = "form-feedback success";
      formFeedback.textContent = `¡Gracias, ${nombre}! Recibimos tu consulta correctamente. Te responderemos a ${email} a la brevedad.`;
      contactForm.reset();
    });
  }

  // =========================================
  // 5. MINI ASISTENTE ESTÁTICO (GUÍA COMPRAYA)
  // =========================================
  const chatToggle = document.getElementById("chatToggle");
  const chatBox = document.getElementById("chatBox");
  const chatClose = document.getElementById("chatClose");
  const chatMessages = document.getElementById("chatMessages");
  const quickButtons = document.querySelectorAll(".chat-quick-actions button");

  const respuestasGuia = {
    envios:
      "Realizamos envíos asegurados a todo el país en 24 a 72 hs hábiles. Aceptamos transferencia, tarjetas y cuotas.",
    armado:
      "Armamos tu PC a medida con testeo térmico y gestión de cables en 24 a 72 hs. Podés pedir presupuesto en la sección Contacto.",
    garantia:
      "Todos nuestros componentes y equipos armados cuentan con garantía oficial escrita de 12 a 36 meses según el fabricante."
  };

  if (chatToggle && chatBox && chatClose) {
    chatToggle.addEventListener("click", () => {
      const isHidden = chatBox.hidden;
      chatBox.hidden = !isHidden;
      chatToggle.setAttribute("aria-expanded", String(isHidden));
    });

    chatClose.addEventListener("click", () => {
      chatBox.hidden = true;
      chatToggle.setAttribute("aria-expanded", "false");
    });
  }

  quickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const topic = btn.dataset.topic;
      const replyText = respuestasGuia[topic];
      if (!replyText || !chatMessages) return;

      const msg = document.createElement("p");
      msg.className = "bot-msg";
      msg.textContent = replyText;
      chatMessages.appendChild(msg);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  });
});