import { useParams, useNavigate } from 'react-router-dom'
import products from '../data/products'

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = products.find(p => p.id === Number(id))

  if (!product) {
    return <h2>Product not found</h2>
  }

  return (
    <div className="card">
      <h2>{product.name}</h2>
      <p>Price: ${product.price}</p>
      <p>{product.description}</p>
      <button className="button" onClick={() => navigate(-1)}>
        Back
      </button>
    </div>
  )
}

export default ProductDetails