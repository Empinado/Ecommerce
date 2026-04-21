import './ProductCard.scss'
import Button from './Button'
export default function ProductCard({ product }) {
  if (!product) return null

  const imageUrl = product.images?.[0]

  return (
    <article className="product-card">
      <div className="product-card__heart">
      <img  src="src/assets/svg/heart.svg" alt="heart" />

      </div>
      {product.isSpecialOffer ? <span className="product-card__special-offer">Special Offer</span> : null}
      {imageUrl ? <img className="product-card__image" src={imageUrl} alt="product image" /> : null}
      <div className="product-card__swipe"><img src="src/assets/svg/swip.svg" alt="swipe" /></div>
      <div className="product-card__content">
      <p className="product-card__make">{product.make}</p>
      <h3 className="product-card__model">{product.model}</h3>
      <p className="product-card__price">
        $
        {product.price.toLocaleString('en-US')}
      </p>
      <Button children="Add to Cart" onClick={() => console.log('Add to Cart')} />
      </div>
     
    </article>
  )
}
