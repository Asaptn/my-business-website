document.querySelector(".btn").addEventListener("click", () => {
  alert("Thanks for getting started!");
});
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Message sent! I will contact you soon.");
});

