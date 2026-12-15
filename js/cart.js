/* =========================
   CART ショッピングカート
========================= */

/* カートデータの読み込み */

function readCart() {
  try {
    const data = JSON.parse(localStorage.getItem("mooaCart"));

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

let cart = readCart();

/* =========================
   要素の取得
========================= */

const cartItems = document.getElementById("cart-items");
const cartEmpty = document.getElementById("cart-empty");
const cartLayout = document.getElementById("cart-layout");

const cartCount = document.getElementById("cart-count");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartShipping = document.getElementById("cart-shipping");
const cartTotal = document.getElementById("cart-total");

const shippingNote = document.getElementById("shipping-note");
const checkoutBtn = document.getElementById("checkout-btn");
const cartMessage = document.getElementById("cart-message");

/* =========================
   金額の表示
========================= */

function formatPrice(price) {
  return "￥" + price.toLocaleString("ja-JP");
}

/* =========================
   カートデータの保存
========================= */

function saveCart() {
  try {
    localStorage.setItem("mooaCart", JSON.stringify(cart));

    return true;
  } catch {
    alert("カートの内容を保存できませんでした。");

    return false;
  }
}

/* =========================
   カートの商品表示
========================= */

function renderCart() {
  cartItems.innerHTML = "";
  cartMessage.textContent = "";

  // カートが空の場合

  if (cart.length === 0) {
    cartEmpty.hidden = false;
    cartLayout.hidden = true;

    return;
  }

  cartEmpty.hidden = true;
  cartLayout.hidden = false;

  // 商品ごとの表示

  cart.forEach((item) => {
    const article = document.createElement("article");

    article.className = "cart-item";

    // 商品画像とリンク

    const imageLink = document.createElement("a");
    imageLink.className = "cart-item-image";
    imageLink.href = "./product.html?id=" + encodeURIComponent(item.id);

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;

    imageLink.appendChild(image);

    // 商品情報

    const info = document.createElement("div");
    info.className = "cart-item-info";

    const name = document.createElement("a");
    name.className = "cart-item-name";
    name.href = imageLink.href;
    name.textContent = item.name;

    const price = document.createElement("p");
    price.className = "cart-item-price";
    price.textContent = formatPrice(item.price);

    // 数量変更

    const quantityControl = document.createElement("div");
    quantityControl.className = "cart-quantity-control";

    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.textContent = "−";
    minusButton.disabled = item.quantity <= 1;
    minusButton.setAttribute("aria-label", "数量を減らす");

    const quantityText = document.createElement("span");
    quantityText.textContent = item.quantity;

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.textContent = "＋";
    plusButton.disabled = item.quantity >= 99;
    plusButton.setAttribute("aria-label", "数量を増やす");

    quantityControl.append(minusButton, quantityText, plusButton);

    // 削除ボタン

    const removeButton = document.createElement("button");

    removeButton.type = "button";
    removeButton.className = "cart-remove-btn";
    removeButton.textContent = "削除";

    // 商品の小計

    const itemTotal = document.createElement("p");

    itemTotal.className = "cart-item-total";
    itemTotal.textContent = formatPrice(item.price * item.quantity);

    // 数量変更のイベント

    minusButton.addEventListener("click", () => {
      changeQuantity(item.id, -1);
    });

    plusButton.addEventListener("click", () => {
      changeQuantity(item.id, 1);
    });

    // 削除のイベント

    removeButton.addEventListener("click", () => {
      removeItem(item.id);
    });

    // 商品情報をまとめる

    info.append(name, price, quantityControl, removeButton);

    article.append(imageLink, info, itemTotal);

    cartItems.appendChild(article);
  });

  updateTotal();
}

/* =========================
   数量の変更
========================= */

function changeQuantity(id, amount) {
  const item = cart.find((product) => product.id === id);

  if (!item) return;

  const previousQuantity = item.quantity;

  item.quantity = Math.max(1, Math.min(99, item.quantity + amount));

  if (saveCart()) {
    renderCart();
  } else {
    item.quantity = previousQuantity;
  }
}

/* =========================
   商品の削除
========================= */

function removeItem(id) {
  const previousCart = cart;

  cart = cart.filter((item) => item.id !== id);

  if (saveCart()) {
    renderCart();
  } else {
    cart = previousCart;
  }
}

/* =========================
   合計金額の計算
========================= */

function updateTotal() {
  const subtotal = cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);

  const quantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  // 10,000円以上で送料無料

  const freeShippingPrice = 10000;

  const shipping = subtotal >= freeShippingPrice ? 0 : 550;

  const total = subtotal + shipping;

  cartCount.textContent = quantity + (quantity === 1 ? " item" : " items");

  cartSubtotal.textContent = formatPrice(subtotal);

  cartShipping.textContent =
    shipping === 0 ? "送料無料" : formatPrice(shipping);

  cartTotal.textContent = formatPrice(total);

  // 送料無料までの金額

  if (subtotal >= freeShippingPrice) {
    shippingNote.textContent = "送料無料でお届けします。";
  } else {
    shippingNote.textContent =
      "あと" +
      formatPrice(freeShippingPrice - subtotal) +
      "で送料無料になります。";
  }
}

/* =========================
   購入ボタン（デモ）
========================= */

checkoutBtn.addEventListener("click", () => {
  cartMessage.textContent = "デモサイトのため、実際の購入手続きはできません。";
});

/* =========================
   初期表示・ページ復帰時
========================= */

renderCart();

window.addEventListener("pageshow", () => {
  cart = readCart();

  renderCart();
});
