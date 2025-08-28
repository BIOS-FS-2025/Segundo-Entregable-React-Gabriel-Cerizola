import DigimonCard from '../components/DigimonCard.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Favorites(){
  const { favorites } = useFavorites()
  return (
    <section>
      <h1>Favoritos</h1>
      {favorites.length === 0 ? (
        <EmptyState title="Aún no hay favoritos" subtitle="Marca ★ en un Digimon para guardarlo aquí." />
      ) : (
        <div className="grid">
          {favorites.map(d => <DigimonCard key={d.name} digimon={d} />)}
        </div>
      )}
    </section>
  )
}
