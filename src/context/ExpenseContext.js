import { createContext } from "react";

// The shared "box" that holds transactions for the whole app
export const ExpenseContext = createContext(null);

export const CATEGORIES = {
  income: ["Salary", "Freelance", "Gift", "Other"],
  expense: ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Health", "Other"],
};
