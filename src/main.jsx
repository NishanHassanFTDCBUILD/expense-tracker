/**
 * @fileoverview Entry point: the first JavaScript file the browser runs.
 * It finds the empty <div id="root"> in index.html and draws our React
 * app inside it.
 */

// StrictMode is a helper that warns us about common React mistakes while
// we develop (it does nothing in the final, built website).
import {StrictMode} from 'react';
// createRoot connects React to a real element on the web page.
import {createRoot} from 'react-dom/client';
// Load the styles (colors, sizes, layout) for the whole app.
import './index.css';
// Import our main component. The whole app lives inside it.
import App from './App.jsx';

// 1. document.getElementById('root') finds <div id="root"> in index.html.
// 2. createRoot(...) lets React take control of that div.
// 3. .render(...) draws <App /> inside it, wrapped in <StrictMode>.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
