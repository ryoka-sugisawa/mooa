/* =========================
   SHOP 商品一覧
========================= */

const filters = document.querySelectorAll(".shop-filter");
const productList = document.querySelector(".shop-product-list");
const items = Array.from(document.querySelectorAll(".shop-product-item"));

const categoryTitle = document.getElementById("category-title");
const itemCount = document.getElementById("item-count");
const sortSelect = document.getElementById("sort-select");

/* =========================
   カテゴリーの絞り込み
========================= */

function filterProducts(category) {
  let count = 0;

  // 選択中のボタンを変更
  filters.forEach((button) => {
    const isActive = button.dataset.category === category;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });

  // 該当する商品だけ表示
  items.forEach((item) => {
    const isVisible = category === "all" || item.dataset.category === category;

    item.hidden = !isVisible;

    if (isVisible) {
      count++;
    }
  });

  // カテゴリー名を変更
  categoryTitle.textContent =
    category === "all" ? "ALL ITEMS" : category.toUpperCase();

  // 商品数を変更
  itemCount.textContent = count + (count === 1 ? " item" : " items");
}

/* =========================
   カテゴリーボタン
========================= */

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filterProducts(button.dataset.category);
  });
});

/* =========================
   商品の並び替え
========================= */

sortSelect.addEventListener("change", () => {
  const sortedItems = [...items];

  // 価格の安い順
  if (sortSelect.value === "low") {
    sortedItems.sort(
      (a, b) => Number(a.dataset.price) - Number(b.dataset.price)
    );
  }

  // 価格の高い順
  else if (sortSelect.value === "high") {
    sortedItems.sort(
      (a, b) => Number(b.dataset.price) - Number(a.dataset.price)
    );
  }

  // 並び替えた商品を表示
  sortedItems.forEach((item) => {
    productList.appendChild(item);
  });
});

/* =========================
   TOPページからのカテゴリー指定
========================= */

const params = new URLSearchParams(window.location.search);
const selectedCategory = params.get("category");

const validCategories = ["all", "living", "dining", "toilet", "care", "toy"];

filterProducts(
  validCategories.includes(selectedCategory) ? selectedCategory : "all"
);
