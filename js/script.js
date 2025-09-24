// ===== SCRIPT PRINCIPAL DEL PORTAFOLIO =====
// Autor: Welinton Suárez
// Descripción: JavaScript para funcionalidades interactivas del portafolio

// ===== VARIABLES GLOBALES =====
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const contactForm = document.getElementById("contactForm");

// ===== EVENTO DE CARGA DEL DOCUMENTO =====
document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Portafolio de Welinton Suárez cargado correctamente");

  // Inicializar todas las funcionalidades
  initNavigation();
  initContactForm();
  initScrollEffects();
  initProjectButtons();
});

// ===== NAVEGACIÓN MÓVIL =====
function initNavigation() {
  // Toggle del menú hamburguesa
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      navMenu.classList.toggle("active");

      // Animación del icono hamburguesa
      hamburger.classList.toggle("active");

      console.log("📱 Menú móvil toggled");
    });
  }

  // Cerrar menú al hacer click en un enlace (móvil)
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (navMenu.classList.contains("active")) {
        navMenu.classList.remove("active");
        hamburger.classList.remove("active");
        console.log("🔗 Menú cerrado por navegación");
      }
    });
  });

  // Cerrar menú al hacer click fuera de él
  document.addEventListener("click", function (event) {
    if (
      !event.target.closest(".navbar") &&
      navMenu.classList.contains("active")
    ) {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
      console.log("👆 Menú cerrado por click externo");
    }
  });
}

// ===== MANEJO DEL FORMULARIO DE CONTACTO =====
function initContactForm() {
  if (!contactForm) {
    console.warn("⚠️ Formulario de contacto no encontrado");
    return;
  }

  contactForm.addEventListener("submit", function (event) {
    // Prevenir el envío por defecto del formulario
    event.preventDefault();

    // Obtener los valores del formulario
    const formData = new FormData(contactForm);
    const nombre = formData.get("nombre");
    const correo = formData.get("correo");
    const mensaje = formData.get("mensaje");

    // Validar que todos los campos estén llenos
    if (!nombre || !correo || !mensaje) {
      showNotification("❌ Por favor, completa todos los campos", "error");
      return;
    }

    // Validar formato de email
    if (!validateEmail(correo)) {
      showNotification("❌ Por favor, ingresa un email válido", "error");
      return;
    }

    // Simular envío del formulario
    console.log("📧 Formulario enviado correctamente");
    console.log("👤 Datos del contacto:", {
      nombre: nombre,
      correo: correo,
      mensaje: mensaje,
      fecha: new Date().toLocaleString(),
    });

    // Mostrar mensaje de éxito
    showNotification(
      "✅ ¡Mensaje enviado correctamente! Te contactaré pronto.",
      "success"
    );

    // Limpiar el formulario
    contactForm.reset();

    // Opcional: Enviar datos a un servicio real
    // sendFormData(nombre, correo, mensaje);
  });
}

// ===== VALIDACIÓN DE EMAIL =====
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ===== SISTEMA DE NOTIFICACIONES =====
function showNotification(message, type = "info") {
  // Crear elemento de notificación
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;

  // Agregar estilos dinámicamente si no existen
  if (!document.querySelector("#notification-styles")) {
    const styles = document.createElement("style");
    styles.id = "notification-styles";
    styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                max-width: 400px;
                padding: 1rem;
                border-radius: 10px;
                color: white;
                font-weight: 500;
                z-index: 10000;
                transform: translateX(100%);
                transition: transform 0.3s ease;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            }
            .notification.show {
                transform: translateX(0);
            }
            .notification-success {
                background: linear-gradient(45deg, #4CAF50, #45a049);
            }
            .notification-error {
                background: linear-gradient(45deg, #f44336, #da190b);
            }
            .notification-info {
                background: linear-gradient(45deg, #0066ff, #0052cc);
            }
            .notification-content {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 1rem;
            }
            .notification-close {
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .notification-close:hover {
                opacity: 0.7;
            }
        `;
    document.head.appendChild(styles);
  }

  // Agregar al DOM
  document.body.appendChild(notification);

  // Mostrar animación
  setTimeout(() => {
    notification.classList.add("show");
  }, 100);

  // Función para cerrar notificación
  const closeNotification = () => {
    notification.classList.remove("show");
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  };

  // Event listener para cerrar
  notification
    .querySelector(".notification-close")
    .addEventListener("click", closeNotification);

  // Auto-cerrar después de 5 segundos
  setTimeout(closeNotification, 5000);
}

// ===== EFECTOS DE SCROLL =====
function initScrollEffects() {
  // Cambiar la navbar al hacer scroll
  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 100) {
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 2px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.background = "rgba(255, 255, 255, 0.95)";
      navbar.style.boxShadow = "0 5px 15px rgba(0, 0, 0, 0.1)";
    }
  });

  // Animaciones al hacer scroll (Intersection Observer)
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";

        // Si es una skill, agregar retraso escalonado
        if (entry.target.classList.contains("skill-item")) {
          const index = Array.from(entry.target.parentNode.children).indexOf(
            entry.target
          );
          entry.target.style.transitionDelay = `${index * 0.1}s`;
        }
      }
    });
  }, observerOptions);

  // Observar elementos para animaciones
  const animatedElements = document.querySelectorAll(
    ".project-card, .timeline-item, .skill-item"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// ===== BOTONES DE PROYECTOS =====
function initProjectButtons() {
  const projectButtons = document.querySelectorAll(".btn-project");

  projectButtons.forEach((button, index) => {
    button.addEventListener("click", function () {
      const projectCard = button.closest(".project-card");
      const projectTitle =
        projectCard.querySelector(".project-title").textContent;

      console.log(`🚀 Proyecto seleccionado: ${projectTitle}`);

      // Simular apertura de proyecto (aquí puedes agregar modal o redirección)
      showProjectModal(projectTitle, index + 1);
    });
  });
}

// ===== MODAL DE PROYECTO =====
function showProjectModal(title, projectNumber) {
  // Crear modal dinámicamente
  const modal = document.createElement("div");
  modal.className = "project-modal";
  modal.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="modal-close">&times;</button>
                </div>
                 <div class="modal-body">
                     <img src="${getProjectImage(projectNumber)}" alt="${title}" class="modal-image">
                    <p>Este es un proyecto destacado que demuestra mis habilidades en desarrollo de software. 
                    Incluye tecnologías modernas, mejores prácticas de programación y un diseño centrado en el usuario.</p>
                    <div class="modal-links">
                        <a href="#" class="btn btn-primary">Ver Demo</a>
                        <a href="#" class="btn btn-secondary">Ver Código</a>
                    </div>
                </div>
            </div>
        </div>
    `;

  // Agregar estilos del modal si no existen
  if (!document.querySelector("#modal-styles")) {
    const modalStyles = document.createElement("style");
    modalStyles.id = "modal-styles";
    modalStyles.textContent = `
            .project-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10000;
                opacity: 0;
                visibility: hidden;
                transition: all 0.3s ease;
            }
            .project-modal.show {
                opacity: 1;
                visibility: visible;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 2rem;
            }
            .modal-content {
                background: white;
                border-radius: 15px;
                max-width: 600px;
                width: 100%;
                max-height: 80vh;
                overflow-y: auto;
                transform: translateY(30px);
                transition: transform 0.3s ease;
            }
            .project-modal.show .modal-content {
                transform: translateY(0);
            }
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid #eee;
            }
            .modal-header h2 {
                margin: 0;
                color: #333;
            }
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: #666;
                padding: 0;
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-close:hover {
                color: #333;
            }
            .modal-body {
                padding: 1.5rem;
            }
            .modal-image {
                width: 100%;
                height: 200px;
                object-fit: cover;
                border-radius: 10px;
                margin-bottom: 1rem;
            }
            .modal-links {
                display: flex;
                gap: 1rem;
                margin-top: 1.5rem;
            }
            .modal-links .btn {
                flex: 1;
                text-align: center;
            }
        `;
    document.head.appendChild(modalStyles);
  }

  document.body.appendChild(modal);

  // Mostrar modal
  setTimeout(() => {
    modal.classList.add("show");
  }, 100);

  // Cerrar modal
  const closeModal = () => {
    modal.classList.remove("show");
    setTimeout(() => {
      document.body.removeChild(modal);
    }, 300);
  };

  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.querySelector(".modal-overlay").addEventListener("click", function (e) {
    if (e.target === this) {
      closeModal();
    }
  });

  // Cerrar con ESC
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      closeModal();
    }
  });
}

// ===== NAVEGACIÓN SUAVE (SMOOTH SCROLL) =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offsetTop = target.offsetTop - 80; // Compensar navbar fija
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
      console.log(`🔗 Navegando a: ${this.getAttribute("href")}`);
    }
  });
});

// ===== FUNCIÓN PARA ENVIAR DATOS (OPCIONAL) =====
// Esta función puede ser utilizada para enviar datos a un servicio real
function sendFormData(nombre, correo, mensaje) {
  // Ejemplo de envío a un servicio externo (descomenta y configura según necesidades)
  /*
    fetch('https://tu-servidor.com/api/contacto', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            nombre: nombre,
            correo: correo,
            mensaje: mensaje,
            fecha: new Date().toISOString()
        })
    })
    .then(response => response.json())
    .then(data => {
        console.log('✅ Datos enviados al servidor:', data);
    })
    .catch(error => {
        console.error('❌ Error al enviar datos:', error);
    });
    */
}

// ===== UTILIDADES ADICIONALES =====

// Función para obtener las URLs de las imágenes de proyectos
function getProjectImage(projectNumber) {
  const projectImages = {
    1: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
    2: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
    3: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop&q=80",
    4: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop"
  };
  return projectImages[projectNumber] || projectImages[1];
}

// Función para detectar si el usuario está en móvil
function isMobile() {
  return window.innerWidth <= 768;
}

// Función para formatear fecha
function formatDate(date) {
  return new Intl.DateTimeFormat("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

// Función para log personalizado
function customLog(message, type = "info") {
  const timestamp = formatDate(new Date());
  const emoji = {
    info: "ℹ️",
    success: "✅",
    warning: "⚠️",
    error: "❌",
  };

  console.log(`${emoji[type]} [${timestamp}] ${message}`);
}

// ===== MENSAJE DE BIENVENIDA =====
console.log(`
🌟 ===================================== 🌟
    Portafolio de Welinton Suárez
    Ingeniero de Sistemas
    
    ✨ Desarrollado con HTML, CSS y JavaScript
    📱 Diseño responsive y moderno
    🚀 Optimizado para rendimiento
    
    📧 Contacto: welinton.suarez@email.com
🌟 ===================================== 🌟
`);

// Registrar estadísticas de carga
customLog("Portafolio cargado exitosamente", "success");
customLog(
  `Dispositivo detectado: ${isMobile() ? "Móvil" : "Escritorio"}`,
  "info"
);
customLog(`Navegador: ${navigator.userAgent.split(")")[0]}`, "info");
