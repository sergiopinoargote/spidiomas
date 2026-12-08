// Acceso a Supabase: sesión, llamadas RPC, traducción de errores y cola de sincronización.
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Api = api;
})(typeof self !== "undefined" ? self : globalThis, function (root) {
  const KNOWN_CODES = ["not_authenticated", "invalid_lesson", "invalid_name", "invalid_tz"];
  const MESSAGES = {
    not_authenticated: "Inicia sesión para guardar tu progreso.",
    invalid_lesson: "No pudimos registrar esta lección.",
    invalid_name: "El nombre debe tener entre 2 y 30 letras, números, espacios o guiones.",
    invalid_tz: "No pudimos reconocer tu zona horaria.",
    invalid_email: "Escribe un correo válido, por ejemplo nombre@correo.com.",
    rate_limited: "Has pedido demasiados enlaces. Espera un minuto e inténtalo otra vez.",
    network: "Sin conexión. Tu progreso se guardará cuando vuelvas a conectarte.",
    generic: "Algo salió mal. Inténtalo de nuevo."
  };
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u;
  const NAME_PATTERN = /^[\p{L}\p{N} _-]{2,30}$/u;
  const NETWORK_PATTERN = /failed to fetch|load failed|networkerror|network request failed/iu;

  let client = null;

  function remoteLessonId({ language, level }, unitId, lessonId) {
    return `course-${language}-es-${String(level).toLowerCase()}-${unitId}-${lessonId}`;
  }

  // Reduce cualquier error a un código corto. El mensaje original nunca llega a la interfaz.
  function errorCode(error) {
    const message = String(error?.message ?? "");
    if (KNOWN_CODES.includes(message)) return message;
    if (message === "network" || message === "rate_limited" || message === "invalid_email") return message;
    if (NETWORK_PATTERN.test(message) || error?.name === "AuthRetryableFetchError") return "network";
    if (error?.status === 429 || error?.code === "over_email_send_rate_limit") return "rate_limited";
    if (error?.code === "PGRST301" || error?.status === 401 || /jwt/iu.test(message)) return "not_authenticated";
    return "generic";
  }

  function userMessage(code) {
    return Object.hasOwn(MESSAGES, code) ? MESSAGES[code] : MESSAGES.generic;
  }

  function isValidEmail(value) {
    return typeof value === "string" && value.length <= 254 && EMAIL_PATTERN.test(value);
  }

  function isValidDisplayName(value) {
    return typeof value === "string" && NAME_PATTERN.test(value);
  }

  // Lecciones completadas en el dispositivo que el servidor todavía no tiene.
  function missingCompletions(localItems, remoteIds) {
    const remote = new Set(remoteIds);
    return localItems.filter((item) => !remote.has(item.id));
  }

  // Qué hacer con el progreso guardado en el dispositivo cuando entra una cuenta:
  // "adopt" (era de un invitado), "keep" (es de esta cuenta) o "replace" (era de otra cuenta).
  function deviceProgressAction(ownerId, userId) {
    if (!ownerId) return "adopt";
    return ownerId === userId ? "keep" : "replace";
  }

  // Cola persistente de lecciones por enviar. `send` debe rechazar con un Error cuyo
  // mensaje sea un código de errorCode.
  function createSyncQueue({ send, load, save }) {
    let flushing = null;

    function enqueue(item) {
      const items = load();
      if (items.some((queued) => queued.id === item.id)) return;
      save([...items, { id: item.id, mistakes: item.mistakes }]);
    }

    async function runFlush() {
      let sent = 0;
      for (const item of [...load()]) {
        try {
          await send(item);
          sent += 1;
        } catch (error) {
          // Una lección que el servidor no reconoce no se arregla reintentando.
          if (errorCode(error) !== "invalid_lesson") break;
        }
        save(load().filter((queued) => queued.id !== item.id));
      }
      return { sent, remaining: load().length };
    }

    function flush() {
      if (!flushing) {
        flushing = runFlush().finally(() => {
          flushing = null;
        });
      }
      return flushing;
    }

    return { enqueue, flush };
  }

  function config() {
    return root.APP_CONFIG || {};
  }

  function isEnabled() {
    const { SUPABASE_URL, SUPABASE_ANON_KEY } = config();
    return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY && root.supabase?.createClient);
  }

  function getClient() {
    if (!isEnabled()) throw new Error("not_authenticated");
    if (!client) {
      const { SUPABASE_URL, SUPABASE_ANON_KEY } = config();
      client = root.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
    }
    return client;
  }

  // Ejecuta una operación de Supabase y convierte cualquier fallo en un Error con código.
  async function run(label, operation) {
    let result;
    try {
      result = await operation(getClient());
    } catch (error) {
      if (error?.message !== "not_authenticated") console.error(`${label}:`, error);
      throw new Error(errorCode(error));
    }
    if (result?.error) {
      console.error(`${label}:`, result.error);
      throw new Error(errorCode(result.error));
    }
    return result?.data;
  }

  async function getUser() {
    if (!isEnabled()) return null;
    try {
      const { data } = await getClient().auth.getSession();
      const user = data?.session?.user;
      return user ? { id: user.id, email: user.email || "" } : null;
    } catch (error) {
      console.error("No se pudo leer la sesión:", error);
      return null;
    }
  }

  function onAuthChange(callback) {
    if (!isEnabled()) return;
    getClient().auth.onAuthStateChange((event, session) => {
      const user = session?.user;
      // Se difiere para no llamar a Supabase desde dentro de su propio aviso de sesión.
      setTimeout(() => callback(user ? { id: user.id, email: user.email || "" } : null, event), 0);
    });
  }

  async function signIn(email) {
    if (!isValidEmail(email)) throw new Error("invalid_email");
    await run("No se pudo enviar el enlace de acceso", (supabaseClient) =>
      supabaseClient.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${root.location.origin}${root.location.pathname}` }
      }));
  }

  async function signOut() {
    await run("No se pudo cerrar la sesión", (supabaseClient) => supabaseClient.auth.signOut({ scope: "local" }));
  }

  function firstRow(data) {
    return Array.isArray(data) ? data[0] : data;
  }

  function wholeNumber(value) {
    return Number.isInteger(value) && value >= 0 ? value : null;
  }

  async function completeLesson(remoteId, mistakes) {
    const row = firstRow(await run("No se pudo registrar la lección", (supabaseClient) =>
      supabaseClient.rpc("complete_lesson", {
        p_lesson_id: String(remoteId),
        p_mistakes: Math.max(0, Math.min(Number(mistakes) | 0, 50))
      })));
    const totalXp = wholeNumber(row?.total_xp);
    const xpGained = wholeNumber(row?.xp_gained);
    const streak = wholeNumber(row?.streak);
    if (totalXp === null || xpGained === null || streak === null) throw new Error("generic");
    return { totalXp, xpGained, streak };
  }

  async function touchStreak() {
    const row = firstRow(await run("No se pudo registrar la actividad", (supabaseClient) =>
      supabaseClient.rpc("touch_streak")));
    const streak = wholeNumber(row?.streak);
    if (streak === null) throw new Error("generic");
    return { streak };
  }

  async function fetchProfile() {
    const row = await run("No se pudo leer el perfil", (supabaseClient) =>
      supabaseClient.from("profiles")
        .select("display_name, xp, streak_current, last_active_date")
        .maybeSingle());
    if (!row) return null;
    return {
      displayName: typeof row.display_name === "string" ? row.display_name : "",
      xp: wholeNumber(row.xp) ?? 0,
      streak: wholeNumber(row.streak_current) ?? 0,
      lastActiveDate: typeof row.last_active_date === "string" ? row.last_active_date : null
    };
  }

  // Identificadores remotos de todas las lecciones completadas, leídos por páginas.
  async function fetchCompletedLessons() {
    const pageSize = 1000;
    const ids = [];
    for (let from = 0; from < 20000; from += pageSize) {
      const rows = await run("No se pudo leer el progreso", (supabaseClient) =>
        supabaseClient.from("learner_progress")
          .select("lesson_id")
          .not("completed_at", "is", null)
          .order("lesson_id")
          .range(from, from + pageSize - 1));
      const page = Array.isArray(rows) ? rows : [];
      page.forEach((row) => {
        if (typeof row?.lesson_id === "string") ids.push(row.lesson_id);
      });
      if (page.length < pageSize) break;
    }
    return ids;
  }

  async function updateProfile(displayName, tz) {
    if (displayName !== null && !isValidDisplayName(displayName)) throw new Error("invalid_name");
    await run("No se pudo guardar el perfil", (supabaseClient) =>
      supabaseClient.rpc("update_profile", { p_display_name: displayName, p_tz: tz || null }));
  }

  return {
    remoteLessonId, errorCode, userMessage, isValidEmail, isValidDisplayName, missingCompletions, deviceProgressAction, createSyncQueue,
    isEnabled, getUser, onAuthChange, signIn, signOut, completeLesson, touchStreak, fetchProfile,
    fetchCompletedLessons, updateProfile
  };
});
