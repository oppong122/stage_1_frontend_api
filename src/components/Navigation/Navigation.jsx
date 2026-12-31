import { NavLink } from "react-router-dom";

function Navigation() {
  return (
    <nav className="nav">
      <NavLink to="/" className="nav_link">
        Home
      </NavLink>
    </nav>
  );
}

export default Navigation;
