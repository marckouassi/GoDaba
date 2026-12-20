import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Badge, Button, EmptyState, Input, Select } from '../components/common'
import { useCart } from '../context/CartContext'

const formatPrice = value => new Intl.NumberFormat('fr-FR').format(value) + ' FCFA'

export default function CheckoutPage() {
  const { items, itemCount, subtotal, restaurantName } = useCart()
  const [mode, setMode] = useState('delivery')
  const [payment, setPayment] = useState('cash')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (!items.length) {
    return <main className="checkout-page"><EmptyState title="Votre panier est vide" description="Ajoutez des plats avant de préparer votre commande." action={<Button as={Link} to="/restaurants">Découvrir les restaurants</Button>} /></main>
  }

  return (
    <main className="checkout-page">
      <nav className="directory-breadcrumb" aria-label="Fil d’Ariane"><Link to="/">Accueil</Link><span>/</span><Link to="/panier">Mon panier</Link><span>/</span><span aria-current="page">Préparer la commande</span></nav>
      <header className="checkout-heading">
        <span className="eyebrow">DERNIÈRE ÉTAPE DE PRÉPARATION</span>
        <h1>Préparer ma <em>commande</em></h1>
        <p>Choisissez comment recevoir vos plats et indiquez vos coordonnées.</p>
        <Badge>Démonstration</Badge>
      </header>

      <div className="checkout-demo-note">Mode démonstration : les restaurants, plats et tarifs affichés sont fictifs. Cette étape ne transmet aucune commande et ne déclenche aucun paiement.</div>

      {submitted ? (
        <section className="checkout-confirmation" role="status">
          <span className="checkout-confirmation-icon">✓</span>
          <span className="eyebrow">SIMULATION TERMINÉE</span>
          <h2>Votre parcours de commande est prêt.</h2>
          <p>Les informations ont été vérifiées dans cette démonstration, mais aucune commande n’a été envoyée au restaurant et aucun paiement n’a été effectué.</p>
          <div><Button as={Link} to="/restaurants">Continuer la découverte</Button><Button as={Link} to="/panier" variant="outline">Retour au panier</Button></div>
        </section>
      ) : (
        <form className="checkout-layout" onSubmit={handleSubmit}>
          <div className="checkout-form-column">
            <section className="checkout-panel">
              <div className="checkout-panel-heading"><span>01</span><div><h2>Comment souhaitez-vous recevoir votre commande ?</h2><p>Un seul mode de réception par commande.</p></div></div>
              <div className="checkout-mode-options">
                <label className={mode === 'delivery' ? 'selected' : ''}><input type="radio" name="mode" value="delivery" checked={mode === 'delivery'} onChange={() => setMode('delivery')} /><span className="checkout-mode-icon">⌖</span><strong>Livraison</strong><small>Recevoir à une adresse</small></label>
                <label className={mode === 'pickup' ? 'selected' : ''}><input type="radio" name="mode" value="pickup" checked={mode === 'pickup'} onChange={() => setMode('pickup')} /><span className="checkout-mode-icon">↗</span><strong>À emporter</strong><small>Récupérer au restaurant</small></label>
                <label className={mode === 'dine-in' ? 'selected' : ''}><input type="radio" name="mode" value="dine-in" checked={mode === 'dine-in'} onChange={() => setMode('dine-in')} /><span className="checkout-mode-icon">⌂</span><strong>Sur place</strong><small>Commander à table</small></label>
              </div>
              {mode === 'delivery' && <div className="checkout-fields"><Input label="Commune / quartier" id="delivery-area" name="deliveryArea" placeholder="Ex. Cocody, Angré" required /><Input label="Adresse de livraison" id="delivery-address" name="deliveryAddress" placeholder="Rue, repère, résidence…" required /><Input label="Précision pour le livreur (facultatif)" id="delivery-note" name="deliveryNote" placeholder="Bâtiment, portail, indication…" /></div>}
              {mode === 'dine-in' && <div className="checkout-fields"><Input label="Numéro de table (si connu)" id="table-number" name="tableNumber" placeholder="Ex. Table 08" /></div>}
              {mode === 'pickup' && <p className="checkout-inline-note">Vous récupérerez votre commande directement auprès du restaurant.</p>}
            </section>

            <section className="checkout-panel">
              <div className="checkout-panel-heading"><span>02</span><div><h2>Vos coordonnées</h2><p>Le restaurant ou le livreur pourra vous contacter.</p></div></div>
              <div className="checkout-fields two-columns">
                <Input label="Nom complet" id="customer-name" name="customerName" placeholder="Votre nom et prénom" autoComplete="name" required />
                <Input label="Téléphone" id="customer-phone" name="customerPhone" type="tel" placeholder="07 00 00 00 00" autoComplete="tel" required />
              </div>
            </section>

            <section className="checkout-panel">
              <div className="checkout-panel-heading"><span>03</span><div><h2>Mode de paiement souhaité</h2><p>Le paiement réel sera activé après intégration du prestataire.</p></div></div>
              <div className="checkout-payment-options">
                <label><input type="radio" name="payment" value="cash" checked={payment === 'cash'} onChange={() => setPayment('cash')} /> Paiement à la réception</label>
                <label><input type="radio" name="payment" value="mobile-money" checked={payment === 'mobile-money'} onChange={() => setPayment('mobile-money')} /> Mobile Money (simulation)</label>
              </div>
              <p className="checkout-inline-note">Aucune donnée bancaire ou Mobile Money ne vous sera demandée dans cette version.</p>
            </section>
          </div>

          <aside className="checkout-summary">
            <h2>Votre commande</h2>
            <p className="checkout-restaurant-name">{restaurantName}</p>
            <div className="checkout-summary-items">{items.map(item => <div key={item.id}><span>{item.quantity} × {item.name}</span><strong>{formatPrice(item.priceValue * item.quantity)}</strong></div>)}</div>
            <div className="checkout-summary-line"><span>{itemCount} article{itemCount > 1 ? 's' : ''}</span><strong>{formatPrice(subtotal)}</strong></div>
            <div className="checkout-summary-line"><span>Livraison</span><strong>À confirmer</strong></div>
            <div className="checkout-summary-total"><span>Sous-total des plats</span><strong>{formatPrice(subtotal)}</strong></div>
            <p className="checkout-fee-note">Les frais de livraison et le total définitif seront calculés par le système une fois le backend connecté.</p>
            <Button type="submit" block>Simuler la préparation</Button>
            <Link to="/panier" className="checkout-back-link">← Modifier mon panier</Link>
          </aside>
        </form>
      )}
    </main>
  )
}
