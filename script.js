const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const recommendationForm = document.getElementById("recommendation-form");
const recommendationList = document.getElementById("recommendation-list");

recommendationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("recommender-name").value.trim();
  const message = document.getElementById("recommendation-message").value.trim();

  if (!message) {
    alert("Please enter a recommendation before submitting.");
    return;
  }

  const card = document.createElement("blockquote");
  card.className = "recommendation";

  const quoteMark = document.createElement("span");
  quoteMark.className = "quote-mark";
  quoteMark.textContent = "“";

  const paragraph = document.createElement("p");
  paragraph.textContent = name ? `${message} — ${name}` : message;

  card.append(quoteMark, paragraph);
  recommendationList.appendChild(card);
  recommendationForm.reset();

  window.alert("Thank you for submitting a recommendation!");
});
