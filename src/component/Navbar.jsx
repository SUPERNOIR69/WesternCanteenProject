import { Link } from 'react-router-dom'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'cart', label: 'Cart' },
]

const Navbar = ({ page, totalItems }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">🍜 Western Canteen</Link>

        <div className="nav-links">
          {links.map((link) => (
            <Link
              key={link.id}
              to={link.id === 'home' ? '/' : `/${link.id}`}
              className={page === link.id ? 'active' : ''}
              aria-current={page === link.id ? 'page' : undefined}
            >
              {link.label}
              {link.id === 'cart' && <span className="badge">{totalItems}</span>}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar