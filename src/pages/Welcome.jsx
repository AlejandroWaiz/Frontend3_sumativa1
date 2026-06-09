import EventPreview from '../components/EventPreview.jsx'
import { useAuth } from '../context/AuthContext.jsx'

function Welcome() {
  const { user, authType, logout } = useAuth()
  const accessLabel = authType === 'local' ? 'Local' : 'Google'

  return (
    <main className="dashboard-screen">
      <header className="dashboard-header">
        <div>
          <span className="eyebrow">Global Events</span>
          <h1>Hola, {user?.nombre}</h1>
        </div>
        <button className="button button--ghost" type="button" onClick={logout}>
          Cerrar sesion
        </button>
      </header>

      <section className="profile-panel" aria-label="Datos de usuario">
        <div>
          <span>Email</span>
          <strong>{user?.email}</strong>
        </div>
        <div>
          <span>Tipo de acceso</span>
          <strong>{accessLabel}</strong>
        </div>
        {user?.rol && (
          <div>
            <span>Rol</span>
            <strong>{user.rol}</strong>
          </div>
        )}
      </section>

      <EventPreview />
    </main>
  )
}

export default Welcome
