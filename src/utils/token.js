import Cookies from "js-cookie";

const ACCESS = "access_token";
const REFRESH = "refresh_token";

export const setTokens = (access, refresh = null) => {
  Cookies.set(ACCESS, access);
  if (refresh) {
    Cookies.set(REFRESH, refresh);
  }
};

export const getAccessToken = () => Cookies.get(ACCESS);

export const getRefreshToken = () => Cookies.get(REFRESH);

export const clearTokens = () => {
  Cookies.remove(ACCESS);
  Cookies.remove(REFRESH);
};
