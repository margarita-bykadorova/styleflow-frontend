import React from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { loginRequest, signupRequest, logoutRequest, refreshRequest, demoRequest } from "../api";

const AuthContext = React.createContext()
export { AuthContext }

export default function AuthContextProvider({ children }) {
  const refreshPromiseRef = React.useRef(null);
  const [token, setToken, removeToken] = useLocalStorage("token", "");
  const [demoFlag, setDemoFlag, removeDemoFlag] = useLocalStorage("isDemo", "");
  const tokenRef = React.useRef(token);
  const isLoggedIn = Boolean(token);
  const isDemo = demoFlag === "true";

  React.useEffect(() => {
    tokenRef.current = token;
  }, [token]);

  const saveDemoFlag = React.useCallback((data) => {
    data.isDemo ? setDemoFlag("true") : removeDemoFlag();
  }, [setDemoFlag, removeDemoFlag]);

  const login = React.useCallback(async (email, password) => {
    const result = await loginRequest(email, password)

    if (!result.error && result.data?.accessToken) {
      tokenRef.current = result.data.accessToken;
      setToken(result.data.accessToken);
      saveDemoFlag(result.data);
    }

    return result;
  }, [setToken, saveDemoFlag]);

  const signup = React.useCallback(async (email, password) => {
    const result = await signupRequest(email, password)

    if (!result.error && result.data?.accessToken) {
      tokenRef.current = result.data.accessToken;
      setToken(result.data.accessToken);
      saveDemoFlag(result.data);
    }

    return result;
  }, [setToken, saveDemoFlag]);

  const demoPromiseRef = React.useRef(null);

  const demoLogin = React.useCallback(async () => {
    // Hero and bottom CTA both have a demo button; share one request
    if (demoPromiseRef.current) return demoPromiseRef.current;

    demoPromiseRef.current = (async () => {
      const result = await demoRequest()

      if (!result.error && result.data?.accessToken) {
        tokenRef.current = result.data.accessToken;
        setToken(result.data.accessToken);
        saveDemoFlag(result.data);
      }

      return result;
    })().finally(() => {
      demoPromiseRef.current = null;
    });

    return demoPromiseRef.current;
  }, [setToken, saveDemoFlag]);

  const logout = React.useCallback(async () => {
    const result = await logoutRequest(tokenRef.current)

    if (!result.error) {
      tokenRef.current = "";
      removeToken();
      removeDemoFlag();
    }

    return result
  }, [removeToken, removeDemoFlag]);

  const refresh = React.useCallback(async () => {
    if (refreshPromiseRef.current) {
      return await refreshPromiseRef.current;
    }

    refreshPromiseRef.current = (async () => {
      const result = await refreshRequest();

      if (!result.error && result.data?.accessToken) {
        tokenRef.current = result.data.accessToken;
        setToken(result.data.accessToken);
        saveDemoFlag(result.data);
        return result.data.accessToken;
      }

      if (result.error?.status === 401) {
        tokenRef.current = "";
        removeToken();
        removeDemoFlag();
      }
      return null;
    })();

    try {
      return await refreshPromiseRef.current;
    } finally {
      refreshPromiseRef.current = null;
    }
  }, [setToken, removeToken, saveDemoFlag, removeDemoFlag]);

  const authRequest = React.useCallback(async (requestFn) => {
    const tokenAtStart = tokenRef.current;
    let result = await requestFn(tokenAtStart);

    if (result.error?.status === 401) {
      if (tokenRef.current && tokenRef.current !== tokenAtStart) {
        return requestFn(tokenRef.current);
      }

      const newToken = await refresh();

      if (!newToken) {
        return result;
      }

      return requestFn(tokenRef.current);
    }

    return result;
  }, [refresh]);

  return (
    <AuthContext.Provider
      value={{
        token,
        isLoggedIn,
        isDemo,
        login,
        signup,
        demoLogin,
        logout,
        authRequest
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
