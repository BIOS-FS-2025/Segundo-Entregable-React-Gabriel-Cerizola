//Componente para mostrar el navbar //
import { Link, NavLink } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function Navbar(){
  const { favorites } = useFavorites()
  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" className="brand">
          <span className="logo">D</span>
          <span>DigiDex</span>
        </Link>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <NavLink to="/" end>Inicio</NavLink>
          <NavLink to="/favoritos">Favoritos <span className="badge">{favorites.length}</span></NavLink>
          <a href="https://digimon-api.vercel.app/" target="_blank" rel="noreferrer" className="badge">API</a>
        </div>
      </div>
    </nav>
  )
}
