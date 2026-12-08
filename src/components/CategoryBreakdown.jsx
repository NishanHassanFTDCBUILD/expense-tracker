/**
 * @fileoverview A bar chart that shows how much was spent per category.
 */

// The shared transactions data.
import {useExpenses} from '../hooks/useExpenses';
// Helper that formats a number as money.
import {formatMoney} from '../utils/format';

/**
 * Shows one bar per expense category, biggest spending first.
 * @return {JSX.Element} The bars, or a message if there are no expenses.
 */
function CategoryBreakdown() {
  // Take only the two values we need from the shared data.
  const {transactions, expense} = useExpenses();

  // Add up spending per category, e.g. {Food: 300, Bills: 1200}.
  const totals = {};
  transactions
    // Keep only expenses (not income).
    .filter((t) => t.type === 'expense')
    // For each expense, add its amount to its category's total.
    // "|| 0" starts a category at 0 the first time we see it.
    .forEach((t) => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });

  // Object.entries turns {Food: 300} into [['Food', 300]].
  // sort() puts the biggest amount ([1] = the number) first.
  const rows = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  // No expenses yet? Show a message instead of an empty chart.
  if (rows.length === 0) {
    return <p className="empty">No expenses yet.</p>;
  }

  return (
    <div className="breakdown">
      {/* [category, amount] takes the two parts out of each row. */}
      {rows.map(([category, amount]) => {
        // This category's share of all spending, as a whole number (%).
        // Guard against dividing by zero (bad or zero-amount stored data).
        const percent = expense > 0 ? Math.round((amount / expense) * 100) : 0;
        return (
          <div className="bar-row" key={category}>
            {/* The text above the bar: name on the left, amount right. */}
            <div className="bar-label">
              <span>{category}</span>
              <span>
                {formatMoney(amount)} · {percent}%
              </span>
            </div>
            {/* The grey track, with a colored fill as wide as percent. */}
            <div className="bar-track">
              {/* In JSX, "style" takes an object: {{width: '40%'}}. */}
              <div className="bar-fill" style={{width: `${percent}%`}} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Let other files import this component.
export default CategoryBreakdown;
