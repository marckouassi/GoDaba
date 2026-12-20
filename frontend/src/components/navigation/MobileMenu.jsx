import { Link } from 'react-router-dom'

export default function MobileMenu({ open, onClose, links = [], label = 'Navigation mobile', id }) {
  return <nav id={id} className={`mobile-menu${open ? ' is-open' : ''}`} aria-label={label} aria-hidden={!open} hidden={!open}>
    {links.map(item => <Link key={item.href} to={item.href} aria-current={item.active ? 'page' : undefined} onClick={onClose}>{item.label}</Link>)}
  </nav>
}
