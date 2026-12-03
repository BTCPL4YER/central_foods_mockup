import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
  base: '/central_foods_mockup/',
  plugins: [react()],
});
