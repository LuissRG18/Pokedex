import { useEffect, useState } from 'react'
import PokemonForm from './PokemonForm'
import PokemonCard from './PokemonCard'

// Definimos qué información tiene cada Pokémon
type Pokemon = {
  id: string
  name: string
  image?: string | null
  types?: string[]
  favorite?: boolean
}

export default function PokemonBoard() {
  // Estado: lista de pokémons que se mostrarán
  const [items, setItems] = useState<Pokemon[]>([])
  // Estado: indica si estamos cargando datos de la API
  const [loading, setLoading] = useState(false)
  // Estado: guarda mensajes de error si algo falla
  const [error, setError] = useState<string | null>(null)
  // Estado: página actual (1, 2 o 3)
  const [currentPage, setCurrentPage] = useState(1)
  
  // Configuración de paginación
  const itemsPerPage = 102 // 102 pokémons por página
  const totalPages = 3 // Total de 3 páginas

  // useEffect se ejecuta cuando el componente se monta (carga inicial)
  // Y también cuando cambia la página actual
  useEffect(() => {
    // Función para cargar pokémons desde la API
    async function loadPokemons() {
      setLoading(true) // Mostramos que estamos cargando
      setError(null) // Limpiamos errores previos
      
      try {
        // Calculamos el offset según la página actual
        // Página 1: offset 0 (pokémons 1-102)
        // Página 2: offset 102 (pokémons 103-204)
        // Página 3: offset 204 (pokémons 205-306)
        const offset = (currentPage - 1) * itemsPerPage
        
        // Paso 1: Obtener la lista de 102 pokémons según la página
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${itemsPerPage}&offset=${offset}`)
        
        if (!response.ok) {
          throw new Error('Error al obtener lista')
        }
        
        const data = await response.json()
        
        // Paso 2: Para cada pokémon, obtener sus detalles completos
        const pokemonDetails = await Promise.all(
          data.results.map(async (pokemon: any) => {
            // Llamada a la API para obtener detalles de cada pokémon
            const detailResponse = await fetch(pokemon.url)
            const detail = await detailResponse.json()
            
            // Extraemos la imagen (usamos la de mejor calidad si está disponible)
            const image = detail.sprites?.other?.['official-artwork']?.front_default 
                       || detail.sprites?.front_default 
                       || null
            
            // Extraemos los tipos (fuego, agua, planta, etc.)
            const types = (detail.types || []).map((t: any) => t.type.name)
            
            // Devolvemos un objeto con la información que necesitamos
            return {
              id: detail.id.toString(),
              name: detail.name,
              image,
              types,
            }
          })
        )
        
        // Guardamos los pokémons en el estado
        setItems(pokemonDetails)
        
      } catch (err: any) {
        // Si hay algún error, lo guardamos para mostrarlo
        setError(err?.message || 'Error desconocido')
      } finally {
        // Siempre quitamos el loading al terminar (haya error o no)
        setLoading(false)
      }
    }

    loadPokemons() // Ejecutamos la función
  }, [currentPage]) // Se ejecuta cuando cambia la página actual

  // Función para añadir un nuevo pokémon por nombre
  function addPokemon(name: string) {
    // Creamos un ID temporal único
    const tempId = generateTempId()
    
    // Añadimos el pokémon de forma optimista (antes de confirmar con la API)
    const newPokemon: Pokemon = { id: tempId, name }
    setItems((prevItems) => [newPokemon, ...prevItems])

    // Intentamos obtener más información de la API en segundo plano
    fetch(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`)
      .then((response) => {
        if (!response.ok) return // Si no existe, dejamos el pokémon básico
        return response.json()
      })
      .then((detail) => {
        if (!detail) return
        
        // Si encontramos el pokémon, actualizamos con su información completa
        const image = detail.sprites?.other?.['official-artwork']?.front_default 
                   || detail.sprites?.front_default 
                   || null
        const types = (detail.types || []).map((t: any) => t.type.name)
        
        setItems((prevItems) =>
          prevItems.map((pokemon) =>
            pokemon.id === tempId
              ? { id: detail.id.toString(), name: detail.name, image, types }
              : pokemon
          )
        )
      })
      .catch((err) => {
        console.warn('No se pudo obtener datos adicionales para', name, err)
      })
  }

  // Función para eliminar un pokémon de la lista
  function deletePokemon(id: string) {
    setItems((prevItems) => prevItems.filter((pokemon) => pokemon.id !== id))
  }

  // Función para marcar/desmarcar un pokémon como favorito
  function toggleFavorite(id: string) {
    setItems((prevItems) =>
      prevItems.map((pokemon) =>
        pokemon.id === id
          ? { ...pokemon, favorite: !pokemon.favorite } // Cambiamos el estado de favorito
          : pokemon
      )
    )
  }

  // Función para mover un pokémon hacia arriba en la lista
  function moveUp(index: number) {
    if (index === 0) return // Ya está al principio
    
    setItems((prevItems) => {
      const newItems = [...prevItems] // Creamos una copia del array
      // Intercambiamos posiciones
      const temp = newItems[index - 1]
      newItems[index - 1] = newItems[index]
      newItems[index] = temp
      return newItems
    })
  }

  // Función para mover un pokémon hacia abajo en la lista
  function moveDown(index: number) {
    setItems((prevItems) => {
      if (index >= prevItems.length - 1) return prevItems // Ya está al final
      
      const newItems = [...prevItems] // Creamos una copia del array
      // Intercambiamos posiciones
      const temp = newItems[index + 1]
      newItems[index + 1] = newItems[index]
      newItems[index] = temp
      return newItems
    })
  }

  return (
    <div className="pokemon-board container py-4">
      <h2 className="mb-3">Pokédex simple</h2>

      <div className="mb-3">
        <PokemonForm onAdd={addPokemon} />
      </div>

      <div className="mb-2 d-flex justify-content-between align-items-center">
        <div>Total: <strong>{items.length}</strong></div>
        {loading && <div className="spinner-border text-primary" role="status"><span className="visually-hidden">Cargando...</span></div>}
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Controles de paginación */}
      <div className="d-flex justify-content-center align-items-center gap-3 mb-4">
        <button 
          className="btn btn-primary" 
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1 || loading}
        >
          ← Anterior
        </button>
        
        <div className="d-flex gap-2">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`btn ${currentPage === page ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setCurrentPage(page)}
              disabled={loading}
            >
              {page}
            </button>
          ))}
        </div>
        
        <button 
          className="btn btn-primary" 
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
        >
          Siguiente →
        </button>
      </div>

      <div className="row row-cols-1 row-cols-md-2 g-3">
        {items.map((p, i) => (
          <div className="col" key={p.id}>
            <PokemonCard
              pokemon={p}
              index={i}
              total={items.length}
              onDelete={deletePokemon}
              onToggleFav={toggleFavorite}
              onMoveUp={moveUp}
              onMoveDown={moveDown}
            />
          </div>
        ))}
      </div>

      {/* Controles de paginación inferior */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <button 
          className="btn btn-primary" 
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1 || loading}
        >
          ← Anterior
        </button>
        
        <div className="d-flex gap-2">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              className={`btn ${currentPage === page ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setCurrentPage(page)}
              disabled={loading}
            >
              {page}
            </button>
          ))}
        </div>
        
        <button 
          className="btn btn-primary" 
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
        >
          Siguiente →
        </button>
      </div>
    </div>
  )
}

// Función auxiliar: genera un ID temporal único para nuevos pokémons
// Combina la fecha actual con un número aleatorio para evitar colisiones
function generateTempId() {
  return `temp-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

