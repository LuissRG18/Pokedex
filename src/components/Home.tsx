// Componente de página de inicio
// Presenta la aplicación Pokédex
export default function Home() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8 text-center">
          {/* Título principal */}
          <h1 className="display-3 fw-bold mb-4">
            🎮 Bienvenido a la Pokédex
          </h1>
          
          {/* Descripción */}
          <p className="lead text mb-5">
            Explora el fascinante mundo Pokémon con nuestra aplicación interactiva.
            Descubre información detallada de cientos de pokémons, sus tipos, habilidades y mucho más.
          </p>
          
          {/* Características */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="display-6 mb-3">⚡</div>
                  <h5 className="card-title">Más de 300 Pokémons</h5>
                  <p className="card-text text-muted">
                    Accede a información de cientos de pokémons con datos actualizados
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="display-6 mb-3">🔍</div>
                  <h5 className="card-title">Búsqueda Fácil</h5>
                  <p className="card-text text-muted">
                    Encuentra rápidamente cualquier pokémon por su nombre
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <div className="display-6 mb-3">⭐</div>
                  <h5 className="card-title">Favoritos</h5>
                  <p className="card-text text-muted">
                    Marca tus pokémons favoritos y organiza tu colección
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Botón de acción */}
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            <a href="/pokemons" className="btn btn-primary btn-lg px-5 py-3">
              Ver todos los Pokémons →
            </a>
          </div>
          
          {/* Información adicional */}
          <div className="mt-5 p-4 bg-light rounded">
            <p className="mb-0 text-muted">
              <small>
                💡 <strong>Datos en tiempo real:</strong> Toda la información proviene directamente de la 
                <a href="https://pokeapi.co/" target="_blank" rel="noopener noreferrer" className="text-decoration-none"> PokéAPI</a>
              </small>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
