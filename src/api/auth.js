import { api } from "./axios";

export const loginApi = (data) => api.post("auth/", data);

export const registerApi = (data) => api.post("register/", data);

export const getProfileApi = () => api.get("current_user/");
