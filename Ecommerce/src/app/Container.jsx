import { useState } from 'react'
import Header from './components/Header.jsx'
import Content from './Content.jsx'
import Footer from './components/Footer.jsx'

export default function Container() {
  const [pageType, setPageType] = useState('tv')
  const [cart, setCart] = useState({})

  return (
    <div className="app-layout">
      <Header
        pageType={pageType}
        setPageType={setPageType}
        cart={cart}
        setCart={setCart}
      />
      <div className="app-layout__main center">
        <Content
          pageType={pageType}
          setPageType={setPageType}
          cart={cart}
          setCart={setCart}
        />
      </div>
      <Footer />
    </div>
  )
}
