import { useEffect, useState } from 'react'
import './Header.scss'

const navItems = [
  { id: 1, name: 'TV', page: 'tv' },
  { id: 2, name: 'Phones', page: 'phone' },
  { id: 3, name: 'Laptop', page: 'laptop' },
]
const cartIcon = 'src/assets/svg/cart.svg'
const profileIcon = 'src/assets/svg/profile.svg'

function cartItemsCount(cart) {
  if (!cart || typeof cart !== 'object') return 0
  return Object.values(cart).reduce((sum, n) => sum + (Number(n) || 0), 0)
}

export default function Header({ pageType, setPageType, cart, setCart: _setCart }) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const badgeCount = cartItemsCount(cart)

  return (
    <header className={`header${isScrolled ? ' scrolled' : ''}`}>
      <div className="header__container center">
      <a
            className="header__logo"
            href="/"
            onClick={(e) => {
              e.preventDefault()
              setPageType('tv')
            }}
          >
            TechStore
          </a>
        <div className={`header__left ${pageType === 'cart' ? 'hidden' : ''}`}
        >
          <nav className="header__nav">
            <ul className="header__nav-list">
              {navItems.map((item) => (
                <li className="header__nav-list-item" key={item.id}>
                  <button
                    type="button"
                    className={`header__nav-list-btn ${pageType === item.page ? 'active' : ''}`}
                    onClick={() => setPageType(item.page)}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="header__right">
          <button
            type="button"
            className="header__right-icon header__right-icon--cart"
            onClick={() => setPageType('cart')}
            aria-label={`Open cart${badgeCount ? `, ${badgeCount} items` : ''}`}
          >
            <img src={cartIcon} alt="" />
            {badgeCount > 0 ? (
              <span className="header__cart-badge">{badgeCount}</span>
            ) : null}
          </button>
          <div className="header__right-icon">
            <img src={profileIcon} alt="profile" />
          </div>
        </div>
      </div>
    </header>
  )
}
