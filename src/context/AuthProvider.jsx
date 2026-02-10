import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { setTokens, clearTokens, getAccessToken } from "../utils/token";
import { getProfileApi } from "../api/auth";
import { toast } from "react-toastify";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(getAccessToken());
  const [profileLoading, setProfileLoading] = useState(!!token);
  const [user, setUser] = useState(null);

  const login = (data) => {
    // Handle both formats: {token: "..."} and {access: "...", refresh: "..."}
    const accessToken = data.token || data.access;
    const refresh = data.refresh;
    setTokens(accessToken, refresh);
    setToken(accessToken);
  };

  const logout = () => {
    clearTokens();
    setToken(null);
    setUser(null);
    toast.info("You have been logged out.");
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    if (!token) return;

    setProfileLoading(true);
    getProfileApi()
      .then((res) => setUser(res.data))
      .catch((err) => {
        console.error("Profile fetch error:", err);
        setUser(null);
      })
      .finally(() => setProfileLoading(false));
  }, [token]);

  const loading = !!token && profileLoading;

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        token,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
