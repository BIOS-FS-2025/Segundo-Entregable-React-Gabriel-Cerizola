//Componente para mostrar los Digimons //
import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext.jsx'

export default function DigimonCard({ digimon }){
  const { name, img, level } = digimon
  const { add, remove, isFavorite } = useFavorites()
  const fav = isFavorite(name)

  const toggle = (e) => {
    e.preventDefault()
    fav ? remove(name) : add(digimon)
  }

  return (
    <Link to={`/digimon/${encodeURIComponent(name.toLowerCase())}`} className="card">
      <div className="media">
        <img src={img} alt={`Imagen de ${name}`} loading="lazy" />
      </div>
      <div className="body">
        <div>
          <div className="h1">{name}</div>
          <div className="sub">{level}</div>
        </div>
        <button className="btn secondary" onClick={toggle} aria-label="Alternar favorito">
          {fav ? '★' : '☆'}
        </button>
      </div>
    </Link>
  )
}
