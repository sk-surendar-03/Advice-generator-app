const adviceId = document.querySelector(".advice-id");
const adviceText = document.querySelector(".advice-text");
const diceButton = document.querySelector(".dice-button");

async function getAdvice() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice", { cache: "no-cache" });
    const data = await response.json();
    const { id, advice } = data.slip;

    adviceId.textContent = `Advice #${id}`;
    adviceText.textContent = `"${advice}"`;
  } catch (error) {
    adviceText.textContent = "Oops! Could not fetch advice.";
  }
}

diceButton.addEventListener("click", getAdvice);

// Load one advice when the page starts
getAdvice();
