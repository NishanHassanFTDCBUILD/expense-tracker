import { useExpenses } from "../hooks/useExpenses";
import { formatMoney } from "../utils/format";

function SummaryCards() {
  const { balance, income, expense } = useExpenses();

  return (
    <div className="cards">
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

export default SummaryCards;
