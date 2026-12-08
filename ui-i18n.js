// Traducción de la interfaz al inglés para el curso de español (idioma de apoyo "en").
// Funciona sobre el DOM: traduce los textos que coinciden con el diccionario y restaura
// los originales al volver al español. El texto en idioma meta (lang distinto del de la
// página) no se toca nunca.
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.UiI18n = api;
})(typeof self !== "undefined" ? self : globalThis, function (root) {
  const EXACT = {
    // Cabecera y pantalla de inicio
    "Ir al inicio": "Go to home",
    "🔇 Sonido": "🔇 Sound",
    "🔊 Sonido": "🔊 Sound",
    "Guardar mi progreso": "Save my progress",
    "Aprende a tu ritmo": "Learn at your own pace",
    "¿Qué idioma quieres aprender?": "Which language do you want to learn?",
    "Elige un idioma para ver el curso disponible. Tu progreso se guarda en este dispositivo.":
      "Choose a language to see the available course. Your progress is saved on this device.",
    "Idiomas disponibles": "Available languages",
    "Empezar": "Start",
    "Próximamente": "Coming soon",
    "← Cambiar idioma": "← Change language",
    "Práctica y recursos": "Practice and resources",
    "Hacer diagnóstico": "Take the placement test",
    "Exportar fichas para Anki": "Export Anki flashcards",
    "Audio, pronunciación y escucha": "Audio, pronunciation and listening",
    "Escuchar práctica guiada": "Listen to guided practice",
    "Tu progresión por niveles": "Your progress by level",
    "Ir a una unidad": "Go to a unit",
    "Tu avance": "Your progress",
    "Repasar errores": "Review mistakes",
    "Aún no tienes elementos para repasar": "You have nothing to review yet",
    "Aún no tienes actividades para repasar": "You have no activities to review yet",
    "Nivel actual": "Current level",
    "Disponible ahora": "Available now",
    "Siguiente etapa · En preparación": "Next stage · In preparation",
    "Contenido en preparación": "Content in preparation",
    "Pronto": "Soon",
    // Lección
    "Volver al curso": "Back to the course",
    "Progreso de la lección": "Lesson progress",
    "Objetivo de la lección": "Lesson goal",
    "Escuchar": "Listen",
    "🔊 Escuchar": "🔊 Listen",
    "🔊 Escuchar ejemplo": "🔊 Listen to the example",
    "Opciones de respuesta": "Answer options",
    "Comprobar": "Check",
    "Continuar": "Continue",
    "Siguiente": "Next",
    "Siguiente pregunta": "Next question",
    "Terminar lección": "Finish lesson",
    "Terminar diálogo": "Finish dialogue",
    "Ya lo vi · Continuar": "Got it · Continue",
    "Ya lo entendí · Continuar": "I understand · Continue",
    "He practicado · Continuar": "I've practised · Continue",
    "Regla": "Rule",
    "Recuerda": "Remember",
    "Escribe la palabra": "Type the word",
    "Escribe tu frase (opcional)": "Write your sentence (optional)",
    "Escribe tu respuesta para practicar (opcional)": "Write your answer to practise (optional)",
    "Puedes practicar en voz alta o en silencio. No es necesario grabarte.":
      "You can practise out loud or silently. You don't need to record yourself.",
    "02 · Vocabulario clave": "02 · Key vocabulary",
    "03 · Gramática en contexto": "03 · Grammar in context",
    "04 · Práctica guiada": "04 · Guided practice",
    "05 · Producción libre": "05 · Free production",
    "06 · Autoevaluación · Mini-quiz": "06 · Self-check · Mini quiz",
    "Esa respuesta no encaja en esta situación. Prueba otra opción.": "That answer doesn't fit this situation. Try another option.",
    "¡Bien! Esa respuesta encaja. 🎉": "Nice! That answer fits. 🎉",
    "Casi. Revisa la frase e inténtalo otra vez.": "Almost. Check the sentence and try again.",
    "¡Correcto! Muy bien. 🎉": "Correct! Well done. 🎉",
    "Cargando voces…": "Loading voices…",
    "La reproducción de voz no está disponible en este dispositivo.": "Voice playback is not available on this device.",
    "Tu dispositivo no tiene una voz para este idioma. Puedes instalarla en los ajustes de voz del sistema.":
      "Your device has no voice for this language. You can install one in your system's voice settings.",
    "Las voces aún no están listas. Vuelve a tocar el audio en unos segundos.": "The voices aren't ready yet. Tap the audio again in a few seconds.",
    "No se pudo reproducir el audio. Comprueba las voces y el sonido de tu dispositivo.":
      "The audio couldn't be played. Check your device's voices and sound.",
    // Lección completada
    "¡Lección completada!": "Lesson complete!",
    "Racha actual": "Current streak",
    "Progreso hacia el siguiente nivel": "Progress towards the next level",
    "Ya habías completado esta lección: no suma XP, pero tu racha cuenta.": "You had already completed this lesson: it adds no XP, but your streak counts.",
    "Termínala sin errores para ganar 5 XP más.": "Finish it without mistakes to earn 5 more XP.",
    "1 día": "1 day",
    // Evaluaciones
    "Cerrar evaluación": "Close the assessment",
    "Cerrar": "Close",
    "Evaluación completada": "Assessment complete",
    "Orientación inicial · No califica": "Initial guidance · Not graded",
    "Ver clave de respuestas explicada": "See the explained answer key",
    "No hay preguntas disponibles para esta evaluación.": "There are no questions available for this assessment.",
    "Correcto.": "Correct.",
    "Tienes una base sólida para comenzar A1; el siguiente nivel todavía está en preparación.":
      "You have a solid base to start A1; the next level is still in preparation.",
    "Tienes algunos conocimientos previos; empieza A1 y presta atención a los temas que te resultaron difíciles.":
      "You have some prior knowledge; start A1 and pay attention to the topics you found difficult.",
    "Te recomendamos empezar por las primeras lecciones de A1 y avanzar a tu ritmo.":
      "We recommend starting with the first A1 lessons and moving forward at your own pace.",
    "Módulo superado como referencia formativa. Continúa con la siguiente unidad y repasa las respuestas que te costaron.":
      "Module passed as a learning reference. Continue with the next unit and review the answers you found hard.",
    "Usa las explicaciones para repasar y vuelve a intentar la evaluación cuando te sientas preparado.":
      "Use the explanations to review and try the assessment again when you feel ready.",
    // Cuenta
    "Tu cuenta": "Your account",
    "Guarda tu progreso": "Save your progress",
    "Te enviamos un enlace por correo para entrar, sin contraseña. Tu racha, tus puntos y tus lecciones quedarán guardados en tu cuenta.":
      "We'll email you a link to sign in, with no password. Your streak, points and lessons will be saved to your account.",
    "Al entrar por primera vez se suben las lecciones que ya completaste: cada una suma 10 XP y la racha de tu cuenta empieza a contar desde hoy.":
      "The first time you sign in, the lessons you've already completed are uploaded: each one adds 10 XP and your account streak starts counting from today.",
    "Correo electrónico": "Email address",
    "nombre@correo.com": "name@email.com",
    "Enviarme un enlace": "Email me a link",
    "Enviando enlace…": "Sending link…",
    "Nombre visible": "Display name",
    "Entre 2 y 30 caracteres": "Between 2 and 30 characters",
    "Guardar": "Save",
    "Salir": "Sign out",
    "Nombre guardado.": "Name saved.",
    "👤 Sin conexión": "👤 Offline",
    // Avisos
    "No se pudo guardar el progreso en este dispositivo.": "Your progress couldn't be saved on this device.",
    "Modo sin conexión listo después de cargar la app una vez.": "Offline mode is ready after loading the app once.",
    "No se pudo activar el modo sin conexión en este momento.": "Offline mode couldn't be turned on right now.",
    "Para usar el modo sin conexión, abre la app desde localhost o una dirección HTTPS.": "To use offline mode, open the app from localhost or an HTTPS address.",
    "Este navegador no permite activar el modo sin conexión.": "This browser doesn't allow offline mode.",
    // Niveles del MCER
    "Acceso · Principiante": "Access · Beginner",
    "Plataforma · Elemental": "Waystage · Elementary",
    "Umbral · Intermedio": "Threshold · Intermediate",
    "Avanzado · Independiente": "Vantage · Upper intermediate",
    "Maestría": "Mastery"
  };

  // Nombres de los idiomas de la pantalla de inicio.
  const LANGUAGE_NAMES = {
    "Inglés": "English", "Español": "Spanish", "Portugués": "Portuguese", "Francés": "French", "Italiano": "Italian",
    "Alemán": "German", "Mandarín": "Mandarin", "Japonés": "Japanese", "Árabe": "Arabic", "Hindi": "Hindi"
  };

  const languageName = (name) => LANGUAGE_NAMES[name] || name;

  const plural = (n, one, many) => (Number(n) === 1 ? one : many);

  // [patrón, función que devuelve el texto en inglés]
  const PATTERNS = [
    [/^(\d+) de (\d+) lecciones$/, (m) => `${m[1]} of ${m[2]} lessons`],
    [/^(\d+) de (\d+) lecciones completadas$/, (m) => `${m[1]} of ${m[2]} lessons completed`],
    [/^(\d+) min · (\d+) actividades$/, (m) => `${m[1]} min · ${m[2]} activities`],
    [/^Curso (A1|A2|B1|B2|C1|C2) · (.+)$/, (m) => `Course ${m[1]} · ${languageName(m[2])}`],
    [/^(.+) desde cero$/, (m) => `${languageName(m[1])} from scratch`],
    [/^Evaluación (A1|A2|B1|B2|C1|C2)$/, (m) => `${m[1]} assessment`],
    [/^Evaluación formativa · (.+)$/, (m) => `Formative assessment · ${m[1]}`],
    [/^Evaluación del módulo \((\d+) preguntas\)$/, (m) => `Module assessment (${m[1]} questions)`],
    [/^Hacer diagnóstico (.+)$/, (m) => `Take the ${m[1]} placement test`],
    [/^Diagnóstico de (.+)$/, (m) => `${m[1]} placement test`],
    [/^Evaluación · (.+)$/, (m) => `Assessment · ${m[1]}`],
    [/^Último diagnóstico (.+?): (\d+)% · (.+)$/, (m) => `Last ${m[1]} placement test: ${m[2]}% · ${m[3]}`],
    [/^(\d+) (actividad pendiente|actividades pendientes)$/, (m) => `${m[1]} ${plural(m[1], "activity to review", "activities to review")}`],
    [/^Racha: (\d+) (día|días)$/, (m) => `Streak: ${m[1]} ${plural(m[1], "day", "days")}`],
    [/^(\d+) (día|días)$/, (m) => `${m[1]} ${plural(m[1], "day", "days")}`],
    [/^(\d+) puntos de experiencia$/, (m) => `${m[1]} experience points`],
    [/^Nv\. (\d+)$/, (m) => `Lv. ${m[1]}`],
    [/^Nivel (\d+)$/, (m) => `Level ${m[1]}`],
    [/^¡Subiste al nivel (\d+)!$/, (m) => `You reached level ${m[1]}!`],
    [/^Nivel (\d+) · (\d+) de (\d+) XP para el nivel (\d+)$/, (m) => `Level ${m[1]} · ${m[2]} of ${m[3]} XP to level ${m[4]}`],
    [/^Unidad (\d+): (.+?)(, completada|, en curso)?$/, (m) =>
      `Unit ${m[1]}: ${m[2]}${m[3] === ", completada" ? ", completed" : m[3] ? ", in progress" : ""}`],
    [/^(.+), bloqueada: completa la lección anterior$/, (m) => `${m[1]}, locked: complete the previous lesson`],
    [/^Continuar con la lección: (.+)$/, (m) => `Continue with the lesson: ${m[1]}`],
    [/^Escuchar (.+)$/, (m) => `Listen to ${m[1]}`],
    [/^Completa la frase en (.+)$/, (m) => `Complete the sentence in ${m[1] === "español" ? "Spanish" : m[1]}`],
    [/^Repaso · (.+)$/, (m) => `Review · ${translate(m[1])}`],
    [/^La respuesta correcta es «(.+)»\.$/, (m) => `The correct answer is «${m[1]}».`],
    [/^¿Qué significa «(.+)»\?$/, (m) => `What does «${m[1]}» mean?`],
    [/^«(.+)» significa «(.+)»\. Repasa el vocabulario de esta lección\.$/, (m) => `«${m[1]}» means «${m[2]}». Review this lesson's vocabulary.`],
    [/^Respuesta: (.+?)\. (.+)$/, (m) => `Answer: ${m[1]}. ${m[2]}`],
    [/^Resultado: (\d+)% \((\d+)\/(\d+)\)(.*)$/, (m) => `Result: ${m[1]}% (${m[2]}/${m[3]})${m[4]}`],
    [/^Gramática: (.+)\. Sonidos: (.+)\. Léxico: (.+)\. Práctica: (.+)\.$/, (m) =>
      `Grammar: ${m[1]}. Sounds: ${m[2]}. Vocabulary: ${m[3]}. Practice: ${m[4]}.`],
    [/^Pronunciación: (.+)$/, (m) => `Pronunciation: ${m[1]}`],
    [/^Entrar al curso (.+) de (.+)$/, (m) => `Enter the ${m[2]} ${m[1]} course`],
    [/^Disponible · (.+)$/, (m) => `Available · ${m[1]}`],
    [/^Te enviamos un enlace a (.+)\. Ábrelo en este dispositivo para entrar\.$/, (m) => `We sent a link to ${m[1]}. Open it on this device to sign in.`]
  ];

  function translate(text) {
    const lead = (/^\s*/.exec(text) || [""])[0];
    const tail = (/\s*$/.exec(text) || [""])[0];
    const core = text.trim();
    if (!core) return text;
    let out = Object.prototype.hasOwnProperty.call(EXACT, core) ? EXACT[core] : null;
    if (out === null && Object.prototype.hasOwnProperty.call(LANGUAGE_NAMES, core)) out = LANGUAGE_NAMES[core];
    if (out === null) {
      for (const [pattern, build] of PATTERNS) {
        const match = pattern.exec(core);
        if (match) {
          out = build(match);
          break;
        }
      }
    }
    if (out === null) {
      // "02 · Vocabulario clave · Título de la actividad": se traduce la etiqueta del bloque y se deja el resto.
      const block = Object.keys(EXACT).find((key) => /^0\d · /.test(key) && core.startsWith(key + " · "));
      if (block) out = EXACT[block] + core.slice(block.length);
    }
    if (out === null && core.includes(" · ")) {
      // Etiquetas compuestas ("02 · Vocabulario clave · Título"): se traduce cada parte.
      const parts = core.split(" · ");
      const done = parts.map((part) => translate(part));
      if (done.some((part, index) => part !== parts[index])) out = done.join(" · ");
    }
    return out === null ? text : lead + out + tail;
  }

  // ---- DOM ----
  const ATTRIBUTES = ["aria-label", "title", "placeholder"];
  const textOriginals = new WeakMap();
  const attrOriginals = new WeakMap();
  let language = "es";
  let observer = null;
  let applying = false;

  // El texto cuyo idioma no es el de la página (por ejemplo, el curso en español) no se traduce.
  function isTargetLanguage(element) {
    const owner = element.closest && element.closest("[lang]");
    return Boolean(owner) && owner !== root.document.documentElement;
  }

  function translateText(node) {
    const parent = node.parentElement;
    if (!parent || /^(SCRIPT|STYLE|TEXTAREA)$/.test(parent.tagName) || isTargetLanguage(parent)) return;
    const original = textOriginals.has(node) ? textOriginals.get(node) : node.nodeValue;
    const next = translate(original);
    if (next !== original) {
      if (!textOriginals.has(node)) textOriginals.set(node, original);
      if (node.nodeValue !== next) node.nodeValue = next;
    } else if (textOriginals.has(node) && node.nodeValue !== textOriginals.get(node)) {
      // Texto nuevo escrito por la app encima de uno ya traducido: se vuelve a evaluar.
      const fresh = translate(node.nodeValue);
      if (fresh !== node.nodeValue) node.nodeValue = fresh;
    }
  }

  function translateAttributes(element) {
    if (isTargetLanguage(element)) return;
    for (const name of ATTRIBUTES) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      const saved = attrOriginals.get(element) || {};
      const original = name in saved ? saved[name] : current;
      const next = translate(original);
      if (next !== original) {
        saved[name] = original;
        attrOriginals.set(element, saved);
        if (current !== next) element.setAttribute(name, next);
      } else if (name in saved && current !== original) {
        const fresh = translate(current);
        if (fresh !== current) element.setAttribute(name, fresh);
      }
    }
  }

  function walk(node) {
    if (node.nodeType === 3) return translateText(node);
    if (node.nodeType !== 1) return;
    translateAttributes(node);
    const walker = root.document.createTreeWalker(node, 1 | 4);
    let current = walker.nextNode();
    while (current) {
      if (current.nodeType === 3) translateText(current);
      else translateAttributes(current);
      current = walker.nextNode();
    }
  }

  function restore(node) {
    const walker = root.document.createTreeWalker(node, 1 | 4);
    let current = walker.currentNode;
    while (current) {
      if (current.nodeType === 3 && textOriginals.has(current)) current.nodeValue = textOriginals.get(current);
      if (current.nodeType === 1 && attrOriginals.has(current)) {
        const saved = attrOriginals.get(current);
        for (const name of Object.keys(saved)) current.setAttribute(name, saved[name]);
      }
      current = walker.nextNode();
    }
  }

  function run(task) {
    if (applying) return;
    applying = true;
    try {
      task();
    } finally {
      applying = false;
    }
  }

  function setLanguage(next) {
    const target = next === "en" ? "en" : "es";
    if (target === language) return;
    language = target;
    const body = root.document.body;
    if (!body) return;
    if (language === "en") {
      run(() => walk(body));
      observer = new root.MutationObserver((mutations) => {
        run(() => {
          for (const mutation of mutations) {
            if (mutation.type === "childList") mutation.addedNodes.forEach(walk);
            else if (mutation.type === "characterData") walk(mutation.target);
            else if (mutation.type === "attributes") translateAttributes(mutation.target);
          }
        });
      });
      observer.observe(body, {
        subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRIBUTES
      });
    } else {
      if (observer) observer.disconnect();
      observer = null;
      run(() => restore(body));
    }
  }

  return { translate, setLanguage, EXACT, PATTERNS };
});
