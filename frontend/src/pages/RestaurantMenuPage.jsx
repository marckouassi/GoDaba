import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Button, EmptyState, SectionTitle } from '../components/common'
import { ProductCard } from '../components/cards'
import { demoRestaurants } from '../data/restaurants'
import { useCart } from '../context/CartContext'

const sampleMenus = {
  ivoirienne: [{ name: 'Attiéké poisson braisé', description: 'Exemple de plat ivoirien accompagné de condiments.', price: '3 500', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80' }, { name: 'Poulet kedjenou', description: 'Suggestion de plat traditionnel pour la démonstration.', price: '4 000', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=700&q=80' }],
  grillades: [{ name: 'Assiette de grillades', description: 'Assortiment fictif de viandes grillées et accompagnement.', price: '5 000', image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80' }, { name: 'Brochettes maison', description: 'Exemple de brochettes avec garniture.', price: '3 000', image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=700&q=80' }],
  pizzas: [{ name: 'Pizza Margherita', description: 'Tomate, mozzarella et basilic.', price: '4 500', image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=80' }, { name: 'Pizza végétarienne', description: 'Légumes de saison et fromage.', price: '5 000', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80' }],
  africaine: [{ name: 'Assiette africaine', description: 'Composition illustrative autour de produits locaux.', price: '4 000', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80' }, { name: 'Riz sauce du jour', description: 'Suggestion fictive de plat du jour.', price: '2 500', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80' }],
  'fast-food': [{ name: 'Burger classique', description: 'Pain, steak, salade et sauce maison.', price: '3 000', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80' }, { name: 'Menu burger', description: 'Burger et accompagnement, exemple de menu.', price: '4 000', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80' }],
  desserts: [{ name: 'Assortiment sucré', description: 'Sélection fictive de douceurs.', price: '2 500', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=700&q=80' }, { name: 'Dessert gourmand', description: 'Exemple de dessert pour la carte.', price: '2 000', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80' }],
}

function RestaurantMenuPage() {
  const { id } = useParams()
  const { addItem, itemCount } = useCart()
  const [cartMessage, setCartMessage] = useState('')
  const restaurant = demoRestaurants.find(item => item.id === id)
  if (!restaurant) return <main className="detail-content"><EmptyState title="Menu introuvable" description="Cette fiche restaurant n’existe pas." action={<Button as={Link} to="/restaurants">Retour aux restaurants</Button>} /></main>
  const products = sampleMenus[restaurant.category] || []
  const handleAdd = (product, index) => {
    const priceValue = Number(product.price.replace(/\s/g, ''))
    const result = addItem({ id: restaurant.id + '-' + index, restaurantId: restaurant.id, restaurantName: restaurant.name, name: product.name, image: product.image, price: product.price, priceValue })
    setCartMessage(result.ok ? product.name + ' ajouté au panier.' : result.error)
  }
  return (
    <main className="menu-page detail-content">
      <nav className="directory-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/</span><Link to="/restaurants">Restaurants</Link><span>/</span><Link to={`/restaurants/${id}`}>{restaurant.name}</Link><span>/</span><span aria-current="page">Menu</span></nav>
      <div className="menu-page-heading"><span className="eyebrow">CARTE & SPÉCIALITÉS</span><h1>Le menu de <em>{restaurant.name}</em></h1><p>Des idées de plats pour illustrer la future carte interactive Go Daba.</p><Badge>Démonstration uniquement</Badge><Button as={Link} to="/panier" variant="outline">Voir le panier ({itemCount})</Button></div>
      <div className="menu-demo-warning">ⓘ Les plats, photos et prix ci-dessous sont fictifs. Vous pouvez tester le panier, mais aucune commande ni aucun paiement réel ne sont possibles.</div>
      {cartMessage && <p className="cart-feedback" role="status">{cartMessage}</p>}
      <SectionTitle eyebrow="SÉLECTION DU MOMENT" title="Quelques idées gourmandes" />
      <div className="menu-products-grid">{products.map((product, index) => <ProductCard key={product.name} {...product} currency="FCFA" available onAdd={() => handleAdd(product, index)}><span className="menu-example-label">Exemple · Démo</span></ProductCard>)}</div>
      <div className="menu-page-footer"><p>Ce panier est une démonstration locale. Les commandes, comptes clients et paiements seront connectés ultérieurement.</p><Button as={Link} to={`/restaurants/${id}`} variant="outline">Retour à la fiche restaurant</Button></div>
    </main>
  )
}

export default RestaurantMenuPage
