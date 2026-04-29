import './ProductSort.scss'

export default function ProductSort({ count, sortOrder, onSortChange }) {
  return (
    <div className="product-sort">
      <p className="product-sort__text">{count} products</p>
      <h2 className="product-sort__title">
        Sort by:{' '}
        <select
          className="product-sort__select"
          name="sort"
          id="sort"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value)}
        >
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </h2>
    </div>
  )
}
