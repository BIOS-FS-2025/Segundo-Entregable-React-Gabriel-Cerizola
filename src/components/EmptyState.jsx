//Componente para mostrar cuando no hay resultados //
export default function EmptyState({ title='Sin resultados', subtitle='Intenta con otro término o filtro.' }){
  return (
    <div className="empty"> 
      <div style={{fontWeight:800}}>{title}</div> 
      <div style={{marginTop:6}}>{subtitle}</div>
    </div>
  )
}
