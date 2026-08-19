// import { createContext, useCallback, useContext, useEffect, useState } from "react";
// import type { ReactNode } from "react";
// import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from "@/types";
// import { api, ApiRequestError, tokenStore } from "@/lib/api";

// interface AuthContextValue {
//   user: AuthUser | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   login: (payload: LoginPayload) => Promise<AuthUser>;
//   register: (payload: RegisterPayload) => Promise<{ user: AuthUser; requiresActivation: boolean }>;
//   logout: () => Promise<void>;
//   logoutAllDevices: () => Promise<void>;
//   refreshUser: () => Promise<void>;
//   setUser: (user: AuthUser | null) => void;
// }

// const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<AuthUser | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   const refreshUser = useCallback(async () => {
//     if (!tokenStore.getAccessToken()) {
//       setUser(null);
//       return;
//     }
//     try {
//       const data = await api.get<{ user: AuthUser }>("/auth/me");
//       setUser(data.user);
//     } catch (err) {
//       if (err instanceof ApiRequestError && (err.status === 401 || err.status === 403)) {
//         tokenStore.clear();
//         setUser(null);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     (async () => {
//       setIsLoading(true);
//       await refreshUser();
//       setIsLoading(false);
//     })();
//   }, [refreshUser]);

//   const login = useCallback(async (payload: LoginPayload) => {
//     const data = await api.post<AuthResponse>("/auth/login", payload, { auth: false });
//     tokenStore.setTokens(data.accessToken, data.refreshToken, payload.rememberMe);
//     setUser(data.user);
//     return data.user;
//   }, []);

//   const register = useCallback(async (payload: RegisterPayload) => {
//     const data = await api.post<{ user: AuthUser; requiresActivation: boolean }>("/auth/register", payload, {
//       auth: false,
//     });
//     return data;
//   }, []);

//   const logout = useCallback(async () => {
//     try {
//       await api.post("/auth/logout", { refreshToken: tokenStore.getRefreshToken() });
//     } catch {
//       // best-effort — clear local session regardless of server response
//     }
//     tokenStore.clear();
//     setUser(null);
//   }, []);

//   const logoutAllDevices = useCallback(async () => {
//     try {
//       await api.post("/auth/logout-all");
//     } catch {
//       // best-effort
//     }
//     tokenStore.clear();
//     setUser(null);
//   }, []);

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         isAuthenticated: !!user,
//         isLoading,
//         login,
//         register,
//         logout,
//         logoutAllDevices,
//         refreshUser,
//         setUser,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
//   return ctx;
// }

import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { AuthUser, LoginPayload, RegisterPayload } from "@/types";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  register: (
    payload: RegisterPayload,
  ) => Promise<{ user: AuthUser; requiresActivation: boolean }>;
  logout: () => Promise<void>;
  logoutAllDevices: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const fakeUser: AuthUser = {
    id: 1,
    firstName: "Demo",
    lastName: "User",
    email: "demo@test.com",
  } as AuthUser;

  const [user, setUser] = useState<AuthUser | null>(fakeUser);

  const login = async (_payload: LoginPayload) => {
    setUser(fakeUser);
    return fakeUser;
  };

  const register = async (_payload: RegisterPayload) => {
    setUser(fakeUser);
    return {
      user: fakeUser,
      requiresActivation: false,
    };
  };

  const logout = async () => {
    setUser(null);
  };

  const logoutAllDevices = async () => {
    setUser(null);
  };

  const refreshUser = async () => {
    setUser(fakeUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: true,
        isLoading: false,
        login,
        register,
        logout,
        logoutAllDevices,
        refreshUser,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
