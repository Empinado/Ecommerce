import { useState, useMemo, useEffect } from 'react'
import { products } from '../../data/products'
import SideBar from './SideBar'
import Filter from './Filter'
import ProductSort from './ProductSort'
import ProductList from './ProductList'

export default function CategoryListing({ category, cart, setCart }) {
  const baseProducts = useMemo(
    () => products.filter((p) => p.category === category),
    [category],
  )

  const brands = useMemo(() => {
    const set = new Set(baseProducts.map((p) => p.brand))
    return [...set].sort()
  }, [baseProducts])

  const [draftBrand, setDraftBrand] = useState('')
  const [draftMin, setDraftMin] = useState('')
  const [draftMax, setDraftMax] = useState('5000')

  const [appliedBrand, setAppliedBrand] = useState('')
  const [appliedMin, setAppliedMin] = useState(null)
  const [appliedMax, setAppliedMax] = useState(5000)

  const [sortOrder, setSortOrder] = useState('price-asc')

  useEffect(() => {
    setDraftBrand('')
    setDraftMin('')
    setDraftMax('5000')
    setAppliedBrand('')
    setAppliedMin(null)
    setAppliedMax(5000)
    setSortOrder('price-asc')
  }, [category])

  const handleApplyFilters = () => {
    setAppliedBrand(draftBrand)
    const minParsed = draftMin === '' ? null : Number(draftMin)
    setAppliedMin(Number.isFinite(minParsed) ? minParsed : null)
    const maxParsed = draftMax === '' ? 5000 : Number(draftMax)
    setAppliedMax(Number.isFinite(maxParsed) ? maxParsed : 5000)
  }

  const filteredProducts = useMemo(() => {
    return baseProducts.filter((p) => {
      if (appliedBrand && p.brand !== appliedBrand) return false
      if (appliedMin != null && p.price < appliedMin) return false
      if (p.price > appliedMax) return false
      return true
    })
  }, [baseProducts, appliedBrand, appliedMin, appliedMax])

  const sortedProducts = useMemo(() => {
    const arr = [...filteredProducts]
    arr.sort((a, b) =>
      sortOrder === 'price-asc' ? a.price - b.price : b.price - a.price,
    )
    return arr
  }, [filteredProducts, sortOrder])

  return (
    <div className="content">
      <SideBar
        filter={
          <Filter
            brands={brands}
            draftBrand={draftBrand}
            onDraftBrandChange={setDraftBrand}
            draftMin={draftMin}
            onDraftMinChange={setDraftMin}
            draftMax={draftMax}
            onDraftMaxChange={setDraftMax}
            onApplyFilters={handleApplyFilters}
          />
        }
      />
      <div className="content__main">
        <ProductSort
          count={sortedProducts.length}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />
        <ProductList
          products={sortedProducts}
          cart={cart}
          setCart={setCart}
        />
      </div>
    </div>
  )
}
