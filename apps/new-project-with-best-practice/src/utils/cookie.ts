import Cookies from 'js-cookie';

type CookieAttributes = Parameters<typeof Cookies.set>[2];

export const getCookie = (key: string) => {
  return Cookies.get(key) || '';
};

export const setCookie = (key: string, value: string, options: CookieAttributes = {}) => {
  Cookies.set(key, value, options);
};
