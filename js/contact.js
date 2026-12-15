/* =========================
   CONTACT お問い合わせ
========================= */

const contactForm = document.getElementById("contact-form");

const formSection = document.getElementById("contact-form-section");

const successSection = document.getElementById("contact-success");

const messageInput = document.getElementById("contact-message");

const characterCount = document.getElementById("character-count");

const nameInput = document.getElementById("contact-name");

/* =========================
   文字数カウント
========================= */

function updateCharacterCount() {
  characterCount.textContent = messageInput.value.length;
}

messageInput.addEventListener("input", updateCharacterCount);

updateCharacterCount();

/* =========================
   空白のみの入力を防止
========================= */

[nameInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => {
    input.setCustomValidity(
      input.value && !input.value.trim() ? "内容を入力してください。" : ""
    );
  });
});

/* =========================
   フォームの送信（デモ）
========================= */

contactForm.addEventListener("submit", (event) => {
  // 実際の送信を停止

  event.preventDefault();

  // 入力内容の確認

  if (!contactForm.reportValidity()) {
    return;
  }

  // 入力内容をリセット

  contactForm.reset();

  updateCharacterCount();

  // フォームを非表示

  formSection.hidden = true;

  // 完了画面を表示

  successSection.hidden = false;

  successSection.focus({
    preventScroll: true,
  });

  // 完了画面までスクロール

  successSection.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",

    block: "start",
  });
});
