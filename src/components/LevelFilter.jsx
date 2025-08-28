//Componente para mostrar los niveles de los digimons //
const LEVELS = ['Fresh','In Training','Rookie','Champion','Ultimate','Mega','Armor','Training']

export default function LevelFilter({ value, onChange }){
  return (
    <select className="select" value={value} onChange={e => onChange(e.target.value)} aria-label="Filtrar por nivel">
      <option value="">Todos los niveles</option>
      {LEVELS.map(l => <option key={l} value={l.toLowerCase()}>{l}</option>)}
    </select>
  )
}
