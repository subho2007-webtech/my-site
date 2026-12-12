const btn = document.querySelector("#themeToggle");
if (btn) {
  btn.addEventListener("click", () => {
    document.body.classList.toggle("light");
  });
}