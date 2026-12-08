// Reglas de juego puras: sin DOM, sin red y sin almacenamiento.
(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Gamification = api;
})(typeof self !== "undefined" ? self : globalThis, function () {
  const XP_BASE = 10;
  const XP_PERFECT_BONUS = 5;
  const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

  function xpForLevel(level) {
    return 50 * (level - 1) ** 2;
  }

  function levelFromXp(xp) {
    return Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1;
  }

  function levelProgress(xp) {
    const level = levelFromXp(xp);
    const current = xp - xpForLevel(level);
    const needed = xpForLevel(level + 1) - xpForLevel(level);
    return { level, current, needed, percent: Math.round((current / needed) * 100) };
  }

  function lessonXp({ firstTime, mistakes }) {
    if (!firstTime) return 0;
    return XP_BASE + (mistakes > 0 ? 0 : XP_PERFECT_BONUS);
  }

  function localDateKey(date) {
    const pad = (value) => String(value).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  // Días de calendario entre dos claves YYYY-MM-DD, sin depender de la zona horaria.
  function daysBetween(from, to) {
    const toUtc = (key) => {
      const [year, month, day] = key.split("-").map(Number);
      return Date.UTC(year, month - 1, day);
    };
    return Math.round((toUtc(to) - toUtc(from)) / 86400000);
  }

  function nextStreak({ streak, lastActiveDate }, today) {
    if (!lastActiveDate) return 1;
    const gap = daysBetween(lastActiveDate, today);
    if (gap <= 0) return Math.max(streak, 1);
    return gap === 1 ? streak + 1 : 1;
  }

  function displayStreak({ streak, lastActiveDate }, today) {
    if (!lastActiveDate) return 0;
    return daysBetween(lastActiveDate, today) > 1 ? 0 : streak;
  }

  function isUnlocked(index, completedIndexes) {
    const furthest = completedIndexes.length ? Math.max(...completedIndexes) : -1;
    return index <= furthest + 1;
  }

  function emptyState() {
    return { xp: 0, streak: 0, lastActiveDate: null, pending: [], syncedUserId: null, pendingTouch: false, syncedTz: null };
  }

  function wholeNumber(value) {
    return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : null;
  }

  function sanitizeState(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return emptyState();
    const xp = wholeNumber(raw.xp);
    const streak = wholeNumber(raw.streak);
    const hasDate = typeof raw.lastActiveDate === "string" && DATE_PATTERN.test(raw.lastActiveDate);
    if (xp === null || streak === null) return emptyState();
    const seen = new Set();
    const pending = (Array.isArray(raw.pending) ? raw.pending : []).filter((item) => {
      if (!item || typeof item.id !== "string" || !item.id || seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    }).map((item) => ({ id: item.id, mistakes: wholeNumber(item.mistakes) ?? 0 }));
    return {
      xp,
      streak: hasDate ? streak : 0,
      lastActiveDate: hasDate ? raw.lastActiveDate : null,
      pending,
      syncedUserId: typeof raw.syncedUserId === "string" ? raw.syncedUserId : null,
      pendingTouch: raw.pendingTouch === true,
      syncedTz: typeof raw.syncedTz === "string" ? raw.syncedTz : null
    };
  }

  function applyActivity(state, today) {
    // Un día de adelanto es un cambio de zona horaria y se respeta; más que eso es un reloj mal puesto.
    const isOneDayAhead = Boolean(state.lastActiveDate) && daysBetween(today, state.lastActiveDate) === 1;
    const lastActiveDate = isOneDayAhead ? state.lastActiveDate : today;
    return { ...state, pending: [...state.pending], streak: nextStreak(state, today), lastActiveDate };
  }

  function applyCompletion(state, { firstTime, mistakes, today }) {
    const xpGained = lessonXp({ firstTime, mistakes });
    const next = applyActivity(state, today);
    next.xp = state.xp + xpGained;
    return { state: next, xpGained };
  }

  return {
    xpForLevel, levelFromXp, levelProgress, lessonXp, localDateKey, nextStreak, displayStreak,
    isUnlocked, sanitizeState, applyActivity, applyCompletion
  };
});
