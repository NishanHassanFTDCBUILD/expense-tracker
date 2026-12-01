import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="brand">💰 Expense Tracker</div>
      <div className="links">
        <NavLink to="/" end>
          Dashboard
        </NavLink>
        <NavLink to="/add">Add</NavLink>
        <NavLink to="/history">History</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
