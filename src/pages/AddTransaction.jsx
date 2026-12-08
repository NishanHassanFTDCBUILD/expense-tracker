/**
 * @fileoverview The "Add" page: a form for a new income or expense.
 */

// useState remembers the form values and the error message.
import {useState} from 'react';
// useNavigate lets our code move to another page.
import {useNavigate} from 'react-router-dom';
// The shared transactions data (we need addTransaction).
import {useExpenses} from '../hooks/useExpenses';
// The list of categories for each type.
import {CATEGORIES} from '../context/ExpenseContext';
// Helper that gives today's date for the date box.
import {todayString} from '../utils/format';

/**
 * The form page for adding a transaction.
 * @return {JSX.Element} The page.
 */
function AddTransaction() {
  // The function that saves a new transaction.
  const {addTransaction} = useExpenses();
  // A function we call to go to another page.
  const navigate = useNavigate();

  // All form values live in ONE object. These are the starting values.
  const [form, setForm] = useState({
    title: '',
    amount: '',
    type: 'expense',
    // The first expense category ('Food').
    category: CATEGORIES.expense[0],
    date: todayString(),
  });
  // A message shown when the form is filled in wrongly.
  const [error, setError] = useState('');

  /**
   * One change handler for every input. It uses the input's "name"
   * attribute to know which form value to update.
   * @param {!Event} e The change event from the input.
   */
  function handleChange(e) {
    // Take the input's name (e.g. 'title') and its new value.
    const {name, value} = e.target;
    if (name === 'type') {
      // Switching type also resets the category to the first one of the
      // new type, because the category lists are different.
      setForm({...form, type: value, category: CATEGORIES[value][0]});
    } else {
      // [name] uses the VALUE of name as the key, e.g. {title: value}.
      setForm({...form, [name]: value});
    }
  }

  /**
   * Checks the form and saves the transaction.
   * @param {!Event} e The submit event from the browser.
   */
  function handleSubmit(e) {
    // Stop the browser from reloading the page.
    e.preventDefault();
    // Inputs give us text, so turn the amount into a number.
    const amount = parseFloat(form.amount);

    // Checks. "return" stops here after showing the error.
    if (form.title.trim() === '') return setError('Please enter a title.');
    // An empty date would be saved and display as "Invalid Date".
    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date)) {
      return setError('Please pick a valid date.');
    }
    // isNaN = "is Not a Number" (e.g. the box was empty).
    if (isNaN(amount) || amount <= 0) {
      return setError('Amount must be more than 0.');
    }

    // All good: save it with a clean title and a real number.
    addTransaction({...form, title: form.title.trim(), amount});
    // Then go to the History page to see it.
    navigate('/history');
  }

  return (
    <section className="panel">
      <h2>Add transaction</h2>

      <form className="tx-form" onSubmit={handleSubmit}>
        {/* Two radio buttons styled as a toggle: Expense / Income. */}
        <div className="type-toggle">
          {/* The chosen option gets "selected" plus its color class. */}
          <label className={form.type === 'expense' ? 'selected expense' : ''}>
            <input
              type="radio"
              // Radios with the same name: only one can be picked.
              name="type"
              value="expense"
              checked={form.type === 'expense'}
              onChange={handleChange}
            />
            Expense
          </label>
          <label className={form.type === 'income' ? 'selected income' : ''}>
            <input
              type="radio"
              name="type"
              value="income"
              checked={form.type === 'income'}
              onChange={handleChange}
            />
            Income
          </label>
        </div>

        {/* Putting the input inside <label> links the text to the box. */}
        <label>
          Title
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Groceries"
          />
        </label>

        <label>
          Amount (₹)
          <input
            name="amount"
            // A number box; phones show a number keyboard.
            type="number"
            min="0"
            // Allow paise (2 decimal places).
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
          />
        </label>

        <label>
          Category
          {/* A drop-down list. Its options depend on the chosen type. */}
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
          {/* type="date" shows the browser's calendar picker. */}
          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
          />
        </label>

        {/* Show the error message only if there is one. */}
        {error && <p className="form-error">{error}</p>}

        <button type="submit">Save transaction</button>
      </form>
    </section>
  );
}

// Let other files import this component.
export default AddTransaction;
