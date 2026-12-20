import MainLayout from './MainLayout'
import Header from '../components/navigation/Header'
import Sidebar from '../components/navigation/Sidebar'
import { useLocation, Outlet } from 'react-router-dom'
const businessLinks = [{ label: 'Vue d’ensemble', href: '/business' }, { label: 'Menus et produits', href: '/business/menus' }, { label: 'Commandes', href: '/business/commandes' }, { label: 'Tables et QR codes', href: '/business/tables' }, { label: 'Stocks et équipe', href: '/business/gestion' }, { label: 'Statistiques', href: '/business/statistiques' }]
export default function BusinessLayout({ children, restaurantName, logo, links = businessLinks, activeHref, actions, breadcrumbs, className = '' }) { const { pathname } = useLocation(); return <MainLayout className={`business-layout ${className}`} header={<Header brand={restaurantName || 'Espace restaurant'} logo={logo} actions={actions}/>} sidebar={<Sidebar title="Gestion du restaurant" links={links} activeHref={activeHref || pathname}/>} breadcrumbs={breadcrumbs}>{children || <Outlet/>}</MainLayout> }
