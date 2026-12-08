/**
 * @fileoverview Settings for Vite, the tool that runs the development
 * server (npm run dev) and builds the final website (npm run build).
 * More options: https://vite.dev/config/
 */

// The official plugin that teaches Vite how to handle React and JSX.
import react from '@vitejs/plugin-react';
// defineConfig gives our editor auto-complete for the settings.
import {defineConfig} from 'vite';

// Export the settings so Vite can read them.
export default defineConfig({
  // Turn on the React plugin.
  plugins: [react()],
});
