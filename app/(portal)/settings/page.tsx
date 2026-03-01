"use client";

import { useState, useEffect } from "react";
import { getStoredUser } from "@/lib/auth";

export default function SettingsPage() {
  const [user, setUser] = useState<{ email: string; name: string } | null>(null);
  const [name, setName] = useState("");
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMessage, setPasswordMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    const u = getStoredUser();
    setUser(u || null);
    if (u) setName(u.name);
  }, []);

  function handleProfileSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    // In a real app, call API to update profile; for demo we only have localStorage
    const updated = { ...user, name };
    localStorage.setItem("portal_user", JSON.stringify(updated));
    setUser(updated);
  }

  function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordMessage(null);
    if (newPassword !== confirmPassword) {
      setPasswordMessage({ type: "error", text: "New passwords do not match." });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMessage({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }
    // Demo: accept any current password and "update"
    setPasswordMessage({ type: "success", text: "Password updated successfully." });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setShowChangePassword(false);
  }

  if (!user) return null;

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold text-white">Settings</h1>

      <div className="space-y-8">
        <section className="card max-w-xl">
          <h2 className="mb-4 text-lg font-medium text-white">Profile</h2>
          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div>
              <label className="label">Login email address</label>
              <input
                type="email"
                value={user.email}
                readOnly
                className="input cursor-not-allowed bg-portal-bg/50 text-slate-400"
              />
              <p className="mt-1 text-xs text-slate-500">
                Email cannot be changed here. Contact your administrator.
              </p>
            </div>
            <div>
              <label htmlFor="name" className="label">
                Display name
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input"
                placeholder="Your name"
              />
            </div>
            <button type="submit" className="btn-primary">
              Save profile
            </button>
          </form>
        </section>

        <section className="card max-w-xl">
          <h2 className="mb-4 text-lg font-medium text-white">Security</h2>
          {!showChangePassword ? (
            <button
              type="button"
              onClick={() => setShowChangePassword(true)}
              className="btn-secondary"
            >
              Change password
            </button>
          ) : (
            <form onSubmit={handleChangePassword} className="space-y-4">
              <div>
                <label htmlFor="current" className="label">
                  Current password
                </label>
                <input
                  id="current"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div>
                <label htmlFor="new" className="label">
                  New password
                </label>
                <input
                  id="new"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                />
              </div>
              <div>
                <label htmlFor="confirm" className="label">
                  Confirm new password
                </label>
                <input
                  id="confirm"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="input"
                  placeholder="••••••••"
                  required
                />
              </div>
              {passwordMessage && (
                <p
                  className={
                    passwordMessage.type === "success"
                      ? "text-sm text-green-400"
                      : "text-sm text-red-400"
                  }
                >
                  {passwordMessage.text}
                </p>
              )}
              <div className="flex gap-3">
                <button type="submit" className="btn-primary">
                  Update password
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowChangePassword(false);
                    setPasswordMessage(null);
                  }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
