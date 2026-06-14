const filterButtons = document.querySelectorAll("[data-filter]");
const workCards = document.querySelectorAll(".work-card");
const copyButton = document.querySelector("[data-copy-template]");
const template = document.querySelector("#message-template");
const copyStatus = document.querySelector(".copy-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    workCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
    });
  });
});

copyButton?.addEventListener("click", async () => {
  const text = template?.textContent.trim().replace(/\s+/g, " ");

  if (!text) return;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      copyWithTextarea(text);
    }
    copyStatus.textContent = "コピーしました。";
  } catch {
    try {
      copyWithTextarea(text);
      copyStatus.textContent = "コピーしました。";
    } catch {
      selectTemplateText();
      copyStatus.textContent = "本文を選択しました。コピー操作をしてください。";
    }
  }
});

function copyWithTextarea(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-1000px";
  document.body.appendChild(textarea);
  textarea.select();

  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Copy failed");
  }
}

function selectTemplateText() {
  if (!template) return;

  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(template);
  selection.removeAllRanges();
  selection.addRange(range);
}
