"use client";

const AUTH_KEY = "portal_user";
const DEMO_EMAIL = "admin@company.com";
const DEMO_PASSWORD = "demo123";

export function getStoredUser(): { email: string; name: string } | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(AUTH_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as { email: string; name: string };
  } catch {
    return null;
  }
}

export function setStoredUser(email: string, name: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(AUTH_KEY, JSON.stringify({ email, name }));
}

export function clearStoredUser(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(AUTH_KEY);
}

export function login(email: string, password: string): boolean {
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    setStoredUser(email, "Portal Admin");
    return true;
  }
  return false;
}

export function isAuthenticated(): boolean {
  return getStoredUser() !== null;
}
