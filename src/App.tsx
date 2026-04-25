import { useState } from 'react'

// Esto es un login medio torcido - no valida nada bien
export default function App() {
  // Estados medio desprolijos
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [logueado, setLogueado] = useState(false) // false = no logueado
  const [error, setError] = useState('') // mensaje de error

  // Función medio cualquiera
  const handleLogin = () => {
    // No valida un carajo, acepta cualquier cosa
    if (email && password) {
      setLogueado(true)
      setError('')
    } else {
      setError('Completá los campos boludo')
    }
  }

  // Logout también medio any
  const handleLogout = () => {
    setLogueado(false)
    setEmail('')
    setPassword('')
  }

  // Si está logueado, muestra esto medio desprolijo
  if (logueado) {
    return (
      <div style={{
        background: '#1a1a2e',
        minHeight: '100vh',
        padding: '50px',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1 style={{ color: 'white', textShadow: '2px 2px black' }}>
          BIENVENIDO {email.toUpperCase()}!!!
        </h1>
        <button
          onClick={handleLogout}
          style={{
            background: '#e94560',
            border: 'none',
            padding: '15px 30px',
            fontSize: '20px',
            cursor: 'pointer',
            marginTop: '20px',
            color: '#fff'
          }}
        >
          SALIR
        </button>
      </div>
    )
  }

  // Si no está logueado, muestra el login medio trucho
  return (
    <div style={{
      background: '#16213e',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: '#0f3460',
        border: '2px solid #e94560',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 0 20px rgba(233, 69, 96, 0.3)'
      }}>
        <h2 style={{ color: '#e94560', textAlign: 'center' }}>INICIAR SESIÓN</h2>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: '#fff', fontWeight: 'bold' }}>EMAIL:</label>
          <br />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="escribí tu mail"
            style={{
              border: '2px solid #e94560',
              padding: '10px',
              width: '200px',
              background: '#1a1a2e',
              color: '#fff'
            }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ color: '#fff', fontWeight: 'bold' }}>CONTRASEÑA:</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="tu clave"
            style={{
              border: '2px solid #e94560',
              padding: '10px',
              width: '200px',
              background: '#1a1a2e',
              color: '#fff'
            }}
          />
        </div>

        {error && (
          <p style={{ color: '#e94560', background: '#1a1a2e', padding: '10px' }}>
            ⚠️ {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{
            width: '100%',
            padding: '15px',
            background: '#e94560',
            color: 'white',
            border: 'none',
            fontSize: '18px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          ENTRAR
        </button>

        <p style={{ fontSize: '12px', textAlign: 'center', marginTop: '20px', color: '#fff' }}>
          ¿No tenés cuenta? <a href="#" style={{ color: '#e94560' }}>Hace click acá</a>
        </p>
      </div>
    </div>
  )
}