import { useState } from 'react'

// Definimos el tipo de datos de un Pokémon
type Pokemon = {
  id: string
  name: string
  image?: string | null
  types?: string[]
  favorite?: boolean
}

// Definimos las propiedades (props) que recibe este componente desde el padre
type Props = {
  pokemon: Pokemon           // El pokémon a mostrar
  index: number              // Posición en la lista
  total: number              // Total de pokémons en la lista
  onDelete: (id: string) => void         // Función para eliminar
  onToggleFav: (id: string) => void      // Función para marcar/desmarcar favorito
  onMoveUp: (index: number) => void      // Función para mover hacia arriba
  onMoveDown: (index: number) => void    // Función para mover hacia abajo
}

// Componente que muestra una tarjeta individual de un pokémon
export default function PokemonCard({ pokemon, index, total, onDelete, onToggleFav, onMoveUp, onMoveDown }: Props) {
  // Estado local: controla si mostramos u ocultamos detalles extra
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="card pokemon-card h-100">
      {/* Si el pokémon tiene imagen, la mostramos arriba */}
      {pokemon.image && (
        // eslint-disable-next-line jsx-a11y/img-redundant-alt
        <img src={pokemon.image} className="card-img-top" alt={`Imagen de ${pokemon.name}`} />
      )}

      <div className="card-body d-flex flex-column">
        {/* Título con el nombre y botón de favorito */}
        <h5 className="card-title d-flex justify-content-between align-items-center">
          <span className="text-capitalize">{pokemon.name}</span>
          <div>
            {/* Botón de favorito: cambia de ☆ a ★ al hacer clic */}
            <button 
              className={`btn btn-sm ${pokemon.favorite ? 'btn-warning' : 'btn-outline-secondary'}`} 
              onClick={() => onToggleFav(pokemon.id)}
            >
              {pokemon.favorite ? '★' : '☆'}
            </button>
          </div>
        </h5>

        {/* Mostramos los tipos del pokémon como etiquetas (badges) */}
        {pokemon.types && (
          <div className="mb-2">
            {pokemon.types.map((type) => (
              <span key={type} className="badge bg-secondary me-1 text-capitalize">{type}</span>
            ))}
          </div>
        )}

        {/* Detalles adicionales - solo se muestran si showDetails es true */}
        {showDetails && (
          <div className="card-text mb-2">
            <div>ID: <strong>{pokemon.id}</strong></div>
            <div>Tipos: {pokemon.types?.join(', ') || '—'}</div>
          </div>
        )}

        {/* Botones de acción */}
        <div className="mt-auto d-flex gap-2">
          {/* Botón para mostrar/ocultar detalles - cambia el estado local */}
          <button 
            className="btn btn-sm btn-outline-primary" 
            onClick={() => setShowDetails((prev) => !prev)}
          >
            {showDetails ? 'Ocultar' : 'Ver'}
          </button>
          
          {/* Botón para eliminar - llama a la función del padre */}
          <button 
            className="btn btn-sm btn-danger" 
            onClick={() => onDelete(pokemon.id)}
          >
            Eliminar
          </button>
          
          {/* Botón para mover arriba - deshabilitado si ya está primero */}
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => onMoveUp(index)} 
            disabled={index === 0}
          >
            ↑
          </button>
          
          {/* Botón para mover abajo - deshabilitado si ya está último */}
          <button 
            className="btn btn-sm btn-secondary" 
            onClick={() => onMoveDown(index)} 
            disabled={index === total - 1}
          >
            ↓
          </button>
        </div>
      </div>
    </div>
  )
}
