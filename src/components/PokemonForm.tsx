import { useState } from 'react'
import type { FormEvent } from 'react'

type Props = {
  onAdd: (name: string) => void
}

export default function PokemonForm({ onAdd }: Props) {
  const [text, setText] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const name = text.trim()
    if (!name) return
    onAdd(name)
    setText('')
  }

  return (
    <form onSubmit={handleSubmit} className="pokemon-form">
      <div className="input-group mb-3">
        <input
          className="form-control"
          placeholder="Nombre del Pokémon"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">
          Agregar
        </button>
      </div>
    </form>
  )
}
