import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
export default defineConfig({plugins:[react()],root:'.',publicDir:'apps/showcase/public',resolve:{alias:{'@thamiel/ui-lite/tokens':resolve(__dirname,'packages/tokens/src/index.ts'),'@thamiel/ui-lite':resolve(__dirname,'packages/ui/src/index.ts')}},build:{outDir:'dist',chunkSizeWarningLimit:850},server:{host:'0.0.0.0',allowedHosts:true}});
