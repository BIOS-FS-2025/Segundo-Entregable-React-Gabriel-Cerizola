import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { fetchByName, fetchByLevel } from '../api/digimon.js'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import DigimonCard from '../components/DigimonCard.jsx'

export default function Details(){
  const { name } = useParams()
  const [digimon, setDigimon] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const { add, remove, isFavorite } = useFavorites()

  useEffect(() => {
    let cancelled = false
    setLoading(true); setError(null)
    fetchByName(name)
      .then(json => {
        if(cancelled) return
        const d = json[0]
        setDigimon(d)
        return fetchByLevel(d.level)
      })
      .then(rel => { if(!cancelled) setRelated((rel || []).filter(r => r.name.toLowerCase() !== name.toLowerCase()).slice(0, 9)) })
      .catch(err => { if(!cancelled) setError(err.message || 'Error') })
      .finally(() => { if(!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [name])

  if(loading) return <Loader label="Cargando detalle..." />
  if(error) return <ErrorState message={error} onRetry={() => location.reload()} />
  if(!digimon) return null

  const fav = isFavorite(digimon.name)
  const toggle = () => fav ? remove(digimon.name) : add(digimon)

  return (
    <section>
      <Link to="/" className="btn secondary" style={{marginBottom:16}}>← Volver</Link>
      <div className="card" style={{display:'grid', gridTemplateColumns:'1fr', gap:16}}>
        <div className="media" style={{background:'#0b1228', padding:16}}>
          <img src={digimon.img} alt={`Imagen de ${digimon.name}`} style={{maxHeight:420, objectFit:'contain'}} />
        </div>
        <div className="body" style={{display:'flex', flexDirection:'column', alignItems:'flex-start', gap:10}}>
          <h1 style={{margin:0}}>{digimon.name}</h1>
          <div className="pill">Nivel: {digimon.level}</div>
          <button className="btn" onClick={toggle}>{fav ? '★ Quitar de favoritos' : '☆ Añadir a favoritos'}</button>
        </div>
      </div>

      <h3 style={{marginTop:24}}>Relacionados por nivel</h3>
      <div className="grid">
        {related.map(r => <DigimonCard key={r.name} digimon={r} />)}
      </div>
    </section>
  )
}
