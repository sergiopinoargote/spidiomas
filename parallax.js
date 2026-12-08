// Galería de la portada: las escenas crecen al hacer scroll y la ilustración se mueve a otro ritmo.
(function (root) {
  function init({ gsap, ScrollTrigger, section }) {
    // La galería es un adorno: sin la biblioteca las imágenes se ven igual, quietas.
    if (!gsap || !ScrollTrigger || !section) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      section.querySelectorAll(".showcase-card").forEach((card) => {
        gsap.fromTo(card, { scale: 0.72 }, {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "center 55%", scrub: 0.6 },
        });
        gsap.fromTo(card.querySelector("img"), { yPercent: -2.5, scale: 1.06 }, {
          yPercent: 2.5,
          scale: 1.06,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
  }

  const api = { init };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
    return;
  }
  const section = root.document.getElementById("showcase");
  init({ gsap: root.gsap, ScrollTrigger: root.ScrollTrigger, section });
  // Al volver a la portada la galería reaparece y hay que recalcular sus posiciones.
  if (section && root.ScrollTrigger && root.ResizeObserver) {
    new root.ResizeObserver(() => root.ScrollTrigger.refresh()).observe(section);
  }
})(typeof window !== "undefined" ? window : globalThis);
