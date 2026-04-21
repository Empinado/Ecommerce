import './ProductSort.scss'

export default function ProductSort() {
    return (
      <div className="product-sort">
        <p className="product-sort__text">8 products</p>
        <h2 className="product-sort__title">Sort by: <select className="product-sort__select" name="sort" id="sort">
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select></h2>
      </div>
    );
  }