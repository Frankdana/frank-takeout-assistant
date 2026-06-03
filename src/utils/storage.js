const read = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const storage = {
  getFavorites: () => read('frank:favorites', []),
  setFavorites: (items) => write('frank:favorites', items),
  getBlacklist: () => read('frank:blacklist', []),
  setBlacklist: (items) => write('frank:blacklist', items),
  getHistory: () => read('frank:history', []),
  setHistory: (items) => write('frank:history', items.slice(0, 80)),
  getTheme: () => read('frank:theme', 'dark'),
  setTheme: (theme) => write('frank:theme', theme),
};
