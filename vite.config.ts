import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves this project from /LernSchool/, not the domain root.
  base: '/LernSchool/',
  plugins: [react()],
});
