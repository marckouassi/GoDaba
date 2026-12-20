import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState } from '../components/common'
import { useCart } from '../context/CartContext'

const formatPrice = value => new Intl.NumberFormat('fr-FR').format(value) + ' FCFA'

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, itemCount, subtotal, restaurantName } = useCart()
  return (
    <main className="cart-page">
      <nav className="directory-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/</span><span aria-current="page">Mon panier</span></nav>
      <div className="cart-heading"><div><span className="eyebrow">VOTRE SÉLECTION</span><h1>Mon <em>panier</em></h1><p>Retrouvez les plats que vous avez sélectionnés.</p></div><Badge>{itemCount} article{itemCount > 1 ? 's' : ''}</Badge></div>
      <p className="cart-demo-note">Panier de démonstration : les plats et tarifs sont fictifs. Aucune commande ou transaction ne sera envoyée.</p>
      {!items.length ? (
        <EmptyState title="Votre panier est vide" description="Parcourez les restaurants et ajoutez quelques plats pour commencer." action={<Button as={Link} to="/restaurants">Découvrir les restaurants</Button>} />
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Articles du panier">
            <div className="cart-restaurant"><span>Restaurant sélectionné</span><strong>{restaurantName}</strong></div>
            {items.map(item => <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info"><h2>{item.name}</h2><strong>{formatPrice(item.priceValue)}</strong><button type="button" className="cart-remove" onClick={() => removeItem(item.id)}>Supprimer</button></div>
              <div className="cart-quantity" aria-label={'Quantité de ' + item.name}><button type="button" aria-label={'Retirer une unité de ' + item.name} disabled={item.quantity <= 1} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button><span>{item.quantity}</span><button type="button" aria-label={'Ajouter une unité de ' + item.name} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button></div>
              <strong className="cart-line-total">{formatPrice(item.priceValue * item.quantity)}</strong>
            </article>)}
            <button type="button" className="cart-clear" onClick={clearCart}>Vider le panier</button>
          </section>
          <aside className="cart-summary"><h2>Récapitulatif</h2><div><span>Articles</span><strong>{itemCount}</strong></div><div><span>Sous-total</span><strong>{formatPrice(subtotal)}</strong></div><div className="cart-total"><span>Total estimatif</span><strong>{formatPrice(subtotal)}</strong></div><Button disabled>Commander bientôt</Button><p>La validation des commandes sera disponible après l’intégration du backend et des paiements.</p><Link to={'/restaurants/' + items[0].restaurantId + '/menu'}>Continuer mes choix</Link></aside>
        </div>
      )}
    </main>
  )
}
