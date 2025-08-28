//Componente para mostrar cuando se esta cargando //
export default function Loader({ label = 'Cargando...' }){
  return (
    <div className="empty" role="status" aria-live="polite">
      <div style={{display:'inline-block', width:28, height:28, border:'3px solid #7dd3fc55', borderTopColor:'#7dd3fc', borderRadius:'50%', animation:'spin 1s linear infinite'}} />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div style={{marginTop:8}}>{label}</div>
    </div>
  )
}
