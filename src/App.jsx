// Importamos los componentes y utilidades necesarias//

import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Details from './pages/Details.jsx'
import Favorites from './pages/Favorites.jsx'

// Definimos el componente principal de la aplicación//
export default function App(){ 
  return (
    <div> 
      <Navbar /> 
      {/* Contenedor principal donde se renderizan las páginas */}
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} /> 
          <Route path="/digimon/:name" element={<Details
  />} /> 
          <Route path="/favoritos" element={<Favorites />}
  />
          <Route path="*" element={<h2>404 · No encontrado</h2>} /> 
        </Routes> 
      </main> 
      <footer className="footer"> 
        Hecho con React + Vite · API: digimon-api.vercel.app 
      </footer> 
    </div> 
  ) 
}
