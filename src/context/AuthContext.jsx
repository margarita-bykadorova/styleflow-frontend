import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { loginRequest, signupRequest, logoutRequest, refreshRequest } from "../api";

const AuthContext = React.createContext()
export { AuthContext }

export default function AuthContextProvider({ children }) {
  const refreshPromiseRef = React.useRef(null);
  const [token, setToken, removeToken] = useLocalStorage("token", "");
  const isLoggedIn = Boolean(token);

  async function login(email, password) {
    const result = await loginRequest(email, password)

    if (!result.error && result.data?.accessToken) {
      setToken(result.data.accessToken);
    }

    return result;
  }

  async function signup(email, password) {
    const result = await signupRequest(email, password)

    if (!result.error && result.data?.accessToken) {
      setToken(result.data.accessToken);
    }

    return result;
  }

  async function logout() {
    const result = await logoutRequest()

    if (!result.error) {
      removeToken()
    }

    return result
  }

  async function refresh() {
    if (refreshPromiseRef.current) {
      return refreshPromiseRef.current;
    }

    refreshPromiseRef.current = (async () => {
      const result = await refreshRequest();

      if (!result.error && result.data?.accessToken) {
        setToken(result.data.accessToken);
        return result.data.accessToken;
      }

      removeToken();
      return null;
    })();

    try {
      return refreshPromiseRef.current;
    } finally {
      refreshPromiseRef.current = null;
    }
  }

  async function authRequest(requestFn) {
    let result = await requestFn(token);

    if (result.error?.status === 401) {
      const newToken = await refresh();

      if (!newToken) {
        return result;
      }

      result = await requestFn(newToken);
    }

    return result;
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        isLoggedIn,
        login,
        signup,
        logout,
        authRequest
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
