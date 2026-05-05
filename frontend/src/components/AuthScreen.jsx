import React from "react";
import { FolderKanban } from "lucide-react";

function AuthScreen({
  authMode,
  authForm,
  loading,
  message,
  onAuthModeChange,
  onAuthFormChange,
  onSubmit
}) {
  return (
    <main className="auth-shell">
      <section className="auth-panel">
        <div>
          <span className="mark"><FolderKanban size={20} /> TeamTaskManager</span>
          <h1>Run team projects without losing the thread.</h1>
        </div>

        <form className="auth-form" onSubmit={onSubmit}>
          <div className="switcher">
            <button type="button" className={authMode === "login" ? "active" : ""} onClick={() => onAuthModeChange("login")}>Login</button>
            <button type="button" className={authMode === "signup" ? "active" : ""} onClick={() => onAuthModeChange("signup")}>Signup</button>
          </div>

          {authMode === "signup" && (
            <label>
              Name
              <input value={authForm.name} onChange={event => onAuthFormChange({ ...authForm, name: event.target.value })} />
            </label>
          )}

          <label>
            Email
            <input type="email" value={authForm.email} onChange={event => onAuthFormChange({ ...authForm, email: event.target.value })} />
          </label>

          <label>
            Password
            <input type="password" value={authForm.password} onChange={event => onAuthFormChange({ ...authForm, password: event.target.value })} />
          </label>

          <button className="primary" disabled={loading}>{authMode === "login" ? "Login" : "Create account"}</button>
          {message && <p className="toast inline">{message}</p>}
        </form>
      </section>
    </main>
  );
}

export default AuthScreen;
