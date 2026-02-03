import { Link } from 'react-router-dom'
import products from '../data/products'

function ProductsList() {
  return (
    <div className="grid">
      {products.map(product => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <p>Price: ${product.price}</p>
          <Link to={`${product.id}`}>View Details</Link>
        </div>
      ))}
    </div>
  )
}

export default ProductsList