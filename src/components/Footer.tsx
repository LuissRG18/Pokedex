// Componente de pie de página
// Aparece en la parte inferior de todas las páginas
export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-5 py-4 w-100">
      <div className="px-4">
        <div className="d-flex justify-content-between align-items-start flex-wrap gap-4">
          <div>
            <h5 className="mb-3">🎮 Pokédex</h5>
            <p className="text-muted mb-0">
              Explora el mundo Pokémon con información de la PokéAPI
            </p>
          </div>
          
          <div>
            <h6 className="mb-3">Enlaces</h6>
            <div className="d-flex gap-3">
              <a href="/" className="text-white text-decoration-none">
                🏠 Inicio
              </a>
              <a href="/pokemons" className="text-white text-decoration-none">
                ⚡ Pokémons
              </a>
            </div>
          </div>
        </div>
        
        <hr className="my-3 bg-secondary" />
        
        <div className="text-center text">
          <small>© 2025 Pokédex - Datos de PokéAPI</small>
        </div>
      </div>
    </footer>
  )
}
