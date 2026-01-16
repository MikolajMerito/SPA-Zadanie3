const PRODUCTS = [
  {
    id: 1,
    name: "Gitara klasyczna",
    price: 899,
    desc: "Dobra na start. Ciepłe brzmienie i wygodny gryf.",
    category: "Gitary",
    img: "img/gitary/gitara1.jpg",
  },
  {
    id: 2,
    name: "Pianino cyfrowe",
    price: 2499,
    desc: "88 klawiszy, dynamika, idealne do nauki i domu.",
    category: "Pianina",
    img: "img/pianina/pianino1.jpg",
  },
  {
    id: 3,
    name: "Gitara elektryczna",
    price: 1799,
    desc: "Uniwersalna do rocka i bluesa, wygodna w graniu.",
    category: "Gitary",
    img: "img/gitary/gitara2.jpg",
  },
  {
    id: 4,
    name: "Pianino akustyczne",
    price: 6999,
    desc: "Klasyczne brzmienie, świetne do ćwiczeń i nagrań.",
    category: "Pianina",
    img: "img/pianina/pianino2.jpg",
  },
  {
    id: 5,
    name: "Ukulele sopranowe",
    price: 259,
    desc: "Małe, lekkie i proste do grania – super na prezent.",
    category: "Inne",
    img: "img/gitary/gitara3.jpg",
  },
];

const routes = {
  "/home": `
  <section id="Home" class="section">
  <div class="container">
  <h1 class="section-title">Home Page</h1>
  <p class="section-content">
  Lorem ipsum dolor, sit amet consectetur adipisicing elit...
  </p>
  </div>
  </section>
  `,

  "/products": `
  <section id="Products" class="section">
  <div class="container">
  <h2 class="section-title">Lista produktów</h2>

  <div class="filters">
  <input id="products-search" type="text" placeholder="Szukaj po nazwie/opisie..." />
  <select id="products-category">
  <option value="ALL">Wszystkie kategorie</option>
  </select>
  </div>

  <div id="products-grid" class="product-grid"></div>
  </div>
  </section>
  `,

  "/about": `
  <section id="About" class="section">
  <div class="container">
  <h2 class="section-title">About Us</h2>
  <p class="section-content">
  Lorem ipsum dolor, sit amet consectetur adipisicing elit...
  </p>
  </div>
  </section>
  `,

  "/contact": `
  <section id="Contact" class="section">
  <div class="container contact-grid">
  <img src="img/gitary/gitara6.jpg" alt="greyscale image of guitar" class="contact-section-img">

  <form id="form" class="form" action="#" method="post">
  <h2 class="contact-title">Contact Us</h2>

  <input type="email" id="email" class="email" placeholder="Email Address" autocomplete="email" required>
  <input type="text" id="name" class="name" placeholder="Name" required>
  <input type="text" id="phone-number" class="phone-number" placeholder="999 888 777">
  <input type="submit" id="button" class="button" value="submit">
  </form>
  </div>
  </section>
  `,

  404: `
  <section class="section">
  <div class="container">
  <h2 class="section-title">404</h2>
  <p>Nie ma takiej strony.</p>
  </div>
  </section>
  `,
};

function createProductCard(p) {
  const imgPart = p.img
    ? `<img src="${p.img}" alt="${p.name}" class="card__img">`
    : `<div class="card__img card__img--placeholder">Brak zdjęcia</div>`;

  return `
  <div class="card stacked" data-id="${p.id}">
  ${imgPart}
  <div class="card__content">
  <h3 class="card__title">${p.name}</h3>
  <p class="card__price">${p.price} zł</p>
  <p class="card__description">${p.desc}</p>
  <p class="card__meta">Kategoria: ${p.category}</p>
  </div>
  </div>
  `;
}

function renderProducts(list) {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  grid.innerHTML = list.length
    ? list.map(createProductCard).join("")
    : `<p class="empty">Brak wyników.</p>`;
}

function mountProducts() {
  const searchInput = document.getElementById("products-search");
  const categorySelect = document.getElementById("products-category");

  if (!searchInput || !categorySelect) return;

  // Wypełnij kategorie
  const categories = ["ALL", ...new Set(PRODUCTS.map((p) => p.category))];
  categorySelect.innerHTML = categories
    .map((c) =>
      c === "ALL"
        ? `<option value="ALL">Wszystkie kategorie</option>`
        : `<option value="${c}">${c}</option>`,
    )
    .join("");

  function applyFilters() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categorySelect.value;

    const filtered = PRODUCTS.filter((p) => {
      const matchesText =
        p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      const matchesCat = cat === "ALL" ? true : p.category === cat;
      return matchesText && matchesCat;
    });

    renderProducts(filtered);
  }

  renderProducts(PRODUCTS);

  searchInput.addEventListener("input", applyFilters);
  categorySelect.addEventListener("change", applyFilters);
}

function afterRender(path) {
  if (path === "/products") {
    mountProducts();
  }
}

function renderRoute() {
  const pageContentContainer = document.getElementById(
    "page-content-container",
  );

  const hash = window.location.hash || "#/home";
  const path = hash.slice(1); // "/home" itd.
  const page = routes[path] || routes["404"];

  pageContentContainer.innerHTML = page;
  afterRender(path);
}

window.addEventListener("hashchange", renderRoute);
window.addEventListener("DOMContentLoaded", renderRoute);
