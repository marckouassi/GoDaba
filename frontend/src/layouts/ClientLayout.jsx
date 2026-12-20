import MainLayout from './MainLayout'
import Navbar from '../components/navigation/Navbar'
import Footer from '../components/navigation/Footer'
import { Outlet } from 'react-router-dom'
export default function ClientLayout({ children, links, actions, footerGroups, className = '' }) { const navigation = links || [{ label: 'Découvrir', href: '/client' }, { label: 'Restaurants', href: '/restaurants' }]; return <MainLayout className={`client-layout ${className}`} header={<Navbar links={navigation} actions={actions}/>} footer={<Footer groups={footerGroups}/>}>{children || <Outlet/>}</MainLayout> }
