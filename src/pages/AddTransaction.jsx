import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useExpenses } from "../hooks/useExpenses";
import { CATEGORIES } from "../context/ExpenseContext";
import { todayString } from "../utils/format";

function AddTransaction() {
  const { addTransaction } = useExpenses();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: CATEGORIES.expense[0],
    date: todayString(),
  });
  const [error, setError] = useState("");

  // One change handler for every input, using the input's "name"
  function handleChange(e) {
    const { name, value } = e.target;
    if (name === "type") {
      // switching type resets category to the first one of that type
      setForm({ ...form, type: value, category: CATEGORIES[value][0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const amount = parseFloat(form.amount);

    if (form.title.trim() === "") return setError("Please enter a title.");
    if (isNaN(amount) || amount <= 0) return setError("Amount must be more than 0.");

    addTransaction({ ...form, title: form.title.trim(), amount });
    navigate("/history");
  }

  return (
    <section className="panel">
      <h2>Add transaction</h2>

      <form className="tx-form" onSubmit={handleSubmit}>
        <div className="type-toggle">
          <label className={form.type === "expense" ? "selected expense" : ""}>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={form.type === "expense"}
              onChange={handleChange}
            />
            Expense
          </label>
          <label className={form.type === "income" ? "selected income" : ""}>
            <input
              type="radio"
              name="type"
              value="income"
              checked={form.type === "income"}
              onChange={handleChange}
            />
            Income
          </label>
        </div>

        <label>
          Title
          <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Groceries" />
        </label>

        <label>
          Amount (₹)
          <input
            name="amount"
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
          />
        </label>

        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES[form.type].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={handleChange} />
        </label>

        {error && <p className="form-error">{error}</p>}

        <button type="submit">Save transaction</button>
      </form>
    </section>
  );
}

export default AddTransaction;
