const openBtn = document.querySelector("#openSubjectSelectBtn");
const homeDropdown = document.querySelector("#homeSubjectDropdown");

if (openBtn && homeDropdown) {
  openBtn.addEventListener("click", () => {
    window.location.href = homeDropdown.value;
  });
}
