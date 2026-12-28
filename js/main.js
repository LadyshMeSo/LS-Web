document.addEventListener('DOMContentLoaded', () => {
    const featuredVideo = document.querySelector('.featured-video');
    if (featuredVideo) {
        featuredVideo.playbackRate = 2.5; // ajusta 2, 2.5 o 3 a tu gusto
    }
});

document.addEventListener("DOMContentLoaded", () => {

    const backToTop = document.getElementById("back-to-top");
    const heroSection = document.querySelector(".hero");
    const sections = document.querySelectorAll("body > section");

    function esColorClaro(rgbString) {
        const match = rgbString.match(/\d+/g);
        if (!match) return false;
        const [r, g, b] = match.map(Number);
        const luminancia = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return luminancia > 0.5;
    }

    function actualizarBoton() {

        const heroHeight = heroSection.offsetHeight;

        // Mostrar/ocultar
        if (window.scrollY > heroHeight - 100) {
            backToTop.classList.add("visible");
        } else {
            backToTop.classList.remove("visible");
        }

        // Detectar color de fondo actual
        const scrollPosition = window.scrollY + window.innerHeight - 80;
        let esClaro = false;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < bottom) {
                const bgColor = getComputedStyle(section).backgroundColor;
                esClaro = esColorClaro(bgColor);
            }
        });

        backToTop.classList.toggle("light", esClaro);

    }

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", actualizarBoton);
    actualizarBoton();

});