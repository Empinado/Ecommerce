import './ProductCard.scss'
import Button from './Button'
import { useState } from 'react'

export default function ProductCard({ product, cart = {}, setCart }) {
  const images = product?.images ?? []
  const hasMultipleImages = images.length > 1
  const [imageIndex, setImageIndex] = useState(0)
  const currentSrc = images[imageIndex] ?? images[0]
  const [isFavorite, setIsFavorite] = useState(false)

  const productId = product?.id
  const inCart = productId != null ? cart[productId] ?? 0 : 0

  const goPrev = () => {
    setImageIndex((i) => (i - 1 + images.length) % images.length)
  }
  const goNext = () => {
    setImageIndex((i) => (i + 1) % images.length)
  }

  const addFirst = () => {
    if (!product) return
    setCart((prev) => ({ ...prev, [product.id]: 1 }))
  }

  const increment = () => {
    if (!product) return
    setCart((prev) => ({
      ...prev,
      [product.id]: (prev[product.id] ?? 0) + 1,
    }))
  }

  const decrement = () => {
    if (!product) return
    setCart((prev) => {
      const next = { ...prev }
      const current = next[product.id] ?? 0
      if (current <= 1) {
        delete next[product.id]
        return next
      }
      next[product.id] = current - 1
      return next
    })
  }

  if (!product) {
    return null
  }

  return (
    <article className="product-card">
      <div className="product-card__media">
        <button
          type="button"
          className={`product-card__heart ${isFavorite ? 'product-card__heart--favorite' : ''}`}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <svg
            className={`product-card__heart-icon ${isFavorite ? 'product-card__heart-icon--favorite' : ''}`}
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M12.6666 9.33333C13.6599 8.36 14.6666 7.19333 14.6666 5.66667C14.6666 4.69421 14.2803 3.76158 13.5926 3.07394C12.905 2.38631 11.9724 2 10.9999 2C9.82659 2 8.99992 2.33333 7.99992 3.33333C6.99992 2.33333 6.17325 2 4.99992 2C4.02746 2 3.09483 2.38631 2.40719 3.07394C1.71956 3.76158 1.33325 4.69421 1.33325 5.66667C1.33325 7.2 2.33325 8.36667 3.33325 9.33333L7.99992 14L12.6666 9.33333Z"
              strokeWidth="1.33333"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {product.isSpecialOffer ? (
          <span className="product-card__special-offer">Special Offer</span>
        ) : null}

        {currentSrc ? (
          <img
            key={imageIndex}
            className="product-card__image"
            src={currentSrc}
            alt=""
          />
        ) : null}

        {hasMultipleImages ? (
          <>
            <div className="product-card__arrows">
              <button
                type="button"
                className="product-card__arrow product-card__arrow--prev"
                onClick={goPrev}
                aria-label="previous photo"
              >
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M5.83325 10.8333L0.833252 5.83334L5.83325 0.833336"
                    stroke="#0A0A0A"
                    strokeWidth="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="product-card__arrow product-card__arrow--next"
                onClick={goNext}
                aria-label="next photo"
              >
                <svg width="7" height="12" viewBox="0 0 7 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M0.833252 10.8333L5.83325 5.83334L0.833252 0.833336"
                    stroke="#0A0A0A"
                    strokeWidth="1.66667"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <div
              className="product-card__photo-dots"
              role="tablist"
              aria-label="image slides"
            >
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === imageIndex}
                  aria-label={`Фото ${i + 1} из ${images.length}`}
                  className={
                    i === imageIndex
                      ? 'product-card__dot product-card__dot--active'
                      : 'product-card__dot'
                  }
                  onClick={() => setImageIndex(i)}
                />
              ))}
            </div>
          </>
        ) : null}
      </div>
      <div className="product-card__content">
        <p className="product-card__make">{product.make}</p>
        <h3 className="product-card__model">{product.model}</h3>
        <p className="product-card__price">${product.price.toLocaleString('en-US')}</p>
        {inCart === 0 ? (
          <Button onClick={addFirst}>Add to Cart</Button>
        ) : (
          <div className="product-card__cart">
            <button
              type="button"
              className="product-card__cart-btn"
              onClick={decrement}
              aria-label="Remove one from cart"
            >
              <svg width="11" height="2" viewBox="0 0 11 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M0.666504 0.666687H9.99984"
                  stroke="#030213"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className="product-card__cart-count">{inCart} in cart</span>
            <button
              type="button"
              className="product-card__cart-btn product-card__cart-btn-2"
              onClick={increment}
              aria-label="Add one more"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M3.3335 8H12.6668"
                  stroke="white"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M8 3.33331V12.6666"
                  stroke="white"
                  strokeWidth="1.33333"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
