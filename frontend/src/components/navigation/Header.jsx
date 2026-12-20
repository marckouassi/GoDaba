import '../../styles/components.css'
import { Link } from 'react-router-dom'

export default function Header({ brand = 'GoDaba', logo, actions, children, className = '' }) { return <header className={`app-header ${className}`}><Link className="brand" to="/" aria-label={`${brand}, accueil`}>{logo && <img src={logo} alt=""/>}<span>{brand}</span></Link>{children && <div className="header-content">{children}</div>}{actions && <div className="header-actions">{actions}</div>}</header> }
