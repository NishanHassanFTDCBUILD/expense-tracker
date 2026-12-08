/**
 * @fileoverview Three cards at the top of the Dashboard: balance, total
 * income and total expenses.
 */

// The shared transactions data.
import {useExpenses} from '../hooks/useExpenses';
// Helper that formats a number as money.
import {formatMoney} from '../utils/format';

/**
 * Shows the balance, income and expense totals.
 * @return {JSX.Element} The three cards.
 */
function SummaryCards() {
  // Take the three totals out of the shared data.
  const {balance, income, expense} = useExpenses();

  return (
    <div className="cards">
      {/* Two class names: "card" (shared style) and "balance" (color). */}
      <div className="card balance">
        <span>Balance</span>
        <strong>{formatMoney(balance)}</strong>
      </div>
      <div className="card income">
        <span>Income</span>
        <strong>{formatMoney(income)}</strong>
      </div>
      <div className="card expense">
        <span>Expenses</span>
        <strong>{formatMoney(expense)}</strong>
      </div>
    </div>
  );
}

// Let other files import this component.
export default SummaryCards;
