import { useEffect, useMemo, useState } from 'react'
import { fetchAll } from '../api/digimon.js'
import DigimonCard from '../components/DigimonCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import LevelFilter from '../components/LevelFilter.jsx'
import Loader from '../components/Loader.jsx'
import ErrorState from '../components/ErrorState.jsx'
import EmptyState from '../components/EmptyState.jsx'

export default function Home(){
  const [data, setData] = useState([])
  const [query, setQuery] = useState('')
  const [level, setLevel] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchAll()
      .then(json => { if(!cancelled) setData(json) })
      .catch(err => { if(!cancelled) setError(err.message || 'Error desconocido') })
      .finally(() => { if(!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [])

  const filtered = useMemo(() => {
    let items = data
    if(query) items = items.filter(d => d.name.toLowerCase().includes(query.toLowerCase()))
    if(level) items = items.filter(d => d.level.toLowerCase() === level.toLowerCase())
    return items
  }, [data, query, level])

  return (
    <section>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:12}}>
        <h1 style={{margin:0}}>Listado de Digimon</h1>
        <span className="pill">{filtered.length} resultados</span>
      </div>

      <div className="toolbar">
        <SearchBar value={query} onChange={setQuery} onClear={() => setQuery('')} />
        <LevelFilter value={level} onChange={setLevel} />
      </div>

      {loading && <Loader />}
      {error && <ErrorState message={error} onRetry={() => window.location.reload()} />}
      {!loading && !error && filtered.length === 0 && <EmptyState />}

      <div className="grid" role="list">
        {filtered.map(d => <DigimonCard key={d.name} digimon={d} />)}
      </div>
    </section>
  )
}
