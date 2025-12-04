export const lsGet = (key, fallback = null) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export const lsSet = (key, val) =>
  localStorage.setItem(key, JSON.stringify(val));
export const lsRemove = (key) => localStorage.removeItem(key);
