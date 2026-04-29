import { products } from '../data/products'
import SideBar from './components/SideBar'
import ProductSort from './components/ProductSort'
import ProductList from './components/ProductList'

const tvProducts = products.filter((product) => product.category === 'tv')
const phoneProducts = products.filter((product) => product.category === 'phone')
const laptopProducts = products.filter((product) => product.category === 'laptop')


export default function Content({
  pageType,
}) {
  if (pageType === 'cart') {
    return (
      <main className="center">
        <div className='cart-container'>
        <h2 className="cart-title">Shopping cart</h2>
        <div className='cart-content'>
          <div className='cart-content-list'>
            <div className='cart-content-list-item'></div>
          </div>
          <div className='cart-content-total'></div>
        </div>
        </div>

      </main>
    )
  }

  return (
    <div className="center">
      <div className="content">
        <SideBar />
        <div className="content__main">
          <ProductSort />
          <ProductList products={pageType === 'tv' ? tvProducts : pageType === 'phone' ? phoneProducts : laptopProducts} />
        </div>
      </div>
    </div>
  )
}
