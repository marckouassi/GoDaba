import MainLayout from './MainLayout'
import Header from '../components/navigation/Header'
import Sidebar from '../components/navigation/Sidebar'
import { useLocation, Outlet } from 'react-router-dom'
const deliveryLinks = [{ label: 'Vue d’ensemble', href: '/delivery' }, { label: 'Missions', href: '/delivery/missions' }, { label: 'Historique et revenus', href: '/delivery/historique' }]
export default function DeliveryLayout({ children, links = deliveryLinks, activeHref, actions, breadcrumbs, className = '' }) { const { pathname } = useLocation(); return <MainLayout className={`delivery-layout ${className}`} header={<Header brand="Espace livreur" actions={actions}/>} sidebar={<Sidebar title="Livraisons" links={links} activeHref={activeHref || pathname}/>} breadcrumbs={breadcrumbs}>{children || <Outlet/>}</MainLayout> }
