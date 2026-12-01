const openButton = document.getElementById("openButton");
const inside = document.getElementById("inside");

openButton.addEventListener("click", () => {
  inside.scrollIntoView({ behavior: "smooth", block: "start" });
  openButton.textContent = "Enjoy your little surprise ✓";
  openButton.disabled = true;
});
