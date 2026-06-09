import crypto from 'node:crypto'
import cors from 'cors'
import express from 'express'
import { users } from './users.js'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' })
})

app.post('/api/login', (request, response) => {
  const { email, password } = request.body

  const user = users.find(
    (currentUser) =>
      currentUser.email.toLowerCase() === String(email || '').toLowerCase() &&
      currentUser.password === password,
  )

  if (!user) {
    return response.status(401).json({
      message: 'No pudimos iniciar sesion. Revisa los datos e intenta nuevamente.',
    })
  }

  const safeUser = {
    id: user.id,
    nombre: user.nombre,
    email: user.email,
    rol: user.rol,
  }

  return response.json({
    ...safeUser,
    authProvider: 'local',
    token: crypto.randomBytes(32).toString('hex'),
  })
})

app.listen(PORT, () => {
  console.log(`Servidor local disponible en http://localhost:${PORT}`)
})
