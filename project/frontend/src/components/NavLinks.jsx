import { NavLink } from "react-router";

const NavLinks = () => {
  return (
    <div className="nav-links">
      <NavLink className="nav-link" to="/">
        History
      </NavLink>
      <NavLink className="nav-link" to="/create">
        Start workout
      </NavLink>
      <NavLink className="nav-link" to="/exercises">
        Exercises
      </NavLink>
    </div>
  );
};

export default NavLinks;
