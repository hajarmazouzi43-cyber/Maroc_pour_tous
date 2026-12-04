import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import {viteSingleFile} from 'vite-plugin-singlefile';
import {fileURLToPath} from 'node:url';
// jsxImportSource '@i18n' : le JSX traduit automatiquement les textes (FR/EN/AR) — voir src/lib/i18n.js
// dist/index.html = un seul fichier (images incluses), s'ouvre par double-clic
export default defineConfig({
  resolve:{alias:{'@i18n':fileURLToPath(new URL('./src/lib',import.meta.url))}},
  plugins:[react({jsxImportSource:'@i18n'}),viteSingleFile()]
});
