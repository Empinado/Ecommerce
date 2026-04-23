import { useEffect, useState } from 'react'
import './Header.scss'

const navItems = [
    {
        id: 1,
        name: 'TV',
        href: '/tv',
    },
    {
        id: 2,
        name: 'Phones',
        href: '/phones',
    },
    {
        id: 3,
        name: 'Laptop',
        href: '/laptop',
    },
]
const cartIcon = 'src/assets/svg/cart.svg';
const profileIcon = 'src/assets/svg/profile.svg';

export default function Header() {
  const [activeNavId, setActiveNavId] = useState(navItems[0].id)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
      <header className= {`header${isScrolled ? ' scrolled' : ''}`}>
        <div className="header__container center">
        <div className="header__left">
        <a className="header__logo" href="/">TechStore</a>
        <nav className="header__nav">
            <ul className="header__nav-list">
                {navItems.map((item) => (
                    <li key={item.id}>
                        <a
                          href={item.href}
                          className={item.id === activeNavId ? 'active' : undefined}
                          onClick={(e) => {
                            e.preventDefault()
                            setActiveNavId(item.id)
                          }}
                        >
                          {item.name}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
        </div>
        <div className="header__right">
            <div className="header__right-icon" href={"/"}><img  src={cartIcon} alt="cart" /></div>
            <div className="header__right-icon" href="/"><img  src={profileIcon} alt="profile" /></div>
        </div>
        </div>
      </header>   
  )
}