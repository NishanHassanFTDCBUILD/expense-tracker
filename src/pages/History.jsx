/**
 * @fileoverview The History page: every transaction, with search and
 * filters, a net total, and a "Clear all" button.
 */

// useState remembers the search text and the chosen filters.
import {useState} from 'react';
// The shared transactions data.
import {useExpenses} from '../hooks/useExpenses';
// The category lists, to fill the category filter.
import {CATEGORIES} from '../context/ExpenseContext';
// One row per transaction.
import TransactionItem from '../components/TransactionItem';
// Helper that formats a number as money.
import {formatMoney} from '../utils/format';

/**
 * Every category from both lists, without duplicates. A Set keeps only
 * unique values ('Other' is in both lists), and [...set] turns it back
 * into an array.
 * @const {!Array<string>}
 */
const ALL_CATEGORIES = [
  ...new Set([...CATEGORIES.income, ...CATEGORIES.expense]),
];

/**
 * The History page.
 * @return {JSX.Element} The page.
 */
function History() {
  // The list, and the function that deletes everything.
  const {transactions, clearAll} = useExpenses();
  // The text typed in the search box.
  const [search, setSearch] = useState('');
  // The chosen type: 'all', 'income' or 'expense'.
  const [type, setType] = useState('all');
  // The chosen category, or 'all'.
  const [category, setCategory] = useState('all');

  // Keep only the transactions that pass ALL the filters.
  const filtered = transactions.filter((t) => {
    // Wrong type? Leave it out.
    if (type !== 'all' && t.type !== type) return false;
    // Wrong category? Leave it out.
    if (category !== 'all' && t.category !== category) return false;
    // Title does not contain the search text? Leave it out.
    // toLowerCase() on both makes the search ignore capital letters.
    if (!t.title.toLowerCase().includes(search.toLowerCase())) return false;
    // Passed every check: keep it.
    return true;
  });

  // The net total of what is shown: add income, subtract expenses.
  const filteredTotal = filtered.reduce(
    (sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount),
    0, // The starting value of "sum".
  );

  /** Asks the user to confirm, then deletes every transaction. */
  function handleClearAll() {
    // window.confirm shows an OK / Cancel box; true means OK was clicked.
    if (window.confirm('Delete ALL transactions? This cannot be undone.')) {
      clearAll();
    }
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>History</h2>
        {/* Show "Clear all" only when there is something to clear. */}
        {transactions.length > 0 && (
          <button className="danger-link" onClick={handleClearAll}>
            Clear all
          </button>
        )}
      </div>

      {/* The search box and the two filter drop-downs. */}
      <div className="filters">
        <input
          placeholder="Search by title…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {/* One option per category. */}
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Nothing matches? Show a message. Otherwise show the list. */}
      {filtered.length === 0 ? (
        <p className="empty">No transactions match.</p>
      ) : (
        // A fragment (<> </>) groups the list and the total.
        <>
          <ul className="tx-list">
            {/* "showDelete" alone means showDelete={true}. */}
            {filtered.map((t) => (
              <TransactionItem key={t.id} transaction={t} showDelete />
            ))}
          </ul>
          <p className="total">
            Showing {filtered.length} · Net:{' '}
            <strong>{formatMoney(filteredTotal)}</strong>
          </p>
        </>
      )}
    </section>
  );
}

// Let other files import this component.
export default History;
