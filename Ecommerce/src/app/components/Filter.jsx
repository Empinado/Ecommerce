import './Filter.scss'
import { products } from '../../data/products'
import Button from './Button'

const brands = [...new Set(products.map((product)=>product.brand))];

export default function Filter() {
  return (
    <div className="filter">
      <div className="filter__item">
      <h2 className="filter__title">Filters</h2>
          <label className="filter__label">Brand</label>
              <select className="filter__select">
                {brands.map((brand)=>
                    (<option key={brand} value={brand}>{brand}</option>))}
              </select>
      </div>
      <div className="filter__item">
          <label className="filter__label">Price Range</label>
          <div className="filter__price-range">
            <input type="number" className="filter__price-range-input" placeholder='0'/>
            <input type="number" className="filter__price-range-input" placeholder='5000'/>
          </div>
      </div>

      <Button onClick={() => console.log('Apply Filters')}>Apply Filters</Button>
        
    </div>
  );
}