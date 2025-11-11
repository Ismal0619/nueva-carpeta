let hamburguesa = document.getElementById("hamburguesa");
let menu = document.querySelector("nav ul");

hamburguesa.addEventListener("click", () => {
  menu.classList.toggle("active");
});