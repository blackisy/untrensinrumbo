/* =========================================================
   BASE DE DATOS DE ARTÍCULOS Y PUBLICACIONES
   Aquí puedes añadir tus nuevos textos siguiendo el mismo formato.
   - type: "propio" (se abre en el lector de tu web)
   - type: "externo" (abre el enlace del medio donde te publicaron)
   ========================================================= */
const articlesData = [
  {
    id: "robe-poesia-electrica",
    type: "propio",
    badge: "Ensayo y Música",
    date: "Diciembre 2026",
    readTime: "4 min de lectura",
    title: "Robe y la herida que canta: cuando el rock se convierte en literatura",
    excerpt: "Hay versos que no se escriben para gustar, sino para sobrevivir. Una reflexión sobre el legado poético de Roberto Iniesta y por qué sus canciones siguen acompañando cada viaje.",
    content: [
      "Hay artistas que componen canciones y hay otros que construyen refugios para cuando fuera hace frío. Hablar de Robe es hablar de esa estirpe rara de escritores que eligieron una guitarra eléctrica en lugar de una máquina de escribir, pero que entendieron el idioma mejor que muchos académicos.",
      "Cuando una voz se apaga o deja un silencio enorme en la cultura, uno vuelve a sus discos buscando respuestas y encuentra algo todavía más valioso: preguntas bien hechas. Sus letras nunca nos trataron como consumidores; nos trataron como cómplices capaces de mirar de frente nuestras propias contradicciones.",
      "En tiempos de estribillos prefabricados y prisas digitales, reivindicar la palabra cruda, el verso largo y la emoción sin anestesia es casi un acto de resistencia. Porque al final, escribir —ya sea un libro o una canción— consiste exactamente en eso: en dejar una luz encendida para que otro viajero sepa que no está solo en el vagón."
    ]
  },
  {
    id: "articulo-medio-externo-1",
    type: "externo",
    badge: "Publicado en Revista Cultural",
    date: "Noviembre 2026",
    readTime: "Colaboración externa",
    title: "La generación que aprendió a narrarse entre estaciones de paso",
    excerpt: "Crónica publicada en prensa cultural sobre la nueva narrativa íntima, el desarraigo moderno y el proceso de gestación de «Un tren sin rumbo».",
    externalUrl: "https://untrensinrumbo.com" // Sustituye por el enlace real del medio cuando se publique
  },
  {
    id: "escribir-de-madrugada",
    type: "propio",
    badge: "Cuaderno de Autor",
    date: "Octubre 2026",
    readTime: "3 min de lectura",
    title: "Apuntes sobre escribir sin mapa y publicar tu primer libro",
    excerpt: "Lo que nadie te cuenta cuando pasas de tener textos sueltos en una libreta a ver tu nombre impreso en la portada de una editorial.",
    content: [
      "Todo libro empieza siendo un montón de notas desordenadas que parecen no tener nada que ver entre sí. Durante meses pensé que «Un tren sin rumbo» era solo una colección de desahogos escritos tarde, hasta que entendí que el hilo conductor era precisamente la búsqueda.",
      "Publicar con una editorial como Talón de Aquiles te enseña que un texto solo termina de respirar cuando pasa a manos de alguien que no te conoce y subraya una frase porque siente que habla de su propia vida.",
      "Esta web nace con esa misma intención: no esperar a tenerlo todo resuelto para compartir el camino."
    ]
  }
];

/* Fragmento gratuito del libro para el botón "Leer primer fragmento" */
const bookExcerpt = {
  tag: "Fragmento de muestra · Editorial Talón de Aquiles",
  title: "Un tren sin rumbo (Capítulo I)",
  meta: "Iker García · Lectura de cortesía",
  content: [
    "Nadie avisa del momento exacto en que dejas de esperar el tren correcto y empiezas a subirte al primero que abre sus puertas. Ocurre un martes cualquiera, con el café todavía templado en el vaso de cartón y la sensación de que la ciudad entera va demasiado deprisa hacia ninguna parte.",
    "Metí en la mochila dos cuadernos a medio gastar, unos auriculares con el cable pelado y la certeza de que quedarme quieto dolía más que equivocarme de destino.",
    "A través del cristal sucio del vagón, las luces de las farolas parecían comas suspendidas en mitad de una frase que aún no sabía cómo terminar."
  ]
};

/* =========================================================
   INICIALIZACIÓN DE LA WEB
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Año actual en el footer
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  // Renderizar artículos iniciales
  renderArticles("all");

  // Configurar filtros
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderArticles(btn.dataset.filter);
    });
  });

  // Navbar al hacer scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Menú móvil
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });

  // Botón fragmento del libro
  document.getElementById("openExcerptBtn").addEventListener("click", () => {
    openReaderModal(bookExcerpt.tag, bookExcerpt.title, bookExcerpt.meta, bookExcerpt.content);
  });

  // Cerrar modal de lectura
  document.getElementById("readerClose").addEventListener("click", closeReaderModal);
  document.getElementById("readerBackdrop").addEventListener("click", closeReaderModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReaderModal();
  });

  // Barra de progreso de lectura dentro del modal
  const scrollArea = document.getElementById("readerScrollArea");
  const progressBar = document.getElementById("readerProgressBar");
  scrollArea.addEventListener("scroll", () => {
    const scrollTop = scrollArea.scrollTop;
    const scrollHeight = scrollArea.scrollHeight - scrollArea.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  });

  // Formulario de contacto (simulación elegante lista para conectar Formspree/Web3Forms)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    formFeedback.textContent = `Gracias, ${name}. Tu mensaje ha quedado registrado. (Conecta Formspree en main.js para recibirlo directo en tu email).`;
    contactForm.reset();
  });

  // Animaciones de aparición al hacer scroll
  initScrollReveal();
});

/* =========================================================
   FUNCIONES AUXILIARES
   ========================================================= */
function renderArticles(filter) {
  const grid = document.getElementById("articlesGrid");
  grid.innerHTML = "";

  const filtered = filter === "all"
    ? articlesData
    : articlesData.filter(item => item.type === filter);

  filtered.forEach(article => {
    const card = document.createElement("article");
    card.className = "article-card";

    const badgeClass = article.type === "propio" ? "badge-propio" : "badge-externo";
    const actionHTML = article.type === "propio"
      ? `<button type="button" class="article-link-btn" data-id="${article.id}">Leer artículo →</button>`
      : `<a href="${article.externalUrl}" target="_blank" rel="noopener noreferrer" class="article-link-btn">Leer en el medio ↗</a>`;

    card.innerHTML = `
      <div>
        <div class="article-meta-top">
          <span class="article-badge ${badgeClass}">${article.badge}</span>
          <span class="article-date">${article.date}</span>
        </div>
        <h3>${article.title}</h3>
        <p class="article-excerpt">${article.excerpt}</p>
      </div>
      <div class="article-footer">
        <span class="read-time">${article.readTime}</span>
        ${actionHTML}
      </div>
    `;

    grid.appendChild(card);
  });

  // Asignar evento de apertura a los artículos propios
  grid.querySelectorAll("button[data-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const found = articlesData.find(a => a.id === btn.dataset.id);
      if (found) {
        openReaderModal(found.badge, found.title, `${found.date} · ${found.readTime}`, found.content);
      }
    });
  });
}

function openReaderModal(tag, title, meta, paragraphs) {
  const modal = document.getElementById("readerModal");
  const contentBox = document.getElementById("readerContent");
  const scrollArea = document.getElementById("readerScrollArea");

  const paragraphsHTML = paragraphs.map(p => `<p>${p}</p>`).join("");

  contentBox.innerHTML = `
    <span class="reader-tag">${tag}</span>
    <h2>${title}</h2>
    <div class="reader-meta">${meta}</div>
    ${paragraphsHTML}
  `;

  scrollArea.scrollTop = 0;
  document.getElementById("readerProgressBar").style.width = "0%";
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeReaderModal() {
  const modal = document.getElementById("readerModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => observer.observe(el));
}