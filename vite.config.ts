import {defineConfig,loadEnv} from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({command,mode})=>{
 const env=loadEnv(mode,'.','VITE_');
 if(command==='build'&&!env.VITE_API_BASE_URL)throw new Error('Set VITE_API_BASE_URL before building, including for local preview.');
 if(env.VITE_API_BASE_URL){const url=new URL(env.VITE_API_BASE_URL);if(!['http:','https:'].includes(url.protocol)||!url.pathname.replace(/\/$/,'').endsWith('/api'))throw new Error('VITE_API_BASE_URL must be an HTTP(S) URL ending in /api.');}
 return {plugins:[react()],server:{port:5173,strictPort:true}};
});
