import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

// Custom hook: any component can call useExpenses() to read/update transactions
export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error("useExpenses must be used inside <ExpenseProvider>");
  }
  return context;
}
