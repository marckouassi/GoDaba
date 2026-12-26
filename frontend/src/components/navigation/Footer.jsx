import { useState } from 'react'
import logoDefault from '../../assets/images/logos/logoGodaba.png'
import { Link } from 'react-router-dom'

export default function Footer({
  brand = 'Go Daba',
  logo = logoDefault,
  description = 'Découvrez. Commandez. Savourez. Partagez.',
  groups = [],
  contact = 'contact@godaba.com',
  className = '',
}) {
  const [year] = useState(() => new Date().getFullYear())

  return (
    <footer className={`site-footer ${className}`} id="contact">
      <div className="footer-inner">
        <div className="footer-about">
          <Link className="brand footer-brand" to="/">
            <img src={logo} alt="" />
            <span>{brand}</span>
          </Link>
          <p>{description}</p>
          <span className="footer-location">Fait avec passion en Côte d’Ivoire.</span>
        </div>
        {groups.map(group => (
          <div key={group.title}>
            <h2>{group.title}</h2>
            {group.links?.map(link => (
              <Link key={link.href} to={link.href}>{link.label}</Link>
            ))}
          </div>
        ))}
        <div className="footer-contact">
          <h2>Nous contacter</h2>
          <a href={`mailto:${contact}`}>{contact}</a>
          <span>Une question ? Écrivez-nous.</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {year} {brand}. Tous droits réservés.</span>
        <span>La découverte culinaire, autrement.</span>
      </div>
    </footer>
  )
}
