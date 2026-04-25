import { Link } from 'react-router-dom'
import { Product } from '../types/product'
import { useFavorites } from '../hooks/useFavorites'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const favorite = isFavorite(product.id)

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    if (favorite) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', textAlign: 'left' }}>
      <img src={product.image} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '4px' }} />
      <h3 style={{ margin: '10px 0' }}>{product.name}</h3>
      <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>${product.price}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
        <Link to={`/product/${product.id}`} style={{ padding: '8px 16px', background: '#646cff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Ver detalles
        </Link>
        <button onClick={handleFavorite} style={{ padding: '8px', background: favorite ? '#ff6b6b' : '#ddd', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {favorite ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  )
}