function toggleMenu() {
    const nav = document.getElementById("mainNav");

    if (nav) {
        nav.classList.toggle("open");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".year").forEach(element => {
        element.textContent = new Date().getFullYear();
    });
});