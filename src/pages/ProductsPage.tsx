import { useState, useEffect } from 'react'
import { Product } from '../types/product'
import ProductCard from '../components/ProductCard'

const mockProducts: Product[] = [
  { id: 1, name: 'Camiseta Básica', price: 19.99, description: 'Camiseta de algodón suave', image: 'https://picsum.photos/seed/1/300/300' },
  { id: 2, name: 'Pantalón Jeans', price: 49.99, description: 'Pantalón vaquero clásico', image: 'https://picsum.photos/seed/2/300/300' },
  { id: 3, name: 'Zapatillas Sport', price: 79.99, description: 'Zapatillas cómodas para diario', image: 'https://picsum.photos/seed/3/300/300' },
  { id: 4, name: 'Chaqueta de Cuero', price: 129.99, description: 'Chaqueta de cuero genuino', image: 'https://picsum.photos/seed/4/300/300' },
  { id: 5, name: 'Gorra Urbana', price: 14.99, description: 'Gorra de tela transpirable', image: 'https://picsum.photos/seed/5/300/300' },
  { id: 6, name: 'Mochila Vintage', price: 39.99, description: 'Mochila estilo retro', image: 'https://picsum.photos/seed/6/300/300' },
]

export default function ProductsPage() {
  const [products] = useState<Product[]>(mockProducts)

  return (
    <div>
      <h2>Productos</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}