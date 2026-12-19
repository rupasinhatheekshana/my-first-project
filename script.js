const themeButton = document.getElementById("theme-toggle");
const body = document.body;

themeButton.addEventListener("click", () => {
  body.classList.toggle("light-mode");

  if (body.classList.contains("light-mode")) {
    themeButton.textContent = "🌙 Dark Mode";
  } else {
    themeButton.textContent = "☀️ Light Mode";
  }
});
