"use client";
import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import * as authService from "../lib/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // undefined = still checking the session, null = signed out, object = signed in
  const [user, setUser] = useState(undefined);

  const refresh = useCallback(async () => {
    const result = await authService.getSession();
    setUser(result.ok ? result.data?.user ?? null : null);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Returns whether it worked, so a caller (the /signout screen) can tell
  // the pilot it may have failed rather than assuming they're signed out.
  const signOut = useCallback(async () => {
    const result = await authService.signout();
    if (result.ok) setUser(null);
    return result.ok;
  }, []);

  const value = { user, loading: user === undefined, refresh, setUser, signOut };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside an AuthProvider");
  return ctx;
}
