// Personaje que reacciona a las respuestas. Cada ánimo es un SVG de assets/mascot/.
(function (root) {
  const MOODS = ["idle", "happy", "retry", "party", "trophy"];
  const PARTY_COMBO = 3;

  function moodFor({ correct, combo }) {
    if (!correct) return "retry";
    return combo >= PARTY_COMBO ? "party" : "happy";
  }

  function show(image, mood) {
    if (!image) return;
    const known = MOODS.includes(mood) ? mood : "idle";
    image.setAttribute("src", `./assets/mascot/${known}.svg`);
  }

  // Al volver a intentarlo el personaje deja de animar y espera; una celebración se respeta.
  function rest(image) {
    if (image?.getAttribute("src")?.endsWith("/retry.svg")) show(image, "idle");
  }

  const api = { MOODS, moodFor, show, rest };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Mascot = api;
})(typeof window !== "undefined" ? window : globalThis);
