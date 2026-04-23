import './Footer.scss'
import Button from './Button'

const footerItems = [
  {
    id: 1,
    title: 'About',
    items: [
      { id: 1, name: 'About Us', href: '#' },
      { id: 2, name: 'Careers', href: '#' },
      { id: 3, name: 'Press', href: '#' },
    ]
  },
  {
    id: 2,
    title: 'Support',
    items: [
      { id: 1, name: 'Contact', href: '#' },
      { id: 2, name: 'FAQ', href: '#' },
      { id: 3, name: 'Shipping', href: '#' },
    ]
  },
  {
    id: 3,
    title: 'Legal',
    items: [
      { id: 1, name: 'Privacy Policy', href: '#' },
      { id: 2, name: 'Terms of Service', href: '#' },
      { id: 3, name: 'Returns', href: '#' },
    ]
  }
]
export default function Footer() {
  return (
    <footer className="footer">
        <div className="footer__container center">
          <div className="footer__section-top">
          {footerItems.map((item) => (
            <section className="footer__section" key={item.id}>
              <h2 className="footer__section-title">{item.title}</h2>
              <ul className="footer__section-list">
                {item.items.map((item) => (
                  <li key={item.id}>
                    <a href={item.href}>{item.name}</a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        <section className="footer__section">
          <h2 className="footer__section-title">Newsletter</h2>
          <p className="footer__section-description">Subscribe for exclusive deals</p>
          <div className="footer__section-input-container">
            <input className="footer__section-input" type="email" placeholder="Email" />
            <button className="button__subscribe" onClick={() => console.log('Subscribe')}>Subscribe</button>
          </div>
        </section>
          </div>
      <p className="footer__copyright">© 2026 TechStore. All rights reserved.</p>
      </div>
    </footer>
  )
}
