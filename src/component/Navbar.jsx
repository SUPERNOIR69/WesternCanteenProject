const links = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'cart', label: 'Cart' },
]

const Navbar = ({ page, totalItems }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand">🍜 Western Canteen</a>

        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={page === link.id ? 'active' : ''}
              aria-current={page === link.id ? 'page' : undefined}
            >
              {link.label}
              {link.id === 'cart' && <span className="badge">{totalItems}</span>}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
