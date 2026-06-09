import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Welcome from './pages/Welcome.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/bienvenida"
        element={
          <ProtectedRoute>
            <Welcome />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
