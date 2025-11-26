// Componente de barra de navegación
// Aparece en la parte superior de todas las páginas

type NavbarProps = {
  isDarkMode: boolean
  onToggleTheme: () => void
}

export default function Navbar({ isDarkMode, onToggleTheme }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-4">
      <a className="navbar-brand fw-bold" href="/">
        🎮 Pokédex
      </a>
      
      <div className="navbar-nav ms-auto d-flex flex-row gap-3 align-items-center">
        <a className="nav-link" href="/">
          🏠 Inicio
        </a>
        <a className="nav-link" href="/pokemons">
          ⚡ Pokémons
        </a>
        
        {/* Botón para cambiar el tema */}
        <button
          className="btn btn-outline-light btn-sm rounded-circle"
          onClick={onToggleTheme}
          aria-label={`Cambiar a modo ${isDarkMode ? 'claro' : 'oscuro'}`}
          title={`Cambiar a modo ${isDarkMode ? 'claro' : 'oscuro'}`}
          style={{ width: '40px', height: '40px', padding: '0', fontSize: '1.2rem' }}
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}
