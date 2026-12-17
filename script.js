// 카드 선택 인터랙션: 마우스 클릭 및 키보드 Enter/Space 지원
const cards = document.querySelectorAll(".info-card");

function toggleCard(card) {
  const isSelected = card.classList.toggle("selected");
  card.setAttribute("aria-pressed", String(isSelected));
}

cards.forEach((card) => {
  card.setAttribute("role", "button");
  card.setAttribute("tabindex", "0");
  card.setAttribute("aria-pressed", "false");

  card.addEventListener("click", () => toggleCard(card));
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard(card);
    }
  });
});

// GitHub Pages에 배포되면 실제 홈페이지 주소를 표시한다.
const siteUrl = document.getElementById("site-url");
const placeholder = document.getElementById("site-url-placeholder");
if (location.hostname.endsWith(".github.io")) {
  const address = new URL(".", location.href).href;
  siteUrl.href = address;
  siteUrl.textContent = address;
  siteUrl.hidden = false;
  placeholder.hidden = true;
}
