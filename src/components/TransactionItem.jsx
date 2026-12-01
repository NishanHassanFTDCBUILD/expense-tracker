import { useExpenses } from "../hooks/useExpenses";
import { formatMoney, formatDate } from "../utils/format";

function TransactionItem({ transaction, showDelete = false }) {
  const { deleteTransaction } = useExpenses();
  const isIncome = transaction.type === "income";

  return (
    <li className="tx">
      <div className="tx-info">
        <strong>{transaction.title}</strong>
        <span>
          {transaction.category} · {formatDate(transaction.date)}
        </span>
      </div>
      <span className={isIncome ? "amount plus" : "amount minus"}>
        {isIncome ? "+" : "−"}
        {formatMoney(transaction.amount)}
      </span>
      {showDelete && (
        <button
          className="delete"
          onClick={() => deleteTransaction(transaction.id)}
          aria-label="Delete transaction"
        >
          ✕
        </button>
      )}
    </li>
  );
}

export default TransactionItem;
