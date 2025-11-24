import { useEffect, useState } from 'react'
import PokemonForm from './PokemonForm'
import PokemonCard from './PokemonCard'

type Pokemon = {
  id: string
  name: string
  image?: string | null
  types?: string[]
  favorite?: boolean
}

export default function PokemonBoard() {
  const [items, setItems] = useState<Pokemon[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // load a list of pokemons from the public PokeAPI
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const limit = 30
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`)
        if (!res.ok) throw new Error('Error al obtener lista')
        const data = await res.json()
        const details = await Promise.all(
          data.results.map(async (r: any) => {
            const dres = await fetch(r.url)
            const dd = await dres.json()
            const image = dd.sprites?.other?.['official-artwork']?.front_default || dd.sprites?.front_default || null
            const types = (dd.types || []).map((t: any) => t.type.name)
            return {
              id: dd.id.toString(),
              name: dd.name,
              image,
              types,
            } as Pokemon
          }),
        )
        setItems(details)
      } catch (err: any) {
        setError(err?.message || 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  function addPokemon(name: string) {
    // optimistic add as placeholder, then try to enrich with API data
    const tempId = cryptoRandomId()
    const newItem: Pokemon = { id: tempId, name }
    setItems((prev) => [newItem, ...prev])

    ;(async () => {
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name.toLowerCase())}`)
        if (!res.ok) return
        const dd = await res.json()
        const image = dd.sprites?.other?.['official-artwork']?.front_default || dd.sprites?.front_default || null
        const types = (dd.types || []).map((t: any) => t.type.name)
        setItems((prev) => prev.map((p) => (p.id === tempId ? { id: dd.id.toString(), name: dd.name, image, types } : p)))
      } catch (err) {
        // keep the optimistic entry if fetch fails
        console.warn('No se pudo obtener datos adicionales para', name, err)
      }
    })()
  }

  function deletePokemon(id: string) {
    setItems((prev) => prev.filter((p) => p.id !== id))
  }

  function toggleFav(id: string) {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p)))
  }

  function moveUp(index: number) {
    if (index <= 0) return
    setItems((prev) => {
      const a = [...prev]
      const tmp = a[index - 1]
      a[index - 1] = a[index]
      a[index] = tmp
      return a
    })
  }

  function moveDown(index: number) {
    setItems((prev) => {
      if (index >= prev.length - 1) return prev
      const a = [...prev]
      const tmp = a[index + 1]
      a[index + 1] = a[index]
      a[index] = tmp
      return a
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

      <div className="row row-cols-1 row-cols-md-2 g-3">
        {items.map((p, i) => (
          <div className="col" key={p.id}>
            <PokemonCard
              pokemon={p}
              index={i}
              total={items.length}
              onDelete={deletePokemon}
              onToggleFav={toggleFav}
              onMoveUp={moveUp}
              onMoveDown={moveDown}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

function cryptoRandomId() {
  try {
    return (crypto as any).randomUUID()
  } catch {
    return Math.random().toString(36).slice(2, 9)
  }
}
