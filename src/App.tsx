import './App.css'
import { ThemeProvider } from './context/ThemeContext'
import PokemonBoard from './components/PokemonBoard'
import ThemeToggle from './components/ThemeToggle'

function AppContent() {
  return (
    <>
      <div className="header-container">
        <h1>Pokédex</h1>
        <ThemeToggle />
      </div>

      <main>
        <PokemonBoard />
      </main>
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
