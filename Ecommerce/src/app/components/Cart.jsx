import { products } from '../../data/products'
import './cart.scss'

function formatUsd(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n)
}

const productById = new Map(products.map((p) => [p.id, p]))

export default function Cart({ cart = {}, setCart, setPageType }) {
  const lineItems = Object.entries(cart)
    .map(([idStr, qty]) => {
      const id = Number(idStr)
      const q = Number(qty) || 0
      if (q <= 0) return null
      const product = productById.get(id)
      if (!product) return null
      return { product, qty: q, id }
    })
    .filter(Boolean)

  const subtotal = lineItems.reduce(
    (s, { product, qty }) => s + product.price * qty,
    0,
  )
  const tax = Math.round(subtotal * 0.08 * 100) / 100
  const total = Math.round((subtotal + tax) * 100) / 100

  const increment = (productId) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }))
  }

  const decrement = (productId) => {
    setCart((prev) => {
      const next = { ...prev }
      const cur = next[productId] ?? 0
      if (cur <= 1) {
        delete next[productId]
        return next
      }
      next[productId] = cur - 1
      return next
    })
  }

  const removeLine = (productId) => {
    setCart((prev) => {
      const next = { ...prev }
      delete next[productId]
      return next
    })
  }

  if (lineItems.length === 0) {
    return (
      <main className="cart">
        <div className="cart__container">
          <p className="cart__empty-message">Your cart is empty</p>
          <button
            type="button"
            className="cart__continue"
            onClick={() => setPageType('tv')}
          >
            Continue Shopping
          </button>
        </div>
      </main>
    )
  }

  const thumb = (product) =>
    product.images?.[0] ? (
      <img src={product.images[0]} alt="" />
    ) : null

  return (
    <main className="cart">
      <div className="cart__container cart__container--filled">
        <h2 className="cart__title">Shopping Cart</h2>

        <div className="cart__layout">
          <ul className="cart__lines" aria-label="Items in cart">
            {lineItems.map(({ product, qty, id }) => (
              <li key={id} className="cart__line">
                <div className="cart__line-container">
                <div className="cart__line-thumb">{thumb(product)}</div>
                <div className="cart__line-info">
                  <span className="cart__line-brand">{product.make}</span>
                  <span className="cart__line-model">{product.model}</span>
                  <div className="cart__line-qty" role="group" aria-label="Quantity">
                  <button
                    className="cart__line-qty-btn"
                    type="button"
                    onClick={() => decrement(id)}
                    aria-label="Decrease quantity"
                  >
                    <svg width="11" height="2" viewBox="0 0 11 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.666504 0.666992H9.99984" stroke="#030213" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                  <span>{qty}</span>
                  <button
                    className="cart__line-qty-btn-2"
                    type="button"
                    onClick={() => increment(id)}
                    aria-label="Increase quantity"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3.3335 8H12.6668" stroke="white" stroke-width="1.33333" stroke-linecap="round"   stroke-linejoin="round"/>
                    <path d="M8 3.33301V12.6663" stroke="white" stroke-width="1.33333" stroke-linecap="round"        stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>
                </div>
                </div>
                
                <div className="cart__line-total">
                <button
                  type="button"
                  className="cart__line-remove"
                  onClick={() => removeLine(id)}
                  aria-label="Remove item from cart"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 4H14" stroke="#D4183D" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M12.6668 4V13.3333C12.6668 14 12.0002 14.6667 11.3335 14.6667H4.66683C4.00016 14.6667 3.3335 14 3.3335 13.3333V4" stroke="#D4183D" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M5.3335 3.99967V2.66634C5.3335 1.99967 6.00016 1.33301 6.66683 1.33301H9.3335C10.0002 1.33301 10.6668 1.99967 10.6668 2.66634V3.99967" stroke="#D4183D" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M6.6665 7.33301V11.333" stroke="#D4183D" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M9.3335 7.33301V11.333" stroke="#D4183D" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                </button>
                <div className="cart__line-total-price">{formatUsd(product.price * qty)}</div>
                </div>
                
              </li>
            ))}
          </ul>

          <aside className="cart__summary" aria-labelledby="cart-summary-title">
            <h3 id="cart-summary-title">Order Summary</h3>
            <dl className="cart__summary-rows">
              <div>
                <dt>Subtotal</dt>
                <dd>{formatUsd(subtotal)}</dd>
              </div>
              <div>
                <dt>Tax (8%)</dt>
                <dd>{formatUsd(tax)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd className="cart__summary-note">Calculated at checkout</dd>
              </div>
              <div className="cart__summary-total-row">
                <dt>Total</dt>
                <dd>{formatUsd(total)}</dd>
              </div>
            </dl>
            <button type="button" className="cart__checkout">
              Proceed to Checkout
            </button>
            <button
              type="button"
              className="cart__back-shopping"
              onClick={() => setPageType('tv')}
            >
              Continue Shopping
            </button>
          </aside>
        </div>
      </div>
    </main>
  )
}
