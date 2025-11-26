import { useState } from 'react'
import type { FormEvent } from 'react'

// Definimos las propiedades que recibe este componente
type Props = {
  onAdd: (name: string) => void  // Función para añadir un pokémon (viene del padre)
}

// Componente de formulario para añadir pokémons
export default function PokemonForm({ onAdd }: Props) {
  // Estado local: guarda el texto que el usuario escribe en el input
  const [text, setText] = useState('')

  // Función que se ejecuta al enviar el formulario
  function handleSubmit(e: FormEvent) {
    e.preventDefault()  // Evita que la página se recargue al enviar el formulario
    
    const name = text.trim()  // Eliminamos espacios en blanco al inicio/final
    if (!name) return  // Si está vacío, no hacemos nada
    
    onAdd(name)  // Llamamos a la función del padre para añadir el pokémon
    setText('')  // Limpiamos el input después de añadir
  }

  return (
    <form onSubmit={handleSubmit} className="pokemon-form">
      <div className="input-group mb-3">
        {/* Input controlado: su valor está ligado al estado 'text' */}
        <input
          className="form-control"
          placeholder="Nombre del Pokémon"
          value={text}
          onChange={(e) => setText(e.target.value)}  // Actualiza el estado cada vez que el usuario escribe
        />
        
        {/* Botón de envío */}
        <button className="btn btn-primary" type="submit">
          Agregar
        </button>
      </div>
    </form>
  )
}
