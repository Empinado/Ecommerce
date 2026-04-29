import Cart from './components/Cart'
import CategoryListing from './components/CategoryListing'

export default function Content({ pageType, setPageType, cart, setCart }) {
  if (pageType === 'cart') {
    return (
      <Cart cart={cart} setCart={setCart} setPageType={setPageType} />
    )
  }

  return (
    <CategoryListing
      category={pageType}
      cart={cart}
      setCart={setCart}
    />
  )
}
