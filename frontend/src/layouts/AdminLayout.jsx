import MainLayout from './MainLayout'
import Header from '../components/navigation/Header'
import Sidebar from '../components/navigation/Sidebar'
import { useLocation, Outlet } from 'react-router-dom'
const adminLinks = [{ label: 'Vue d’ensemble', href: '/admin' }, { label: 'Restaurants', href: '/admin/restaurants' }, { label: 'Clients', href: '/admin/clients' }, { label: 'Livreurs', href: '/admin/livreurs' }, { label: 'Commandes', href: '/admin/commandes' }, { label: 'Finance et offres', href: '/admin/finance' }, { label: 'Avis et assistance', href: '/admin/assistance' }]
export default function AdminLayout({ children, links = adminLinks, activeHref, actions, breadcrumbs, className = '' }) { const { pathname } = useLocation(); return <MainLayout className={`admin-layout ${className}`} header={<Header brand="Administration GoDaba" actions={actions}/>} sidebar={<Sidebar title="Supervision" links={links} activeHref={activeHref || pathname}/>} breadcrumbs={breadcrumbs}>{children || <Outlet/>}</MainLayout> }
