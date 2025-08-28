# DigiDex · React + Vite + Digimon API

- **Vite + React (JS)**
- **useState / useEffect**
- **Consumo de API externa (Digimon)**
- **Visualización con estados de carga y error**
- **react-router-dom con múltiples vistas**
- **Context global (Favoritos) con Provider y useContext**
- **Explicación paso a paso**

### 1) Creación e Inicialización del Proyecto
Se generó un proyecto Vite con React y JavaScript. Se organizó en carpetas: `src/components`, `src/pages`, `src/context`, `src/api` y `public`.

```
npm install
npm run dev
```
El enlace que muestra Vite (por defecto http://localhost:5173)

### 2) Manejo de Estado Local
Se uso `useState` en varios componentes, por ejemplo en `Home.jsx` para `query`, `level`, `loading`, `error` y los datos.

### 3) Consumo de una API Externa (Digimon)
Se uso la API pública **Digimon API** (documentada aquí: https://digimon-api.vercel.app/).
Endpoints utilizados:
- `GET /api/digimon` para obtener todo el listado
- `GET /api/digimon/name/:name` para obtener un Digimon por nombre
- `GET /api/digimon/level/:level` para obtener relacionados por nivel

El código de consumo está aislado en `src/api/digimon.js` y las llamadas se realizan dentro de `useEffect`:
```js
useEffect(() => {
  setLoading(true)
  fetchAll()
    .then(setData)
    .catch(err => setError(err.message))
    .finally(() => setLoading(false))
}, [])
```

### 4) Visualización Creativa de Datos
Se renderiza una **grilla de tarjetas** con imagen, nombre y nivel. Se implementa:
- **Búsqueda por nombre** y **filtro por nivel**
- Estados de **carga** (`Loader`) y **error** (`ErrorState`)
- **EmptyState** cuando no hay resultados
- Estilo propio en `src/styles.css` sin librerías extra (CSS puro).

### 5) Configuración del Enrutamiento
Se instaló y configuró `react-router-dom` con rutas:
- `/` → `Home`
- `/digimon/:name` → `Details`
- `/favoritos` → `Favorites`

### 6) Vistas y Navegación
Componentes de página en `src/pages`. Barra de navegación en `Navbar.jsx` con links y contador de favoritos.

### 7) Creación de un Contexto
Se creó `FavoritesContext` con `createContext` para manejar un **estado global de favoritos** (lista de Digimon).

### 8) Implementación del Provider
`FavoritesProvider` se aplica en el **nivel superior** (`main.jsx`) para proveer el contexto a toda la app.

### 9) Consumo del Contexto
En varios componentes se usa `useContext` mediante `useFavorites()`:
- `Navbar.jsx` muestra el **contador** de favoritos.
- `DigimonCard.jsx` y `Details.jsx` permiten **añadir / quitar** favoritos.

Los favoritos persisten en `localStorage`.

### 10) (resumen)
- **API**: Digimon API en `https://digimon-api.vercel.app/api/digimon`.
- **Cómo se consulta**: funciones `fetchAll`, `fetchByName`, `fetchByLevel` con `fetch` nativo y control de errores.
- **Contexto**: `FavoritesContext` con `add`, `remove`, `isFavorite`, persistiendo en `localStorage`.
- **Ciclo de vida**: `useEffect` para cargar datos iniciales y para el detalle/relacionados.
- **Estado local**: `useState` para filtros, carga y errores.
- **Rutas**: `react-router-dom` con 3 vistas (Inicio, Detalle, Favoritos).
