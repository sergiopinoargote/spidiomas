// Micro-interacciones: animaciones, contador animado, vibración y tono opcional.
(function (root) {
  const SOUND_KEY = "idiomas-sp-sound";
  let audioContext = null;

  function prefersReducedMotion() {
    return Boolean(root.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }

  // Quita y vuelve a poner la clase para que la animación se repita en cada llamada.
  function playFx(element, className) {
    if (!element) return;
    element.classList.remove(className);
    void element.offsetWidth;
    element.classList.add(className);
    element.addEventListener("animationend", () => element.classList.remove(className), { once: true });
  }

  function countUp(element, from, to, ms = 600) {
    if (!element) return;
    if (prefersReducedMotion() || from === to || typeof root.requestAnimationFrame !== "function") {
      element.textContent = String(to);
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / ms, 1);
      element.textContent = String(Math.round(from + (to - from) * progress));
      if (progress < 1) root.requestAnimationFrame(tick);
    };
    element.textContent = String(from);
    root.requestAnimationFrame(tick);
  }

  // Las posiciones van por CSSOM (style.setProperty), que la política de seguridad sí permite.
  function confetti(layer, count = 36) {
    if (!layer) return;
    layer.replaceChildren();
    if (prefersReducedMotion()) return;
    for (let i = 0; i < count; i += 1) {
      const piece = root.document.createElement("i");
      piece.style.setProperty("--x", `${Math.round(((i + Math.random()) / count) * 100)}%`);
      piece.style.setProperty("--delay", `${(Math.random() * 0.5).toFixed(2)}s`);
      piece.style.setProperty("--turn", `${Math.round(Math.random() * 720 - 360)}deg`);
      layer.append(piece);
    }
  }

  function buzz(ms = 80) {
    try {
      root.navigator.vibrate?.(ms);
    } catch (error) {
      // La vibración es un extra: si el dispositivo la rechaza no hay nada que hacer.
    }
  }

  function soundEnabled() {
    try {
      return root.localStorage.getItem(SOUND_KEY) === "on";
    } catch (error) {
      return false;
    }
  }

  function chime() {
    if (!soundEnabled()) return;
    const AudioContextClass = root.AudioContext || root.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      audioContext = audioContext || new AudioContextClass();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const now = audioContext.currentTime;
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(660, now);
      oscillator.frequency.setValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(now);
      oscillator.stop(now + 0.25);
    } catch (error) {
      console.error("No se pudo reproducir el sonido de acierto:", error);
    }
  }

  root.Effects = { playFx, countUp, confetti, buzz, chime, SOUND_KEY };
})(window);
