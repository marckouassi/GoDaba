import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Badge, Button, EmptyState, SectionTitle } from '../components/common'
import { RestaurantCard } from '../components/cards'
import { demoRestaurants, restaurantCategories } from '../data/restaurants'

const priceOptions = [
  { value: '', label: 'Tous les budgets' },
  { value: 'budget', label: 'Abordable · $' },
  { value: 'standard', label: 'Modéré · $$' },
  { value: 'premium', label: 'Élevé · $$$' },
]

const serviceOptions = [
  { value: '', label: 'Tous les modes' },
  { value: 'delivery', label: 'Livraison' },
  { value: 'pickup', label: 'À emporter' },
  { value: 'dine-in', label: 'Sur place' },
]

const priceLabels = { budget: 'Abordable · $', standard: 'Modéré · $$', premium: 'Élevé · $$$' }
const serviceLabels = { delivery: 'Livraison', pickup: 'À emporter', 'dine-in': 'Sur place' }

function RestaurantsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const category = searchParams.get('categorie') || ''
  const price = searchParams.get('prix') || ''
  const service = searchParams.get('mode') || ''

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (value) next.set(key, value)
    else next.delete(key)
    setSearchParams(next, { replace: key === 'q' })
  }

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase('fr')
    return demoRestaurants.filter(restaurant => {
      const searchableText = [restaurant.name, restaurant.cuisine, restaurant.description, restaurant.address].join(' ').toLocaleLowerCase('fr')
      return (!normalizedQuery || searchableText.includes(normalizedQuery))
        && (!category || restaurant.category === category)
        && (!price || restaurant.priceRange === price)
        && (!service || restaurant.services.includes(service))
    })
  }, [query, category, price, service])

  const hasFilters = Boolean(query || category || price || service)
  function resetFilters() {
    setSearchParams(new URLSearchParams(), { replace: true })
  }

  return (
    <div className="directory-page">
      <header className="directory-hero">
        <div className="directory-hero-inner">
          <nav className="directory-breadcrumb" aria-label="Fil d’Ariane">
            <Link to="/">Accueil</Link><span aria-hidden="true">/</span><span aria-current="page">Restaurants</span>
          </nav>
          <span className="eyebrow">LE GOÛT DE DÉCOUVRIR</span>
          <h1>Trouvez votre<br /><em>prochaine adresse.</em></h1>
          <p>Explorez les cuisines, les lieux et les menus qui vous ressemblent.</p>
          <form className="directory-search" role="search" onSubmit={event => event.preventDefault()}>
            <label className="sr-only" htmlFor="directory-query">Rechercher un restaurant, un plat ou une cuisine</label>
            <span aria-hidden="true">⌕</span>
            <input id="directory-query" type="search" placeholder="Restaurant, plat ou cuisine…" value={query} onChange={event => updateParam('q', event.target.value)} />
            {query && <button className="search-clear" type="button" aria-label="Effacer la recherche" onClick={() => updateParam('q', '')}>×</button>}
            <Button type="submit">Rechercher</Button>
          </form>
        </div>
        <div className="directory-hero-stamp" aria-hidden="true"><span>GO</span><span>DABA</span></div>
      </header>

      <main className="directory-content">
        <section className="directory-categories" aria-labelledby="directory-categories-title">
          <div className="directory-section-heading">
            <div id="directory-categories-title"><SectionTitle eyebrow="À VOUS DE CHOISIR" title="Toutes les envies ont leur place." /></div>
            <p>Sélectionnez une cuisine pour affiner votre exploration.</p>
          </div>
          <div className="category-chips" role="group" aria-label="Filtrer par catégorie">
            <button type="button" className={!category ? 'selected' : ''} aria-pressed={!category} onClick={() => updateParam('categorie', '')}>Toutes les cuisines</button>
            {restaurantCategories.map(item => (
              <button key={item.id} type="button" className={category === item.id ? 'selected' : ''} aria-pressed={category === item.id} onClick={() => updateParam('categorie', category === item.id ? '' : item.id)}>{item.label}</button>
            ))}
          </div>
        </section>

        <section className="directory-results" aria-labelledby="results-title">
          <div className="results-toolbar">
            <div>
              <span className="eyebrow">L’ANNUAIRE</span>
              <h2 id="results-title">Restaurants à découvrir</h2>
              <p className="result-count" aria-live="polite">{results.length} {results.length === 1 ? 'résultat' : 'résultats'}{query && <> pour « {query} »</>}</p>
            </div>
            <div className="directory-filters">
              <label>Budget<select value={price} onChange={event => updateParam('prix', event.target.value)}>{priceOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
              <label>Mode<select value={service} onChange={event => updateParam('mode', event.target.value)}>{serviceOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
            </div>
          </div>

          <p className="directory-demo-disclaimer"><span aria-hidden="true">ⓘ</span> Données de démonstration : établissements fictifs, sans note ni disponibilité réelle.</p>

          {results.length ? (
            <div className="directory-grid">
              {results.map(restaurant => (
                <RestaurantCard key={restaurant.id} {...restaurant} href={`/restaurants/${restaurant.id}`}>
                  <div className="directory-card-meta">
                    <Badge>{priceLabels[restaurant.priceRange]}</Badge>
                    <div className="directory-service-list">{restaurant.services.map(item => <span key={item}>{serviceLabels[item]}</span>)}</div>
                  </div>
                </RestaurantCard>
              ))}
            </div>
          ) : (
            <EmptyState title="Aucun restaurant trouvé" description="Essayez une autre recherche ou réinitialisez les filtres pour parcourir tous les exemples." action={<Button type="button" onClick={resetFilters}>Réinitialiser les filtres</Button>} />
          )}

          {results.length > 0 && hasFilters && <div className="directory-reset"><Button type="button" variant="outline" onClick={resetFilters}>Effacer les filtres</Button></div>}
        </section>
      </main>
    </div>
  )
}

export default RestaurantsPage
