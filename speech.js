// Elección de voz y limpieza de texto para la síntesis de voz del navegador.
// Funciones puras: sin DOM ni speechSynthesis, para poder probarlas en Node.
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Speech = api;
})(typeof self !== "undefined" ? self : globalThis, function () {
  // Voces de broma o de baja calidad que los sistemas listan para todos los idiomas.
  const NOVELTY_VOICES = new Set([
    "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "eddy", "flo", "fred",
    "good news", "grandma", "grandpa", "jester", "junior", "kathy", "organ", "ralph", "reed",
    "rocko", "sandy", "shelley", "superstar", "trinoids", "whisper", "wobble", "zarvox"
  ]);

  // Señales de voces neuronales o descargadas en alta calidad.
  const PREMIUM_HINTS = /\b(premium|enhanced|mejorad[ao]|neural|natural|siri)\b/i;
  const CLOUD_HINTS = /^(google|microsoft .* online)/i;

  // Voces del sistema conocidas por sonar naturales en cada idioma.
  const KNOWN_GOOD = {
    it: ["alice", "federica", "luca", "elsa", "isabella", "diego"],
    en: ["samantha", "ava", "allison", "susan", "zoe", "evan", "nathan", "daniel", "serena", "kate", "aria", "jenny", "guy"],
    es: ["mónica", "monica", "jorge", "marisol", "paulina", "elvira", "alvaro", "álvaro", "helena"],
    pt: ["luciana", "felipe", "fernanda", "francisca", "thiago"],
    fr: ["amélie", "amelie", "thomas", "audrey", "aurélie", "denise", "henri"],
    de: ["anna", "petra", "markus", "yannick", "helena", "katja", "conrad"],
    zh: ["tingting", "lili", "meijia", "yu-shu", "xiaoxiao", "yunxi", "huihui"],
    ja: ["kyoko", "otoya", "o-ren", "hattori", "nanami", "keita", "haruka"],
    ar: ["majed", "laila", "tarik", "hamed", "zariyah"],
    hi: ["lekha", "kiyara", "neel", "swara", "madhur", "kalpana"]
  };

  function baseName(voice) {
    // "Eddy (Alemán (Alemania))" -> "eddy"; "Microsoft Elsa - Italian" -> "microsoft elsa"
    return String(voice.name || "").split(" (")[0].split(/\s[-–]\s/)[0].trim().toLocaleLowerCase("en");
  }

  function normalizeLang(lang) {
    return String(lang || "").replace(/_/g, "-").toLocaleLowerCase("en");
  }

  function scoreVoice(voice, language) {
    const wanted = normalizeLang(language);
    const prefix = wanted.split("-")[0];
    const lang = normalizeLang(voice.lang);
    if (lang.split("-")[0] !== prefix) return -Infinity;

    const name = baseName(voice);
    const label = `${voice.name} ${voice.voiceURI || ""}`;
    if (NOVELTY_VOICES.has(name)) return -1000;

    let score = 0;
    if (lang === wanted) score += 30;
    if (PREMIUM_HINTS.test(label)) score += 60;
    if (CLOUD_HINTS.test(String(voice.name || ""))) score += 50;
    const goodNames = KNOWN_GOOD[prefix] || [];
    if (goodNames.some((good) => name === good || name.endsWith(` ${good}`))) score += 40;
    if (voice.default) score += 5;
    return score;
  }

  function chooseVoice(voices, language) {
    let best = null;
    let bestScore = -Infinity;
    for (const voice of voices || []) {
      const score = scoreVoice(voice, language);
      if (score > bestScore) {
        best = voice;
        bestScore = score;
      }
    }
    // Una voz de broma es peor que dejar que el sistema elija por idioma.
    return bestScore > -1000 ? best : null;
  }

  // Deja solo lo que debe pronunciarse en el idioma de destino.
  function cleanSpeechText(text) {
    return String(text ?? "")
      .split(/\s+—\s+/u, 1)[0]          // "Ciao — Hola": solo la parte en el idioma
      .replace(/\[[^\]]*\]/g, " ")      // [notas]
      .replace(/\s*\/\s*/g, ", ")       // alternativas "ciao / salve" -> pausa breve
      .replace(/_{2,}|…{1,}|\.{3,}/g, ", ") // huecos de completar
      .replace(/\s+([,.!?;:])/g, "$1")
      .replace(/(,\s*){2,}/g, ", ")
      .replace(/^[\s,]+|[\s,]+$/g, "")
      .replace(/\s{2,}/g, " ");
  }

  // Chrome corta frases largas; se reparten en trozos por oración.
  function splitForSpeech(text, maxLength = 180) {
    const sentences = String(text).match(/[^.!?。！？]+[.!?。！？]*\s*/gu) || [String(text)];
    const chunks = [];
    let current = "";
    for (const sentence of sentences) {
      if (current && (current + sentence).length > maxLength) {
        chunks.push(current.trim());
        current = "";
      }
      current += sentence;
    }
    if (current.trim()) chunks.push(current.trim());
    return chunks;
  }

  // Chrome y el navegador de la app cargan las voces varios segundos tarde y no
  // siempre emiten "voiceschanged": se consulta la lista hasta que llega.
  function waitForVoices(synth, { timeout = 8000, interval = 150 } = {}) {
    return new Promise((resolve) => {
      const started = Date.now();
      const check = () => {
        const voices = synth.getVoices();
        if (voices.length) return resolve(voices);
        if (Date.now() - started >= timeout) return resolve([]);
        setTimeout(check, interval);
      };
      check();
    });
  }

  return { scoreVoice, chooseVoice, cleanSpeechText, splitForSpeech, waitForVoices };
});
