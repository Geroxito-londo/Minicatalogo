import { Link } from 'react-router-dom'
import { useFavorites } from '../hooks/useFavorites'

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavorites()

  if (favorites.length === 0) {
    return (
      <div>
        <h2>Mis favoritos</h2>
        <p>No tienes productos en favoritos.</p>
        <Link to="/">Ver productos</Link>
      </div>
    )
  }

  return (
    <div>
      <h2>Mis favoritos</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {favorites.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} />
            <h3 style={{ margin: '10px 0' }}>{product.name}</h3>
            <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>${product.price}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
              <Link to={`/product/${product.id}`} style={{ padding: '8px 16px', background: '#646cff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
                Ver detalles
              </Link>
              <button onClick={() => removeFavorite(product.id)} style={{ padding: '8px', background: '#ff6b6b', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}