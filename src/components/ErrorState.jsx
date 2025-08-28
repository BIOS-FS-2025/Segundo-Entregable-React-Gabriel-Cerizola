//Componente para mostrar cuando hay error //
export default function ErrorState({ message = 'Ocurrió un error', onRetry }){
  return (
    <div className="empty" role="alert">
      <div style={{fontWeight:800, marginBottom:8}}>😵‍💫 {message}</div>
      {onRetry && <button className="btn" onClick={onRetry}>Reintentar</button>}
    </div>
  )
}
