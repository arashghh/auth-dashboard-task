import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

import { setTokens, clearTokens, getAccessToken } from "../utils/token";

import { getProfileApi } from "../api/auth";
import { toast } from "react-toastify";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(getAccessToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!token);

  // Login
  const login = (data) => {
    const accessToken = data.token || data.access;
    const refresh = data.refresh;

    setTokens(accessToken, refresh);
    setToken(accessToken);
  };

  // Logout
  const logout = () => {
    clearTokens();
    setToken(null);
    setUser(null);

    toast.info("You have been logged out.");

    navigate("/login", { replace: true });
  };

  // Bootstrap Profile
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);

    getProfileApi()
      .then((res) => setUser(res.data))
      .catch(() => {
        clearTokens();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
