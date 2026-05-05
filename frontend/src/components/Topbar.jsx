import React from "react";
import { LogOut } from "lucide-react";

function Topbar({ auth, selectedProject, onLogout }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Workspace</p>
        <h1>{selectedProject?.title || "Create your first project"}</h1>
      </div>
      <div className="account">
        <span>{auth.name}</span>
        <button className="icon-button" title="Logout" onClick={onLogout}><LogOut size={18} /></button>
      </div>
    </header>
  );
}

export default Topbar;
