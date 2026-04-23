document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Gracias por contactarnos. Pronto te responderemos.");
});

// Scroll suave
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        const section = document.querySelector(this.getAttribute("href"));
        section.scrollIntoView({ behavior: "smooth" });
    });
});