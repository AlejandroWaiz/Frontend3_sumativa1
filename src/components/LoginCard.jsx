import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

function LoginCard() {
  const { loginLocal, loginGoogle } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleLocalSubmit(event) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await loginLocal(form)
    } catch (currentError) {
      setError(
        currentError.message ||
          'No pudimos iniciar sesion. Revisa los datos e intenta nuevamente.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function handleGoogleLogin() {
    setError('')
    setGoogleLoading(true)

    try {
      await loginGoogle()
    } catch (currentError) {
      setError(currentError.message || 'No pudimos iniciar sesion con Google.')
    } finally {
      setGoogleLoading(false)
    }
  }

  return (
    <section className="login-card" aria-labelledby="login-title">
      <div className="login-card__header">
        <span className="eyebrow">Panel privado</span>
        <h2 id="login-title">Accede a tu panel</h2>
        <p>Usa tus credenciales internas o tu cuenta autorizada.</p>
      </div>

      <form className="login-form" onSubmit={handleLocalSubmit}>
        <label htmlFor="email">Correo</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Contrasena</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {error && <p className="error-message">{error}</p>}

        <button className="button button--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Ingresando...' : 'Ingresar'}
        </button>
      </form>

      <div className="login-divider">
        <span>o</span>
      </div>

      <button
        className="button button--google"
        type="button"
        onClick={handleGoogleLogin}
        disabled={googleLoading}
      >
        {googleLoading ? 'Conectando...' : 'Continuar con Google'}
      </button>
    </section>
  )
}

export default LoginCard
