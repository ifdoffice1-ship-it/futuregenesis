const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Keep keyboard focus visible for people navigating without a mouse.
document.addEventListener("keydown", (event) => {
  if (event.key === "Tab") document.body.classList.add("keyboard-user");
});