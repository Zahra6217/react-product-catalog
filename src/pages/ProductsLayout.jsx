import { Outlet } from 'react-router-dom'

function ProductsLayout() {
  return (
    <div className="container">
      <h1>Products</h1>
      <Outlet />
    </div>
  )
}

export default ProductsLayout