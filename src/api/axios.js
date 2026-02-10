import axios from "axios";
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from "../utils/token";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

// Attach access token
api.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }

  return config;
});

// Refresh logic
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      try {
        const refresh = getRefreshToken();

        const { data } = await axios.post(
          "https://mock.arianalabs.io/auth/refresh/",
          { refresh },
        );

        setTokens(data.access, data.refresh);

        original.headers.Authorization = `Bearer ${data.access}`;

        return api(original);
      } catch (err) {
        clearTokens();
        console.log("err", err);
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);
