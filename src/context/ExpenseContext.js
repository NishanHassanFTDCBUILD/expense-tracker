/**
 * @fileoverview The shared "context" object and the list of categories.
 * A context lets many components share the same data without passing it
 * through every component in between.
 */

// createContext makes a new context object.
import {createContext} from 'react';

/**
 * The shared "box" that holds the transactions for the whole app.
 * It starts as null; ExpenseProvider fills it with real data.
 */
export const ExpenseContext = createContext(null);

/**
 * The categories the user can pick, one list for each transaction type.
 * @const {{income: !Array<string>, expense: !Array<string>}}
 */
export const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Gift', 'Other'],
  expense: [
    'Food',
    'Transport',
    'Shopping',
    'Bills',
    'Entertainment',
    'Health',
    'Other',
  ],
};
