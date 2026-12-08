/**
 * @fileoverview The navigation bar at the top of every page.
 */

// NavLink is a Link that knows when its page is the open one, and then
// adds the "active" CSS class to itself (so we can highlight it).
import {NavLink} from 'react-router-dom';

/**
 * Shows the app name and links to each page.
 * @return {JSX.Element} The navigation bar.
 */
function Navbar() {
  return (
    // <nav> tells browsers and screen readers "this is navigation".
    <nav className="navbar">
      <div className="brand">💰 Expense Tracker</div>
      <div className="links">
        {/* "end" makes "/" active only on the home page itself, not on
            every page (all URLs start with "/"). */}
        <NavLink to="/" end>
          Dashboard
        </NavLink>
        <NavLink to="/add">Add</NavLink>
        <NavLink to="/history">History</NavLink>
      </div>
    </nav>
  );
}

// Let other files import this component.
export default Navbar;
