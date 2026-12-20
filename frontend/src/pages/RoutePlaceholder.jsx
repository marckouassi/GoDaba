import { Link } from 'react-router-dom'
import { Button } from '../components/common'

export default function RoutePlaceholder({ title, description, links = [] }) {
  return <section className="route-placeholder"><p className="route-eyebrow">GoDaba</p><h1>{title}</h1><p>{description}</p>{links.length > 0 && <nav aria-label="Accès aux espaces" className="route-links">{links.map(link => <Button as={Link} key={link.to} to={link.to} variant="outline">{link.label}</Button>)}</nav>}</section>
}
