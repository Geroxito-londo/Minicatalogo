import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div style={{ padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <h1><Link to="/" style={{ textDecoration: 'none', color: '#333' }}>Mini Catálogo</Link></h1>
        <nav style={{ display: 'flex', gap: '15px' }}>
          <Link to="/">Productos</Link>
          <Link to="/favorites">Favoritos</Link>
          {user ? (
            <>
              <span>Hola, {user.name}</span>
              <button onClick={handleLogout}>Cerrar sesión</button>
            </>
          ) : (
            <Link to="/login">Iniciar sesión</Link>
          )}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}