import ProductCard from './ProductCard'
import './ProductList.scss'

export default function ProductList({
  products = [],
  cart = {},
  setCart,
}) {
  return (
    <ul className="product-list">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} cart={cart} setCart={setCart} />
        </li>
      ))}
    </ul>
  )
}
