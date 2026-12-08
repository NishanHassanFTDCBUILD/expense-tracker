/**
 * @fileoverview One row in a list of transactions.
 */

// The shared transactions data (we need the delete function).
import {useExpenses} from '../hooks/useExpenses';
// Helpers that format money and dates.
import {formatMoney, formatDate} from '../utils/format';

/**
 * Shows a transaction's title, category, date and amount, and an
 * optional delete button.
 * @param {Object} props The values the parent passes in.
 * @param {!Object} props.transaction The transaction to show.
 * @param {boolean=} props.showDelete Show the ✕ button? false if left out.
 * @return {JSX.Element} The list item.
 */
function TransactionItem({transaction, showDelete = false}) {
  // Get the function that deletes a transaction.
  const {deleteTransaction} = useExpenses();
  // true for money coming in, false for money going out.
  const isIncome = transaction.type === 'income';

  return (
    <li className="tx">
      {/* Left side: title, and below it category and date. */}
      <div className="tx-info">
        <strong>{transaction.title}</strong>
        <span>
          {transaction.category} · {formatDate(transaction.date)}
        </span>
      </div>
      {/* Green "+" for income, red "−" for expenses. */}
      <span className={isIncome ? 'amount plus' : 'amount minus'}>
        {isIncome ? '+' : '−'}
        {formatMoney(transaction.amount)}
      </span>
      {/* The delete button appears only when showDelete is true. */}
      {showDelete && (
        <button
          className="delete"
          onClick={() => deleteTransaction(transaction.id)}
          // A label for screen readers, since "✕" alone is unclear.
          aria-label="Delete transaction"
        >
          ✕
        </button>
      )}
    </li>
  );
}

// Let other files import this component.
export default TransactionItem;
