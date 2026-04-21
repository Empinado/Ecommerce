import { products } from '../../data/products'
import Header from '../components/Header'
import SideBar from '../components/SideBar'
import ProductSort from '../components/ProductSort'
import ProductList from '../components/ProductList'
import Footer from '../components/Footer'

const tvProducts = products.filter((p) => p.category === 'tv')

export default function Home() {
  return (
    <div>
      <Header />
    <div className="center">
      <div className="content">
      <SideBar />
      <div className="content__main">
      <ProductSort />
      <ProductList products={tvProducts} />
      </div>
    </div>
    </div>
    <Footer />
    </div>
  )
}