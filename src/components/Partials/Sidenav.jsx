import { NavLink } from "react-router-dom";

const primary = [
  ["/trending", "ri-fire-fill", "Trending"],
  ["/popular", "ri-sparkling-2-fill", "Popular"],
  ["/movies", "ri-movie-2-fill", "Movies"],
  ["/tv", "ri-tv-2-fill", "TV Shows"],
  ["/people", "ri-team-fill", "People"],
];

const Sidenav = () => (
  <aside className="side-nav">
    <NavLink to="/" className="brand">
      <span className="brand-mark"><i className="ri-play-fill" /></span>
      <span>SCSDB</span>
    </NavLink>
    <p className="nav-label">Discover</p>
    <nav className="nav-links">
      {primary.map(([to, icon, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}>
          <i className={icon} /><span>{label}</span>
        </NavLink>
      ))}
    </nav>
    <div className="nav-info">
      <div className="nav-divider" />
      <p className="nav-label">SCSDB</p>
      <div className="nav-links">
        <NavLink to="/" className="nav-link"><i className="ri-home-5-fill" /><span>Home</span></NavLink>
      </div>
    </div>
  </aside>
);
export default Sidenav;
