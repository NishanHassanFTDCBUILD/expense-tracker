/**
 * @fileoverview The main Expense Tracker component. It sets up the shared
 * data (context), the page routes (URLs), and the navigation bar.
 */

// React Router tools for having several "pages" in one app:
// BrowserRouter watches the URL, Routes/Route pick the page for a URL,
// and Link is a clickable link that changes page without reloading.
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
// Gives every component access to the list of transactions.
import {ExpenseProvider} from './context/ExpenseProvider';
// The top navigation bar.
import Navbar from './components/Navbar';
// The three pages of the app.
import Dashboard from './pages/Dashboard';
import AddTransaction from './pages/AddTransaction';
import History from './pages/History';

/**
 * The page shown when the URL does not match any page (a "404" page).
 * @return {JSX.Element} A message and a link back home.
 */
function NotFound() {
  return (
    <section className="panel">
      <h2>Page not found</h2>
      {/* "to" is the address to go to; "/" is the home page. */}
      <Link to="/">Go to Dashboard</Link>
    </section>
  );
}

/**
 * The whole app: data provider, router, navbar and the current page.
 * @return {JSX.Element} The app to show on screen.
 */
function App() {
  return (
    // Everything inside ExpenseProvider can use the useExpenses() hook.
    <ExpenseProvider>
      {/* Everything inside BrowserRouter can use links and routes. */}
      <BrowserRouter>
        {/* The navbar is outside <Routes>, so it shows on every page. */}
        <Navbar />
        <main className="container">
          {/* <Routes> shows only the FIRST <Route> matching the URL. */}
          <Routes>
            {/* "/" (home) shows the Dashboard. */}
            <Route path="/" element={<Dashboard />} />
             {/* "/add" shows the form for a new transaction. */}
            <Route path="/add" element={<AddTransaction />} />
            {/* "/history" shows every transaction. */}
            <Route path="/history" element={<History />} />
            {/* "*" matches any other URL: show the "not found" page. */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ExpenseProvider>
  );
}

// Let other files (main.jsx) import this component.
export default App;
