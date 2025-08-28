const BASE = 'https://digimon-api.vercel.app/api/digimon' //URL de la API//

export async function fetchAll(){
  const res = await fetch(BASE) //Para obtener los digimons de la base//
  if(!res.ok) throw new Error('Error al obtener Digimon')
  return res.json() //Devuelve los digimon en formato json//
}

export async function fetchByName(name){
  const res = await fetch(`${BASE}/name/${encodeURIComponent(name)}`) //
  if(!res.ok) throw new Error('Error al obtener el Digimon') //Si no encuentra el digimon lanza error//
  return res.json()
}

export async function fetchByLevel(level){
  const res = await fetch(`${BASE}/level/${encodeURIComponent(level)}`)
  if(!res.ok) throw new Error('Error al obtener por nivel') //Si no encuentra el digimon lanza error//
  return res.json()
}
//Devuelve todos los digimons de un nivel/tipo/nombre//