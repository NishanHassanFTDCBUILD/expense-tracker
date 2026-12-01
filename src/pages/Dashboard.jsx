import { Link } from "react-router-dom";
import { useExpenses } from "../hooks/useExpenses";
import SummaryCards from "../components/SummaryCards";
import CategoryBreakdown from "../components/CategoryBreakdown";
import TransactionItem from "../components/TransactionItem";

function Dashboard() {
  const { transactions } = useExpenses();
  const recent = transactions.slice(0, 5);

  return (
    <div>
      <SummaryCards />

      <section className="panel">
        <h2>Spending by category</h2>
        <CategoryBreakdown />
      </section>

      <section className="panel">
        <div className="panel-head">
          <h2>Recent transactions</h2>
          <Link to="/history">See all →</Link>
        </div>
        {recent.length === 0 ? (
          <p className="empty">
            Nothing yet. <Link to="/add">Add your first transaction</Link>
          </p>
        ) : (
          <ul className="tx-list">
            {recent.map((t) => (
              <TransactionItem key={t.id} transaction={t} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
