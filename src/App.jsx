import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { ExpenseProvider } from "./context/ExpenseProvider";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import History from "./pages/History";

function NotFound() {
  return (
    <section className="panel">
      <h2>Page not found</h2>
      <Link to="/">Go to Dashboard</Link>
    </section>
  );
}

function App() {
  return (
    <ExpenseProvider>
      <BrowserRouter>
        <Navbar />
        <main className="container">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddTransaction />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </BrowserRouter>
    </ExpenseProvider>
  );
}

export default App;
