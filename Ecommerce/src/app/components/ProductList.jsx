import { useEffect, useMemo, useState } from 'react'
import ProductCard from './ProductCard'
import './ProductList.scss'

const PAGE_SIZE = 12

export default function ProductList({ products = [] }) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE))

  useEffect(() => {
    setCurrentPage(1)
  }, [products.length])

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages))
  }, [totalPages])

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE
    const end = start + PAGE_SIZE
    return products.slice(start, end)
  }, [products, currentPage])

  const pageNumbers = useMemo(
    () => Array.from({ length: totalPages }, (_, index) => index + 1),
    [totalPages],
  )

  return (
    <>
      <ul className="product-list">
        {paginatedProducts.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
      <div className="product-list__pagination">
        <button className="product-list__pagination-button"
          type="button"
          onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        {pageNumbers.map((page) => (
          <button className={`product-list__pagination-button-number ${page === currentPage ? 'product-list__pagination-button-number--active' : ''}`}
            key={page}
            type="button"
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
        <button className="product-list__pagination-button"
          type="button"
          onClick={() =>
            setCurrentPage((page) => Math.min(totalPages, page + 1))
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </>
  )
}
