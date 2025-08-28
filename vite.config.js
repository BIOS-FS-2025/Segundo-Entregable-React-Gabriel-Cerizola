import { defineConfig } from 'vite' //Importa la función defineConfig de vite//
import react from '@vitejs/plugin-react'//Importa el plugin de react//

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
}) //Exporta la configuración de vite//
