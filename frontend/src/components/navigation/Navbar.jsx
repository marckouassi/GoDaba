import { useState } from 'react'
import Header from './Header'
import { Link, useLocation } from 'react-router-dom'
import logoDefault from '../../assets/images/logos/logoGodaba.png'

export default function Navbar({ links = [], actions, brand = 'GoDaba', logo = logoDefault, activeHref, className = '' }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  return <Header brand={brand} logo={logo} className={`site-header ${className}`}><button className="nav-toggle" type="button" aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(value => !value)}><span/><span/><span/></button><nav id="primary-navigation" className={`nav-content${open ? ' is-open' : ''}`} aria-label="Navigation principale"><div className="nav-links">{links.map(link => <Link key={link.href} className={activeHref === link.href || (link.href === '/' && pathname === '/') || (link.href !== '/' && !link.href.includes('#') && pathname.startsWith(link.href)) ? 'active' : ''} to={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</div>{actions && <div className="nav-actions" onClick={() => setOpen(false)}>{actions}</div>}</nav></Header>
}
