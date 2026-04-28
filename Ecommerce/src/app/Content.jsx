import { products } from '../data/products'
import SideBar from './components/SideBar'
import ProductSort from './components/ProductSort'
import ProductList from './components/ProductList'

const tvProducts = products.filter((p) => p.category === 'tv')

export default function Content({
  pageType,
}) {
  if (pageType === 'cart') {
    return (
      <main className="center">
        <p>Страница корзины Cart.</p>
      </main>
    )
  }

  if (pageType === 'phone' || pageType === 'laptop') {
    return (
      <main className="center ">
        <p>
          {' '}
          {pageType === 'phone' ? 'Phone' : 'Laptop'}
        </p>
      </main>
    )
  }

  return (
    <div className="center">
      <div className="content">
        <SideBar />
        <div className="content__main">
          <ProductSort />
          <ProductList products={tvProducts} />
        </div>
      </div>
    </div>
  )
}
