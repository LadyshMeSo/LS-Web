const header = document.querySelector(".header");
const sections = document.querySelectorAll("body > section");

function esColorClaro(rgbString) {

    const match = rgbString.match(/\d+/g);
    if (!match) return false;

    const [r, g, b] = match.map(Number);

    // Fórmula de luminancia percibida
    const luminancia = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    return luminancia > 0.5;

}

function cambiarNavbar() {

    const navbarHeight = header.offsetHeight;
    const scrollPosition = window.scrollY + navbarHeight / 2;

    let esClaro = false;

    sections.forEach((section) => {

        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < bottom) {
            const bgColor = getComputedStyle(section).backgroundColor;
            esClaro = esColorClaro(bgColor);
        }

    });

    if (esClaro) {
        header.classList.add("light-navbar");
    } else {
        header.classList.remove("light-navbar");
    }

}

window.addEventListener("scroll", cambiarNavbar);
window.addEventListener("load", cambiarNavbar);