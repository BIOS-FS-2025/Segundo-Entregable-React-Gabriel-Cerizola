/*Archivo principal de la aplicación*/
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'
import { FavoritesProvider } from './context/FavoritesContext.jsx'
//Importa los componentes y estilos de la aplicación//

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <App />
      </FavoritesProvider>
    </BrowserRouter>
  </React.StrictMode>,
) //Renderiza la app en el div root//
