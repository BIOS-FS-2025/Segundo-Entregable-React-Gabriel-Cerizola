//Componente para mostrar la barra de busqueda //
export default function SearchBar({ value, onChange, onClear }){
  return (
    <div style={{display:'flex', gap:10, alignItems:'center'}}>
      <input
        className="input"
        type="search"
        placeholder="Buscar por nombre... (ej: agumon)"
        value={value}
        onChange={e => onChange(e.target.value)}
        aria-label="Buscar Digimon por nombre"
      />
      {value && <button className="btn secondary" onClick={onClear} aria-label="Limpiar búsqueda">Limpiar</button>}
    </div>
  )
}
