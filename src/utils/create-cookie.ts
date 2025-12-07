export const createCookie = (name: string, value: string, days = 7) => {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  return `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
};
