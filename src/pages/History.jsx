import { useState } from "react";
import { useExpenses } from "../hooks/useExpenses";
import { CATEGORIES } from "../context/ExpenseContext";
import TransactionItem from "../components/TransactionItem";
import { formatMoney } from "../utils/format";

const ALL_CATEGORIES = [...new Set([...CATEGORIES.income, ...CATEGORIES.expense])];

function History() {
  const { transactions, clearAll } = useExpenses();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [category, setCategory] = useState("all");

  const filtered = transactions.filter((t) => {
    if (type !== "all" && t.type !== type) return false;
    if (category !== "all" && t.category !== category) return false;
    if (!t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const filteredTotal = filtered.reduce(
    (sum, t) => sum + (t.type === "income" ? t.amount : -t.amount),
    0
  );

  function handleClearAll() {
    if (window.confirm("Delete ALL transactions? This cannot be undone.")) {
      clearAll();
    }
  }

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>History</h2>
        {transactions.length > 0 && (
          <button className="danger-link" onClick={handleClearAll}>
            Clear all
          </button>
        )}
      </div>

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
          {ALL_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No transactions match.</p>
      ) : (
        <>
          <ul className="tx-list">
            {filtered.map((t) => (
              <TransactionItem key={t.id} transaction={t} showDelete />
            ))}
          </ul>
          <p className="total">
            Showing {filtered.length} · Net: <strong>{formatMoney(filteredTotal)}</strong>
          </p>
        </>
      )}
    </section>
  );
}

export default History;
