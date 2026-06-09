import { Navigate } from 'react-router-dom'
import LoginCard from '../components/LoginCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function Home() {
  const { isAuthenticated, loading } = useAuth()

  if (!loading && isAuthenticated) {
    return <Navigate to="/bienvenida" replace />
  }

  return (
    <main className="home-screen">
      <section className="home-copy" aria-labelledby="app-title">
        <div className="brand-mark">GE</div>
        <span className="eyebrow">Global Events</span>
        <h1 id="app-title">Produccion internacional de eventos</h1>
        <p>
          Coordinacion, equipos y agenda en un solo panel para operaciones activas.
        </p>
      </section>

      <LoginCard />
    </main>
  )
}

export default Home
