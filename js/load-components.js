document.addEventListener("DOMContentLoaded", function () {
  loadComponent("navbar-container", "/components/navbar.html");
  loadComponent("footer-container", "/components/footer.html");
});

function loadComponent(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    })
    .catch(error => console.error("Error loading component:", error));
}