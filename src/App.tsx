import { useState } from 'react'


export default function App() {
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('') 

 
  const handleLogin = () => {
    
    if (email && password) {
      // Aquí puedes agregar tu lógica de autenticación
      // Por ahora solo guarda el email en localStorage
      localStorage.setItem('userEmail', email)
      window.location.reload()
    } else {
      setError('Completá los campos boludo')
    }
  }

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
      </div>
    </div>
  )
}