import react from '@vitejs/plugin-react'
import aitDevtools from '@apps-in-toss/devtools/unplugin'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // devtools는 맨 앞에 있어야 해요. 브라우저에서 토스 SDK를 흉내 내 줘요.
  plugins: [aitDevtools.vite(), react()],
})
