import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    license: {fileName: 'licenses/bundle.md'},
    rolldownOptions: {
      output: {
        codeSplitting: {groups: [{name: 'remotion', test: /node_modules\/(?:@remotion\/|remotion\/)/}]},
      },
    },
  },
});
