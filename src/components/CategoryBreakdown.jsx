import { useExpenses } from "../hooks/useExpenses";
import { formatMoney } from "../utils/format";

function CategoryBreakdown() {
  const { transactions, expense } = useExpenses();

  // Add up spending per category: { Food: 300, Bills: 1200, ... }
  const totals = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      totals[t.category] = (totals[t.category] || 0) + t.amount;
    });

  const rows = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  if (rows.length === 0) {
    return <p className="empty">No expenses yet.</p>;
  }

  return (
    <div className="breakdown">
      {rows.map(([category, amount]) => {
        const percent = Math.round((amount / expense) * 100);
        return (
          <div className="bar-row" key={category}>
            <div className="bar-label">
              <span>{category}</span>
              <span>
                {formatMoney(amount)} · {percent}%
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${percent}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CategoryBreakdown;
