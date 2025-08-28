// Se importo funciones necesarias de React//
import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Se creo un contexto que servirá para compartir el estado de favoritos//
const FavoritesContext = createContext()

// Este componente será el proveedor de contexto//
export function FavoritesProvider({ children }){
  const [favorites, setFavorites] = useState(() => {
    const raw = localStorage.getItem('favorites-v1') // Buscamos en localStorage//
    return raw ? JSON.parse(raw) : [] // Si hay datos, los parseamos, si no, array vacío//
  })

  // Cada vez que cambie `favorites`, lo guardamos en localStorage//
  useEffect(() => {
    localStorage.setItem('favorites-v1', JSON.stringify(favorites))
  }, [favorites])

  // Función para agregar un digimon a favoritos//
  const add = (digimon) => {
    setFavorites(prev => {
      if(prev.some(d => d.name.toLowerCase() === digimon.name.toLowerCase())) return prev
      return [...prev, digimon]
    })
  }

  // Función para eliminar un digimon de favoritos por nombre//
  const remove = (name) => {
    setFavorites(prev => prev.filter(d => d.name.toLowerCase() != name.toLowerCase()))
  }

   // Función para verificar si un digimon está en favoritos//
  const isFavorite = (name) => favorites.some(d => d.name.toLowerCase() === name.toLowerCase())

   // Memorizamos el objeto de contexto para evitar renders innecesarios//
  const value = useMemo(() => ({ favorites, add, remove, isFavorite }), [favorites])
  
  // Retornamos el provider con el valor calculado//
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites(){
  const ctx = useContext(FavoritesContext)
  if(!ctx) throw new Error('useFavorites debe usarse dentro de <FavoritesProvider>')
  return ctx
}
