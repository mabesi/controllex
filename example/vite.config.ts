import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Point to the parent project's dist folder
      'controllex/react': path.resolve(__dirname, '../dist/adapters/react'),
      'controllex/persist': path.resolve(__dirname, '../dist/plugins/persist'),
      'controllex': path.resolve(__dirname, '../dist'),
    },
  },
})
