import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          hire: path.resolve(__dirname, 'hire/index.html'),
          all: path.resolve(__dirname, 'all/index.html'),
          partner: path.resolve(__dirname, 'partner/index.html'),
          projects: path.resolve(__dirname, 'projects/index.html'),
          travel: path.resolve(__dirname, 'travel/index.html'),
          travelCostaRica: path.resolve(__dirname, 'travel/costa-rica/index.html'),
          travelEurope: path.resolve(__dirname, 'travel/europe/index.html'),
          money: path.resolve(__dirname, 'money/index.html'),
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
