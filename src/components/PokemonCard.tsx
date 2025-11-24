import { useState } from 'react'

type Pokemon = {
  id: string
  name: string
  image?: string | null
  types?: string[]
  favorite?: boolean
}

type Props = {
  pokemon: Pokemon
  index: number
  total: number
  onDelete: (id: string) => void
  onToggleFav: (id: string) => void
  onMoveUp: (index: number) => void
  onMoveDown: (index: number) => void
}

export default function PokemonCard({ pokemon, index, total, onDelete, onToggleFav, onMoveUp, onMoveDown }: Props) {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="card pokemon-card h-100">
      {pokemon.image && (
        // image at the top when available
        // eslint-disable-next-line jsx-a11y/img-redundant-alt
        <img src={pokemon.image} className="card-img-top" alt={`Imagen de ${pokemon.name}`} />
      )}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title d-flex justify-content-between align-items-center">
          <span className="text-capitalize">{pokemon.name}</span>
          <div>
            <button className={`btn btn-sm ${pokemon.favorite ? 'btn-warning' : 'btn-outline-secondary'}`} onClick={() => onToggleFav(pokemon.id)}>
              {pokemon.favorite ? '★' : '☆'}
            </button>
          </div>
        </h5>

        {pokemon.types && (
          <div className="mb-2">
            {pokemon.types.map((t) => (
              <span key={t} className="badge bg-secondary me-1 text-capitalize">{t}</span>
            ))}
          </div>
        )}

        {showDetails && (
          <div className="card-text mb-2">
            <div>ID: <strong>{pokemon.id}</strong></div>
            <div>Tipos: {pokemon.types?.join(', ') || '—'}</div>
          </div>
        )}

        <div className="mt-auto d-flex gap-2">
          <button className="btn btn-sm btn-outline-primary" onClick={() => setShowDetails((s) => !s)}>
            {showDetails ? 'Ocultar' : 'Ver'}
          </button>
          <button className="btn btn-sm btn-danger" onClick={() => onDelete(pokemon.id)}>
            Eliminar
          </button>
          <button className="btn btn-sm btn-secondary" onClick={() => onMoveUp(index)} disabled={index === 0}>
            ↑
          </button>
          <button className="btn btn-sm btn-secondary" onClick={() => onMoveDown(index)} disabled={index === total - 1}>
            ↓
          </button>
        </div>
      </div>
    </div>
  )
}
