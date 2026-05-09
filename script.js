const body = document.body;
const buttons = document.querySelectorAll("[data-theme-choice]");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextTheme = button.dataset.themeChoice;
    body.dataset.theme = nextTheme;

    buttons.forEach((item) => {
      item.classList.toggle("active", item === button);
    });
  });
});
