/**
 * @fileoverview The home page: totals, spending by category, and the
 * five newest transactions.
 */

// Link changes page without reloading the browser.
import {Link} from 'react-router-dom';
// The shared transactions data.
import {useExpenses} from '../hooks/useExpenses';
// The pieces this page is built from.
import SummaryCards from '../components/SummaryCards';
import CategoryBreakdown from '../components/CategoryBreakdown';
import TransactionItem from '../components/TransactionItem';

/**
 * The Dashboard page.
 * @return {JSX.Element} The page.
 */
function Dashboard() {
  // The full list of transactions (newest first).
  const {transactions} = useExpenses();
  // slice(0, 5) takes the first 5 items: the 5 newest ones.
  const recent = transactions.slice(0, 5);

  return (
    <div>
      {/* Balance, income and expense cards. */}
      <SummaryCards />

      <section className="panel">
        <h2>Spending by category</h2>
        <CategoryBreakdown />
      </section>

      <section className="panel">
        {/* Heading on the left, "See all" link on the right. */}
        <div className="panel-head">
          <h2>Recent transactions</h2>
          <Link to="/history">See all →</Link>
        </div>
        {/* No transactions? Show a message. Otherwise show the list. */}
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

// Let other files import this component.
export default Dashboard;
