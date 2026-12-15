/* =========================
   商品データ
========================= */

const products = {
  cattower: {
    name: "キャットタワー（グレー）",
    category: "LIVING",
    price: 24800,
    color: "グレー",
    colorCode: "#aaa8a5",
    images: ["./images/cattower.png", "./images/hovercat.png"],
    copy: "猫にも、暮らしにも、心地よく。",
    description:
      "インテリアに自然と馴染む、シンプルなデザインのキャットタワー。遊ぶ時間も、くつろぐ時間も、愛猫のお気に入りの場所に。",
    features: [
      "暮らしに馴染むグレーのデザイン",
      "遊びとくつろぎを楽しめる多段タイプ",
      "ハンモックと隠れ家のあるデザイン",
    ],
  },

  food: {
    name: "フードボウルセット",
    category: "DINING",
    price: 4980,
    color: "ホワイト",
    colorCode: "#f5f3ef",
    images: ["./images/food.png", "./images/hoverfood.png"],
    copy: "毎日のごはんを、もっと特別に。",
    description:
      "柔らかなフォルムとシンプルなカラーが魅力のフードボウルセット。愛猫の食事スペースを、すっきりと美しく演出します。",
    features: [
      "インテリアに馴染むホワイトカラー",
      "高さのあるボウルデザイン",
      "フードとお水に使える2点セット",
    ],
  },

  bed: {
    name: "ペットベッド（グレー）",
    category: "LIVING",
    price: 3980,
    color: "グレー",
    colorCode: "#aaa8a5",
    images: ["./images/bet.png", "./images/hoverbet.png"],
    copy: "心地よい眠りを、愛猫に。",
    description:
      "愛猫を優しく包み込む、丸いフォルムのペットベッド。落ち着いたグレーが、リビングや寝室にも自然に馴染みます。",
    features: [
      "柔らかな印象のラウンド型",
      "落ち着いたグレーカラー",
      "リビングや寝室に合わせやすいデザイン",
    ],
  },

  toilet: {
    name: "猫トイレ（ホワイト）",
    category: "TOILET",
    price: 9800,
    color: "ホワイト",
    colorCode: "#f5f3ef",
    images: ["./images/cattoilet.png", "./images/hovertoilet.png"],
    copy: "清潔で美しい、トイレ空間を。",
    description:
      "丸みのあるフォルムが印象的なドーム型猫トイレ。生活感を抑えたデザインで、猫との暮らしをより心地よく。",
    features: [
      "丸みのあるドーム型デザイン",
      "清潔感のあるホワイトカラー",
      "猫が落ち着ける囲いのある空間",
    ],
  },

  brush: {
    name: "グルーミングブラシ",
    category: "CARE",
    price: 2980,
    color: "ホワイト",
    colorCode: "#f5f3ef",
    images: ["./images/brush.png", "./images/hoverbrush.png"],
    copy: "健やかで、美しい毎日のために。",
    description:
      "毎日のブラッシングを楽しむためのグルーミングブラシ。シンプルなデザインで、愛猫とのケアタイムを心地よく演出します。",
    features: [
      "シンプルなホワイトカラー",
      "日常のブラッシングに",
      "暮らしに馴染むデザイン",
    ],
  },

  toy: {
    name: "猫じゃらし（グレー）",
    category: "TOY",
    price: 1280,
    color: "グレー",
    colorCode: "#aaa8a5",
    images: ["./images/toy (2).png", "./images/hovertoy.png"],
    copy: "遊びが、もっと楽しくなる。",
    description:
      "愛猫とのコミュニケーションを楽しむ猫じゃらし。落ち着いたカラーで、遊びの時間にもMOOAらしい世界観を。",
    features: [
      "落ち着いたグレーカラー",
      "愛猫とのコミュニケーションに",
      "インテリアに馴染むシンプルなデザイン",
    ],
  },
};

/* =========================
   商品の取得
========================= */

const params = new URLSearchParams(window.location.search);
const requestedId = params.get("id");

const productId = Object.hasOwn(products, requestedId)
  ? requestedId
  : "cattower";

const product = products[productId];

const formatPrice = (price) => "￥" + price.toLocaleString("ja-JP");

/* =========================
   商品情報の表示
========================= */

document.title = product.name + " | MOOA";

document.getElementById("breadcrumb-name").textContent = product.name;
document.getElementById("product-name").textContent = product.name;
document.getElementById("product-category").textContent = product.category;
document.getElementById("product-price").textContent = formatPrice(
  product.price
);
document.getElementById("product-copy").textContent = product.copy;
document.getElementById("product-description").textContent =
  product.description;
document.getElementById("product-color").textContent = product.color;

document.getElementById("color-swatch").style.backgroundColor =
  product.colorCode;

/* =========================
   商品画像の切り替え
========================= */

const mainImage = document.getElementById("main-image");
const thumbnails = document.getElementById("thumbnails");

mainImage.src = product.images[0];
mainImage.alt = product.name;

product.images.forEach((src, index) => {
  const button = document.createElement("button");

  button.type = "button";
  button.className = "detail-thumbnail";

  button.setAttribute("aria-label", "商品画像 " + (index + 1));

  button.setAttribute("aria-pressed", index === 0);

  if (index === 0) {
    button.classList.add("active");
  }

  const img = document.createElement("img");

  img.src = src;
  img.alt = product.name + " " + (index + 1);

  button.appendChild(img);
  thumbnails.appendChild(button);

  button.addEventListener("click", () => {
    mainImage.src = src;
    mainImage.alt = img.alt;

    document.querySelectorAll(".detail-thumbnail").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
  });
});

/* =========================
   商品の特徴
========================= */

const features = document.getElementById("product-features");

product.features.forEach((feature) => {
  const li = document.createElement("li");
  li.textContent = feature;

  features.appendChild(li);
});

/* =========================
   数量の増減
========================= */

let quantity = 1;

const quantityText = document.getElementById("quantity");
const minusBtn = document.getElementById("minus-btn");
const plusBtn = document.getElementById("plus-btn");

function updateQuantity() {
  quantityText.textContent = quantity;

  minusBtn.disabled = quantity <= 1;
  plusBtn.disabled = quantity >= 99;
}

minusBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    updateQuantity();
  }
});

plusBtn.addEventListener("click", () => {
  if (quantity < 99) {
    quantity++;
    updateQuantity();
  }
});

updateQuantity();

/* =========================
   保存データの読み込み
========================= */

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));

    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

/* =========================
   カートへの追加
========================= */

const cartBtn = document.getElementById("add-cart");
const message = document.getElementById("detail-message");

cartBtn.addEventListener("click", () => {
  const cart = readStorage("mooaCart", []);

  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity = Math.min(99, existing.quantity + quantity);
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity,
    });
  }

  try {
    localStorage.setItem("mooaCart", JSON.stringify(cart));

    message.textContent = "カートに追加しました。";
  } catch {
    message.textContent = "保存できませんでした。";
  }
});

/* =========================
   お気に入り登録
========================= */

const favoriteBtn = document.getElementById("favorite-btn");

let favorites = readStorage("mooaFavorites", []);

function updateFavorite() {
  const isFavorite = favorites.includes(productId);

  favoriteBtn.classList.toggle("active", isFavorite);

  favoriteBtn.setAttribute("aria-pressed", isFavorite);

  favoriteBtn.textContent = isFavorite
    ? "♥ お気に入りに登録済み"
    : "♡ お気に入りに追加";
}

favoriteBtn.addEventListener("click", () => {
  const nextFavorites = favorites.includes(productId)
    ? favorites.filter((id) => id !== productId)
    : [...favorites, productId];

  try {
    localStorage.setItem("mooaFavorites", JSON.stringify(nextFavorites));

    favorites = nextFavorites;
    updateFavorite();
  } catch {
    message.textContent = "お気に入りを保存できませんでした。";
  }
});

updateFavorite();

/* =========================
   関連商品
========================= */

const relatedList = document.getElementById("related-list");

const relatedProducts = Object.entries(products)

  .filter(([id]) => id !== productId)

  .sort(
    (a, b) =>
      Number(b[1].category === product.category) -
      Number(a[1].category === product.category)
  )

  .slice(0, 3);

relatedProducts.forEach(([id, item]) => {
  const article = document.createElement("article");

  article.className = "detail-related-item";

  article.innerHTML = `
        <a href="./product.html?id=${id}">

            <div class="product-image">
                <img src="${item.images[0]}"
                     alt="${item.name}"
                     class="img-main">

                <img src="${item.images[1]}"
                     alt="${item.name} 使用イメージ"
                     class="img-hover">
            </div>

            <h3>${item.name}</h3>
            <p>${formatPrice(item.price)}</p>

        </a>
    `;

  relatedList.appendChild(article);
});
