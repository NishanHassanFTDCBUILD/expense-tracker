/**
 * @fileoverview A custom hook that gives components the shared
 * transactions data. Custom hooks are functions whose name starts with
 * "use" and that call other hooks.
 */

// useContext reads the value of a context.
import {useContext} from 'react';
// The context that ExpenseProvider fills.
import {ExpenseContext} from '../context/ExpenseContext';

/**
 * Gives any component the transactions, totals and functions to change
 * them. Use it like: const {balance} = useExpenses();
 * @return {!Object} The shared data from ExpenseProvider.
 * @throws {Error} If used outside <ExpenseProvider>.
 */
export function useExpenses() {
  // Read the shared data from the nearest ExpenseProvider.
  const context = useContext(ExpenseContext);
  // null means there is no ExpenseProvider above this component.
  // Throwing a clear error helps us find that mistake quickly.
  if (!context) {
    throw new Error('useExpenses must be used inside <ExpenseProvider>');
  }
  // Give the data back to the component.
  return context;
}
