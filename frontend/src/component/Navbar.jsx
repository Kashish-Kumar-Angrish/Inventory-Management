import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Icon from "./Icon";

const navigation = [
  { label: "Overview", to: "/", icon: "grid" },
  { label: "Products", to: "/products", icon: "box" },
  { label: "Orders", to: "/orders", icon: "cart", badge: "3" },
  { label: "Reports", to: "/reports", icon: "chart" },
];

function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "U";
}

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  function submitSearch(event) {
    event.preventDefault();
    navigate(`/products${search.trim() ? `?search=${encodeURIComponent(search.trim())}` : ""}`);
    setMenuOpen(false);
  }

  function logOut() {
    setProfileOpen(false);
    onLogout();
  }

  return (
    <>
      {menuOpen && <button className="mobile-backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <NavLink className="brand sidebar-brand" to="/" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark"><Icon name="box" size={21} /></span>
          <span>stockroom<span className="brand-period">.</span></span>
        </NavLink>

        <div className="workspace-switcher">
          <span className="workspace-avatar">S</span>
          <span className="workspace-copy"><strong>Studio & Co.</strong><small>Free workspace</small></span>
          <Icon name="chevronDown" size={16} className="workspace-chevron" />
        </div>

        <div className="nav-section-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item ${isActive ? "nav-item-active" : ""}`}>
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon"><Icon name="sparkles" size={17} /></span>
            <strong>Need a hand?</strong>
            <p>Our help center is full of quick answers.</p>
            <button type="button" onClick={() => window.open("mailto:support@stockroom.example", "_blank")}>Visit help center <Icon name="arrowRight" size={14} /></button>
          </div>
          <NavLink to="/settings" onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-item settings-link ${isActive ? "nav-item-active" : ""}`}>
            <Icon name="settings" size={19} /><span>Settings</span>
          </NavLink>
        </div>

        <div className="sidebar-user">
          <span className="user-avatar">{initials(user.name)}</span>
          <span className="user-copy"><strong>{user.name}</strong><small>{user.email}</small></span>
          <button type="button" className="icon-button user-menu-trigger" aria-label="Sign out" onClick={logOut}><Icon name="logout" size={18} /></button>
        </div>
      </aside>

      <header className="topbar">
        <button type="button" className="icon-button mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Icon name="menu" /></button>
        <form className="global-search" onSubmit={submitSearch}>
          <Icon name="search" size={18} />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search anything..." aria-label="Search products" />
          <kbd>⌘ K</kbd>
        </form>
        <div className="topbar-actions">
          <button type="button" className={`icon-button notification-button ${notificationsOpen ? "is-selected" : ""}`} aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => { setNotificationsOpen((open) => !open); setProfileOpen(false); }}>
            <Icon name="bell" size={19} /><span className="notification-dot" />
          </button>
          <span className="topbar-divider" />
          <button type="button" className="topbar-profile" onClick={() => { setProfileOpen((open) => !open); setNotificationsOpen(false); }} aria-expanded={profileOpen}>
            <span className="user-avatar user-avatar-small">{initials(user.name)}</span>
            <span className="topbar-profile-name">{user.name}</span>
            <Icon name="chevronDown" size={15} />
          </button>
        </div>
        {notificationsOpen && (
          <div className="topbar-popover notification-popover">
            <div className="popover-heading"><strong>Notifications</strong><span>2 new</span></div>
            <div className="notification-entry"><span className="notification-entry-icon low-stock-icon"><Icon name="alert" size={16} /></span><span><strong>Low stock alert</strong><small>Organic Matcha Powder is running low.</small><time>12 min ago</time></span></div>
            <div className="notification-entry"><span className="notification-entry-icon order-icon"><Icon name="cart" size={16} /></span><span><strong>New order received</strong><small>Order #ORD-2048 is ready to review.</small><time>1 hour ago</time></span></div>
          </div>
        )}
        {profileOpen && (
          <div className="topbar-popover profile-popover">
            <div className="profile-popover-user"><span className="user-avatar">{initials(user.name)}</span><span><strong>{user.name}</strong><small>{user.email}</small></span></div>
            <NavLink to="/settings" onClick={() => setProfileOpen(false)}><Icon name="settings" size={17} /> Account settings</NavLink>
            <button type="button" onClick={logOut}><Icon name="logout" size={17} /> Sign out</button>
          </div>
        )}
      </header>
    </>
  );
}

export default Navbar;
