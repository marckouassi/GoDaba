import { Link, useParams } from 'react-router-dom'
import { Badge, Button, EmptyState, SectionTitle } from '../components/common'
import { demoRestaurants, restaurantCategories } from '../data/restaurants'

const serviceLabels = { delivery: 'Livraison', pickup: 'À emporter', 'dine-in': 'Sur place' }
const priceLabels = { budget: 'Abordable · $', standard: 'Modéré · $$', premium: 'Élevé · $$$' }

function RestaurantDetailPage() {
  const { id } = useParams()
  const restaurant = demoRestaurants.find(item => item.id === id)

  if (!restaurant) {
    return <main className="detail-content"><EmptyState title="Restaurant introuvable" description="Cette fiche n’existe pas ou n’est plus disponible." action={<Button as={Link} to="/restaurants">Retour aux restaurants</Button>} /></main>
  }

  const category = restaurantCategories.find(item => item.id === restaurant.category)
  return (
    <div className="restaurant-detail-page">
      <div className="detail-content">
        <nav className="directory-breadcrumb" aria-label="Fil d’Ariane">
          <Link to="/">Accueil</Link><span>/</span><Link to="/restaurants">Restaurants</Link><span>/</span><span aria-current="page">{restaurant.name}</span>
        </nav>
        <div className="detail-cover">
          <img src={restaurant.image} alt={`Illustration culinaire pour ${restaurant.name}`} />
          <div className="detail-cover-label"><Badge>Démonstration</Badge><span>Visuel d’illustration</span></div>
        </div>
        <section className="detail-intro">
          <div className="detail-heading">
            <div><span className="eyebrow">{category?.label || 'RESTAURANT'}</span><h1>{restaurant.name}</h1><p>{restaurant.description}</p></div>
            <Badge>{priceLabels[restaurant.priceRange]}</Badge>
          </div>
          <div className="detail-info-grid">
            <div><span className="detail-info-icon">⌖</span><div><strong>Localisation</strong><span>{restaurant.address}</span></div></div>
            <div><span className="detail-info-icon">♧</span><div><strong>Services proposés</strong><span>{restaurant.services.map(service => serviceLabels[service]).join(' · ') || 'Non renseigné'}</span></div></div>
            <div><span className="detail-info-icon">◷</span><div><strong>Horaires</strong><span>Non renseignés dans cette démonstration</span></div></div>
          </div>
          <p className="detail-disclaimer">Cette fiche est fictive. Les informations, services et visuels ne correspondent pas à un établissement réel ; aucune commande ne peut être passée pour le moment.</p>
          <div className="detail-actions"><Button as={Link} to={`/restaurants/${restaurant.id}/menu`}>Découvrir le menu <span aria-hidden="true">→</span></Button><Button as={Link} to="/restaurants" variant="outline">Retour à l’annuaire</Button></div>
        </section>
        <section className="detail-menu-preview">
          <SectionTitle eyebrow="À LA CARTE" title="Envie de découvrir le menu ?" description="Consultez les exemples de plats préparés pour illustrer la future expérience Go Daba." />
          <div className="detail-preview-card"><span aria-hidden="true">✳</span><div><strong>Le menu de {restaurant.name}</strong><p>Des catégories et des plats d’exemple vous attendent.</p></div><Link to={`/restaurants/${restaurant.id}/menu`}>Voir le menu <span aria-hidden="true">→</span></Link></div>
        </section>
      </div>
    </div>
  )
}

export default RestaurantDetailPage
