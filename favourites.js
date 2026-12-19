const productCatalog = {
  "sunday-vase": {
    name: "The Sunday Vase",
    detail: "Hand-thrown stoneware",
    price: "$68",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80",
    alt: "Handmade ceramic vase in a warm ivory glaze"
  },
  "everywhere-throw": {
    name: "Everywhere Throw",
    detail: "Recycled cotton blend",
    price: "$124",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    alt: "Soft woven throw draped across a natural linen sofa"
  },
  "after-hours-candle": {
    name: "After Hours Candle",
    detail: "Cedar, fig & a little hush",
    price: "$42",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80",
    alt: "Minimal candle and matchbox on a softly lit table"
  },
  "slow-morning-cup": {
    name: "Slow Morning Cup",
    detail: "Hand-glazed ceramic",
    price: "$36",
    image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
    alt: "Handmade ceramic cup with an organic shape"
  },
  "little-form-bowl": {
    name: "Little Form Bowl",
    detail: "Organic stoneware",
    price: "$54",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
    alt: "Decorative handmade objects in natural tones"
  },
  "cloud-linen-pillowcase": {
    name: "Cloud Linen Pillowcase",
    detail: "Washed European linen",
    price: "$72",
    image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=80",
    alt: "Layered linen bedding in soft neutral tones"
  },
  "sunday-reading-light": {
    name: "Sunday Reading Light",
    detail: "Warm ambient glow",
    price: "$96",
    image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80",
    alt: "Books and carefully chosen home objects on a shelf"
  },
  "quiet-hours-tray": {
    name: "Quiet Hours Tray",
    detail: "Solid ash wood",
    price: "$58",
    image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=80",
    alt: "A calm, naturally textured living space"
  }
};

const storageKey = "forma-favourites";
const defaultFavourites = ["sunday-vase", "everywhere-throw", "slow-morning-cup"];

function readFavourites() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return [...defaultFavourites];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed.filter(id => productCatalog[id]) : [];
  } catch {
    return [];
  }
}

function writeFavourites(ids) {
  localStorage.setItem(storageKey, JSON.stringify(ids));
}

function toggleFavourite(id) {
  const favourites = readFavourites();
  const next = favourites.includes(id)
    ? favourites.filter(savedId => savedId !== id)
    : [...favourites, id];
  writeFavourites(next);
  updateFavouriteUI();
  if (document.getElementById("favouritesGrid")) renderFavourites();
}

function updateFavouriteUI() {
  const favourites = readFavourites();
  document.querySelectorAll(".favourites-count").forEach(count => {
    count.textContent = favourites.length;
  });

  document.querySelectorAll("[data-favourite-id]").forEach(button => {
    const active = favourites.includes(button.dataset.favouriteId);
    button.classList.toggle("is-favourite", active);
    button.setAttribute("aria-pressed", String(active));
    button.setAttribute("aria-label", `${active ? "Remove" : "Add"} ${productCatalog[button.dataset.favouriteId]?.name || "item"} ${active ? "from" : "to"} favourites`);
  });
}

function createHeartButton(id) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "favourite-button";
  button.dataset.favouriteId = id;
  button.innerHTML = '<span aria-hidden="true">♡</span>';
  button.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    toggleFavourite(id);
  });
  return button;
}

function renderFavourites() {
  const grid = document.getElementById("favouritesGrid");
  const empty = document.getElementById("favouritesEmpty");
  if (!grid || !empty) return;

  const favourites = readFavourites();
  document.getElementById("favouritesCount").textContent =
    `${favourites.length} ${favourites.length === 1 ? "piece" : "pieces"} saved`;

  grid.replaceChildren();
  empty.hidden = favourites.length !== 0;
  grid.hidden = favourites.length === 0;

  favourites.forEach(id => {
    const product = productCatalog[id];
    if (!product) return;
    const article = document.createElement("article");
    article.className = "product-card";
    article.innerHTML = `
      <a class="product-image" href="shop.html" aria-label="View ${product.name}">
        <img src="${product.image}" alt="${product.alt}">
        <span class="quick-add">View piece <span aria-hidden="true">↗</span></span>
      </a>
      <div class="product-info">
        <div><h3>${product.name}</h3><p>${product.detail}</p></div>
        <span class="price">${product.price}</span>
      </div>`;
    article.querySelector(".product-image").appendChild(createHeartButton(id));
    grid.appendChild(article);
  });
  updateFavouriteUI();
}

document.querySelectorAll(".product-card[data-product-id]").forEach(card => {
  const id = card.dataset.productId;
  const image = card.querySelector(".product-image");
  if (image && productCatalog[id]) image.appendChild(createHeartButton(id));
});

renderFavourites();
updateFavouriteUI();
