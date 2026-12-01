import { useReducer, useEffect } from "react";
import { ExpenseContext } from "./ExpenseContext";

// Reducer: one place that decides how the transaction list changes
function expenseReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [action.payload, ...state];
    case "DELETE":
      return state.filter((t) => t.id !== action.payload);
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

function loadSaved() {
  const saved = localStorage.getItem("transactions");
  return saved ? JSON.parse(saved) : [];
}

export function ExpenseProvider({ children }) {
  const [transactions, dispatch] = useReducer(expenseReducer, [], loadSaved);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(data) {
    dispatch({ type: "ADD", payload: { ...data, id: Date.now() } });
  }

  function deleteTransaction(id) {
    dispatch({ type: "DELETE", payload: id });
  }

  function clearAll() {
    dispatch({ type: "CLEAR" });
  }

  // Derived values — calculated from state, not stored separately
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;

  const value = {
    transactions,
    income,
    expense,
    balance,
    addTransaction,
    deleteTransaction,
    clearAll,
  };

  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}
