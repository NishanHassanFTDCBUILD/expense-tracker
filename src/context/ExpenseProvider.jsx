/**
 * @fileoverview The component that owns the list of transactions, saves
 * it in the browser, and shares it (through context) with the whole app.
 */

// useReducer manages state with a "reducer" function (see below).
// useEffect runs extra code after the screen updates.
import {useReducer, useEffect} from 'react';
// The shared context object we fill with data.
import {ExpenseContext} from './ExpenseContext';

/**
 * A reducer is ONE place that decides how the list changes. Components do
 * not change the list directly; they send an "action" describing what
 * they want, and the reducer returns the new list.
 * @param {!Array<!Object>} state The list of transactions right now.
 * @param {{type: string, payload: *}} action What to do, plus its data.
 * @return {!Array<!Object>} The new list of transactions.
 */
function expenseReducer(state, action) {
  // Pick what to do based on the action's type.
  switch (action.type) {
    case 'ADD':
      // Add the new transaction and keep the list ordered by date.
      return sortTransactions([action.payload, ...state]);
    case 'DELETE':
      // Keep every transaction except the one with this id.
      return state.filter((t) => t.id !== action.payload);
    case 'CLEAR':
      // An empty list: everything is deleted.
      return [];
    default:
      // An unknown action: change nothing.
      return state;
  }
}

/**
 * Reads the saved transactions from the browser's localStorage.
 * @return {!Array<!Object>} The saved transactions, or an empty list.
 */
function loadSaved() {
  try {
    // The saved text, or null if nothing was saved yet.
    const saved = localStorage.getItem('transactions');
    // Turn the JSON text back into an array, or start with [].
    const list = saved ? JSON.parse(saved) : [];
    return Array.isArray(list) ? sortTransactions(list) : [];
  } catch {
    // Corrupt data must not crash the whole app; start fresh instead.
    return [];
  }
}

/**
 * Sorts transactions newest first by their date, then by when they were
 * added (id), so "recent" means the transaction date, not entry order.
 * @param {!Array<!Object>} list The transactions to sort (copied, not changed).
 * @return {!Array<!Object>} The sorted list.
 */
function sortTransactions(list) {
  return [...list].sort(
    (a, b) =>
      String(b.date).localeCompare(String(a.date)) ||
      String(b.id).localeCompare(String(a.id)),
  );
}

/**
 * Wraps the app and gives every component inside it the transactions,
 * the totals, and functions to change the list.
 * @param {Object} props The values the parent (App) passes in.
 * @param {*} props.children The components placed inside this one.
 * @return {JSX.Element} The context provider around the children.
 */
export function ExpenseProvider({children}) {
  // "transactions" is the list; "dispatch" sends actions to the reducer.
  // The 3rd value (loadSaved) runs once to build the starting list.
  const [transactions, dispatch] = useReducer(expenseReducer, [], loadSaved);

  // Save to localStorage whenever the transactions change.
  useEffect(() => {
    // localStorage stores only text, so turn the array into JSON text.
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]); // Run again only when "transactions" changes.

  /**
   * Adds a new transaction.
   * @param {!Object} data The form values: title, amount, type...
   */
  function addTransaction(data) {
    // Copy the data (...data) and add a unique id (the current time).
    // Timestamp plus a random suffix, so two adds in the same millisecond
    // still get different ids.
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    dispatch({type: 'ADD', payload: {...data, id}});
  }

  /**
   * Deletes one transaction.
   * @param {number} id The id of the transaction to delete.
   */
  function deleteTransaction(id) {
    dispatch({type: 'DELETE', payload: id});
  }

  /** Deletes every transaction. */
  function clearAll() {
    dispatch({type: 'CLEAR'});
  }

  // "Derived" values: we calculate them from the list every time,
  // instead of storing them separately (so they can never be wrong).
  // Total income: keep only income items, then add up their amounts.
  const income = transactions
    .filter((t) => t.type === 'income')
    // reduce() walks the list, adding each amount to "sum" (starts at 0).
    .reduce((sum, t) => sum + t.amount, 0);
  // Total expenses: the same, for expense items.
  const expense = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  // What is left: money in minus money out.
  const balance = income - expense;

  // Everything we share with the rest of the app.
  // {transactions} is short for {transactions: transactions}.
  const value = {
    transactions,
    income,
    expense,
    balance,
    addTransaction,
    deleteTransaction,
    clearAll,
  };

  // Every component inside {children} can now read "value".
  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
}
