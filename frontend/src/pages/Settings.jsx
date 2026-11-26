import { useState } from "react";
import Icon from "../component/Icon";

function Settings({ user, onLogout }) {
  const [saved, setSaved] = useState(false);
  const name = user.name || "Stockroom user";
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <div className="page-wrap">
      <div className="welcome-row">
        <div><div className="page-kicker"><span className="kicker-line" /> MAKE IT YOURS</div><h1>Settings<span className="heading-period">.</span></h1><p className="page-subtitle">Your workspace, set up just the way you like it.</p></div>
      </div>
      <section className="settings-layout">
        <aside className="settings-menu"><span className="settings-menu-label">PREFERENCES</span><button type="button" className="settings-menu-item settings-menu-active"><Icon name="settings" size={18} /> Profile</button><button type="button" className="settings-menu-item" onClick={() => setSaved(false)}><Icon name="bell" size={18} /> Notifications</button><button type="button" className="settings-menu-item" onClick={() => setSaved(false)}><Icon name="box" size={18} /> Workspace</button></aside>
        <div className="settings-content">
          <section className="panel settings-panel">
            <div className="settings-panel-heading"><h2>Personal profile</h2><p>Update your personal details and how you appear to your team.</p></div>
            <div className="profile-edit"><span className="user-avatar profile-large">{initials}</span><span><strong>{name}</strong><small>Profile photo</small></span><button type="button" className="button button-secondary button-small" disabled>Change photo</button></div>
            <div className="settings-fields"><label className="field-label">Full name<input value={user.name || ""} readOnly /></label><label className="field-label">Email address<input value={user.email || ""} readOnly /></label><div className="field-hint">Profile details are managed by your account. Contact your workspace admin to make changes.</div></div>
          </section>
          <section className="panel settings-panel session-panel">
            <div className="settings-panel-heading"><h2>Session</h2><p>Sign out of this account on this device.</p></div>
            <div className="session-row"><span><strong>Current session</strong><small>You&apos;re signed in as {user.email}</small></span><button type="button" className="button button-danger" onClick={onLogout}><Icon name="logout" size={16} /> Sign out</button></div>
          </section>
          {saved && <div className="settings-success" role="status"><Icon name="check" size={17} /> Your preferences have been saved.</div>}
        </div>
      </section>
      <footer className="page-footer"><span>© 2025 Stockroom, Inc.</span><span>Made for people who make things happen.</span></footer>
    </div>
  );
}

export default Settings;
