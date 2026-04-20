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
        name: 'Laptops',
        href: '/laptops',
    },
]

export default function Header() {
  return (
    <div className="center">
      <header className="header">
        <div className="header__left">
        <a className="header__logo" href="/">TechStore</a>
        <nav className="header__nav">
            <ul className="header__nav-list">
                {navItems.map((item) =>
                    (<li key ={item.id}>
                        <a href={item.href}>{item.name}</a>
                    </li>))}
            </ul>
        </nav>
        </div>
      </header>
    </div>
  )
}