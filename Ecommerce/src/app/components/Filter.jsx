import './Filter.scss'
import Button from './Button'

export default function Filter({
  brands,
  draftBrand,
  onDraftBrandChange,
  draftMin,
  onDraftMinChange,
  draftMax,
  onDraftMaxChange,
  onApplyFilters,
}) {
  return (
    <div className="filter">
      <div className="filter__item">
        <h2 className="filter__title">Filters</h2>
        <label className="filter__label">Brand</label>
        <select
          className="filter__select"
          value={draftBrand}
          onChange={(e) => onDraftBrandChange(e.target.value)}
        >
          <option value="">All brands</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>
      <div className="filter__item">
        <label className="filter__label">Price Range</label>
        <div className="filter__price-range">
          <input
            type="number"
            className="filter__price-range-input"
            placeholder="Min"
            value={draftMin}
            onChange={(e) => onDraftMinChange(e.target.value)}
          />
          <input
            type="number"
            className="filter__price-range-input"
            placeholder="Max"
            value={draftMax}
            onChange={(e) => onDraftMaxChange(e.target.value)}
          />
        </div>
      </div>

      <Button onClick={onApplyFilters}>Apply Filters</Button>
    </div>
  )
}
