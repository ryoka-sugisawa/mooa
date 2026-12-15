/* =========================
   商品データ
========================= */

const products = {
  cattower: {
    name: "キャットタワー（グレー）",
    category: "LIVING",
    price: 24800,
    image: "./images/cattower.png",
    hover: "./images/hovercat.png",
  },

  food: {
    name: "フードボウルセット",
    category: "DINING",
    price: 4980,
    image: "./images/food.png",
    hover: "./images/hoverfood.png",
  },

  bed: {
    name: "ペットベッド（グレー）",
    category: "LIVING",
    price: 3980,
    image: "./images/bet.png",
    hover: "./images/hoverbet.png",
  },

  toilet: {
    name: "猫トイレ（ホワイト）",
    category: "TOILET",
    price: 9800,
    image: "./images/cattoilet.png",
    hover: "./images/hovertoilet.png",
  },

  brush: {
    name: "グルーミングブラシ",
    category: "CARE",
    price: 2980,
    image: "./images/brush.png",
    hover: "./images/hoverbrush.png",
  },

  toy: {
    name: "猫じゃらし（グレー）",
    category: "TOY",
    price: 1280,
    image: "./images/toy (2).png",
    hover: "./images/hovertoy.png",
  },
};

/* =========================
   お気に入りデータの取得
========================= */

function readFavorites() {
  try {
    const data = JSON.parse(localStorage.getItem("mooaFavorites"));

    if (!Array.isArray(data)) {
      return [];
    }

    return [...new Set(data)].filter((id) => Object.hasOwn(products, id));
  } catch {
    return [];
  }
}

let favorites = readFavorites();

/* =========================
   要素の取得
========================= */

const favoritesList = document.getElementById("favorites-list");

const favoritesEmpty = document.getElementById("favorites-empty");

const favoritesContent = document.getElementById("favorites-content");

const favoritesCount = document.getElementById("favorites-count");

/* =========================
   お気に入りの商品表示
========================= */

function renderFavorites() {
  favoritesList.innerHTML = "";

  // お気に入りが空の場合

  if (favorites.length === 0) {
    favoritesEmpty.hidden = false;
    favoritesContent.hidden = true;

    return;
  }

  favoritesEmpty.hidden = true;
  favoritesContent.hidden = false;

  // 商品数

  favoritesCount.textContent =
    favorites.length + (favorites.length === 1 ? " item" : " items");

  // 商品ごとの表示

  favorites.forEach((id) => {
    const product = products[id];

    const article = document.createElement("article");

    article.className = "favorites-item";

    article.innerHTML = `

            <div class="favorites-image-wrap">

                <a href="./product.html?id=${id}">

                    <div class="product-image">

                        <img src="${product.image}"
                             alt="${product.name}"
                             class="img-main">

                        <img src="${product.hover}"
                             alt="${product.name} 使用イメージ"
                             class="img-hover">

                    </div>

                </a>

                <button type="button"
                        class="favorites-remove"
                        aria-label="${product.name}をお気に入りから削除">

                    ♥

                </button>

            </div>

            <a href="./product.html?id=${id}">

                <p class="favorites-category">
                    ${product.category}
                </p>

                <h3>${product.name}</h3>

                <p class="favorites-price">
                    ￥${product.price.toLocaleString("ja-JP")}
                </p>

            </a>

        `;

    // ハートを押したら登録解除

    const removeButton = article.querySelector(".favorites-remove");

    removeButton.addEventListener("click", () => {
      removeFavorite(id);
    });

    favoritesList.appendChild(article);
  });
}

/* =========================
   お気に入り登録の解除
========================= */

function removeFavorite(id) {
  const nextFavorites = favorites.filter((item) => item !== id);

  try {
    localStorage.setItem("mooaFavorites", JSON.stringify(nextFavorites));

    favorites = nextFavorites;

    renderFavorites();
  } catch {
    alert("お気に入りを更新できませんでした。");
  }
}

/* =========================
   初期表示
========================= */

renderFavorites();

// 別ページから戻った場合も更新

window.addEventListener("pageshow", () => {
  favorites = readFavorites();

  renderFavorites();
});
