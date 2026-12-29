// Shared JavaScript. Keep this lightweight until interactive features are needed.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();
});
