
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
    // We are baking the key provided by the user directly into the build for the .exe
    // SECURITY NOTE: In a real production app, do not expose keys in client-side code.
    // IMPORTANT: Replace 'YOUR-API-KEY' with your actual Google Gemini API Key before running the application
    const API_KEY = process.env.VITE_API_KEY || "YOUR-API-KEY";

    return {
      // Base must be relative './' for Electron's file:// protocol to work
      base: './', 
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [react()],
      define: {
        'process.env.API_KEY': JSON.stringify(API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        outDir: 'dist',
        emptyOutDir: true
      }
    };
});
