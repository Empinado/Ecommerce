import { products } from '../data/products'
import SideBar from './components/SideBar'
import ProductSort from './components/ProductSort'
import ProductList from './components/ProductList'
import Cart from './components/Cart'

const tvProducts = products.filter((product) => product.category === 'tv')
const phoneProducts = products.filter((product) => product.category === 'phone')
const laptopProducts = products.filter((product) => product.category === 'laptop')


export default function Content({ pageType, setPageType, cart, setCart }) {
  if (pageType === 'cart') {
    return (
      <Cart cart={cart} setCart={setCart} setPageType={setPageType} />
    )
  }

  const listingProducts =
    pageType === 'tv'
      ? tvProducts
      : pageType === 'phone'
        ? phoneProducts
        : laptopProducts

  return (
    <div className="content">
      <SideBar />
      <div className="content__main">
        <ProductSort />
        <ProductList products={listingProducts} cart={cart} setCart={setCart} />
      </div>
    </div>
  )
}
