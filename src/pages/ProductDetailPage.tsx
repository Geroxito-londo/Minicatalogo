import { useParams, Link } from 'react-router-dom'
import { Product } from '../types/product'
import { useFavorites } from '../hooks/useFavorites'

const mockProducts: Product[] = [
  { id: 1, name: 'Camiseta Básica', price: 19.99, description: 'Camiseta de algodón suave', image: 'https://picsum.photos/seed/1/300/300' },
  { id: 2, name: 'Pantalón Jeans', price: 49.99, description: 'Pantalón vaquero clásico', image: 'https://picsum.photos/seed/2/300/300' },
  { id: 3, name: 'Zapatillas Sport', price: 79.99, description: 'Zapatillas cómodas para diario', image: 'https://picsum.photos/seed/3/300/300' },
  { id: 4, name: 'Chaqueta de Cuero', price: 129.99, description: 'Chaqueta de cuero genuino', image: 'https://picsum.photos/seed/4/300/300' },
  { id: 5, name: 'Gorra Urbana', price: 14.99, description: 'Gorra de tela transpirable', image: 'https://picsum.photos/seed/5/300/300' },
  { id: 6, name: 'Mochila Vintage', price: 39.99, description: 'Mochila estilo retro', image: 'https://picsum.photos/seed/6/300/300' },
]

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = mockProducts.find(p => p.id === Number(id))
  const { addFavorite, removeFavorite, isFavorite } = useFavorites()
  const favorite = product ? isFavorite(product.id) : false

  if (!product) {
    return <div>Producto no encontrado</div>
  }

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(product.id)
    } else {
      addFavorite(product)
    }
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/">← Volver a productos</Link>
      <div style={{ marginTop: '20px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <img src={product.image} alt={product.name} style={{ maxWidth: '400px', width: '100%', borderRadius: '8px' }} />
        <div style={{ flex: 1 }}>
          <h2>{product.name}</h2>
          <p style={{ fontSize: '2em', fontWeight: 'bold' }}>${product.price}</p>
          <p>{product.description}</p>
          <button onClick={handleFavorite} style={{ padding: '10px 20px', background: favorite ? '#ff6b6b' : '#646cff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>
            {favorite ? '❤️ Quitar de favoritos' : '🤍 Agregar a favoritos'}
          </button>
        </div>
      </div>
    </div>
  )
}