import { Link, Outlet, Route, Routes } from 'react-router-dom'
import Navbar from './components/navigation/Navbar'
import Footer from './components/navigation/Footer'
import HomePage from './pages/HomePage'
import RestaurantsPage from './pages/RestaurantsPage'
import RestaurantDetailPage from './pages/RestaurantDetailPage'
import RestaurantMenuPage from './pages/RestaurantMenuPage'
import ClientLayout from './layouts/ClientLayout'
import BusinessLayout from './layouts/BusinessLayout'
import DeliveryLayout from './layouts/DeliveryLayout'
import AdminLayout from './layouts/AdminLayout'
import RoutePlaceholder from './pages/RoutePlaceholder'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'

const publicLinks = [
  { label: 'Accueil', href: '/' },
  { label: 'Restaurants', href: '/restaurants' },
  { label: 'Comment ça marche ?', href: '/#comment-ca-marche' },
  { label: 'Devenir partenaire', href: '/#partenaires' },
]
const accessLinks = [
  { label: 'Business', to: '/business' },
  { label: 'Livraison', to: '/delivery' },
  { label: 'Administration', to: '/admin' },
]
const placeholder = (title, description) => <RoutePlaceholder title={title} description={description} />

function PublicLayout({ children }) {
  return <><Navbar links={publicLinks} actions={<><Link to="/panier">Panier</Link><Link to="/connexion">Connexion</Link><Link className="nav-signup" to="/restaurants">Commander</Link></>} /><main className="public-main">{children || <Outlet />}</main><Footer groups={[{ title: 'Découvrir', links: [{ label: 'Restaurants', href: '/restaurants' }, { label: 'Comment ça marche ?', href: '/#comment-ca-marche' }] }, { title: 'Professionnels', links: [{ label: 'Devenir partenaire', href: '/business/inscription' }, ...accessLinks.map(({ label, to }) => ({ label, href: to }))] }]} /></>
}

function NotFoundPage() {
  return <RoutePlaceholder title="Page introuvable" description="Cette adresse ne correspond à aucune page GoDaba." links={[{ label: 'Retour à l’accueil', to: '/' }]} />
}

function UnauthorizedPage() {
  return <RoutePlaceholder title="Accès non autorisé" description="La vérification des rôles sera disponible avec la future gestion des comptes." links={[{ label: 'Retour à l’accueil', to: '/' }]} />
}

function AuthPlaceholder({ mode, audience = 'GoDaba' }) {
  const label = mode === 'connexion' ? 'Connexion' : 'Inscription'
  return placeholder(`${label} ${audience}`, `Cette page préparera le parcours de ${label.toLowerCase()}. L’authentification n’est pas encore configurée.`)
}

function App() {
  return <Routes>
    <Route element={<PublicLayout />}>
      <Route index element={<HomePage />} />
      <Route path="restaurants" element={<RestaurantsPage />} />
      <Route path="restaurants/:id" element={<RestaurantDetailPage />} />
      <Route path="restaurants/:id/menu" element={<RestaurantMenuPage />} />
      <Route path="panier" element={<CartPage />} />
      <Route path="commande" element={<CheckoutPage />} />
      <Route path="connexion" element={<AuthPlaceholder mode="connexion" />} />
      <Route path="inscription" element={<AuthPlaceholder mode="inscription" />} />
      <Route path="acces-non-autorise" element={<UnauthorizedPage />} />
      <Route path="client/connexion" element={<AuthPlaceholder mode="connexion" audience="client" />} />
      <Route path="client/inscription" element={<AuthPlaceholder mode="inscription" audience="client" />} />
      <Route path="business/connexion" element={<AuthPlaceholder mode="connexion" audience="restaurant" />} />
      <Route path="business/inscription" element={<AuthPlaceholder mode="inscription" audience="restaurant partenaire" />} />
      <Route path="delivery/connexion" element={<AuthPlaceholder mode="connexion" audience="livreur" />} />
      <Route path="delivery/inscription" element={<AuthPlaceholder mode="inscription" audience="livreur" />} />
    </Route>
    <Route path="client" element={<ClientLayout />}>
      <Route index element={placeholder('Espace Client', 'Les commandes, favoris, adresses et avis seront accessibles dans cet espace.')} />
    </Route>
    <Route path="business" element={<BusinessLayout />}>
      <Route index element={placeholder('Espace Restaurant', 'La gestion du restaurant partenaire sera organisée dans cet espace.')} />
      <Route path="menus" element={placeholder('Menus et produits', 'La gestion des catégories, produits et disponibilités sera organisée ici.')} />
      <Route path="commandes" element={placeholder('Commandes restaurant', 'La réception et le suivi des commandes seront organisés ici.')} />
      <Route path="tables" element={placeholder('Tables et QR codes', 'La gestion des tables et QR codes sera organisée ici.')} />
      <Route path="gestion" element={placeholder('Stocks et équipe', 'La gestion des stocks et des employés sera organisée ici.')} />
      <Route path="statistiques" element={placeholder('Statistiques restaurant', 'Les rapports et indicateurs seront organisés ici.')} />
    </Route>
    <Route path="delivery" element={<DeliveryLayout />}>
      <Route index element={placeholder('Espace Livreur', 'La disponibilité et les missions seront accessibles dans cet espace.')} />
      <Route path="missions" element={placeholder('Missions de livraison', 'Les propositions et livraisons en cours seront organisées ici.')} />
      <Route path="historique" element={placeholder('Historique et revenus', 'L’historique des courses et le suivi des revenus seront organisés ici.')} />
    </Route>
    <Route path="admin" element={<AdminLayout />}>
      <Route index element={placeholder('Administration', 'La supervision de la plateforme sera organisée dans cet espace.')} />
      <Route path="restaurants" element={placeholder('Gestion des restaurants', 'La vérification, les partenariats et les fiches seront organisés ici.')} />
      <Route path="clients" element={placeholder('Gestion des clients', 'Les comptes et demandes d’assistance seront organisés ici.')} />
      <Route path="livreurs" element={placeholder('Gestion des livreurs', 'Les profils, validations et incidents seront organisés ici.')} />
      <Route path="commandes" element={placeholder('Supervision des commandes', 'Le suivi des commandes et litiges sera organisé ici.')} />
      <Route path="finance" element={placeholder('Finance et offres', 'Les paiements, abonnements, commissions et offres seront organisés ici.')} />
      <Route path="assistance" element={placeholder('Avis et assistance', 'La modération et le support seront organisés ici.')} />
    </Route>
    <Route path="*" element={<PublicLayout><NotFoundPage /></PublicLayout>} />
  </Routes>
}

export default App
