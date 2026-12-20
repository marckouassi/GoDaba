
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, SectionTitle } from '../components/common'
import { CategoryCard, RestaurantCard } from '../components/cards'
import { categoryPhotos, heroFoodPhoto } from '../assets/images/foodPhotography'

const categories = [
  { name: 'Cuisine ivoirienne', id: 'ivoirienne' },
  { name: 'Fast-food', id: 'fast-food' },
  { name: 'Grillades', id: 'grillades' },
  { name: 'Pizzas', id: 'pizzas' },
  { name: 'Cuisine africaine', id: 'africaine' },
  { name: 'Desserts', id: 'desserts' },
]

const examples = [
  {
    name: 'Le Comptoir — Démo',
    cuisine: 'Cuisine ivoirienne',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
    address: 'Fiche illustrative, sans partenaire réel',
  },
  {
    name: 'La Braise — Démo',
    cuisine: 'Grillades & spécialités',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85',
    address: 'Fiche illustrative, sans partenaire réel',
  },
  {
    name: 'Bella Tavola — Démo',
    cuisine: 'Pizzas & cuisine italienne',
    image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=900&q=85',
    address: 'Fiche illustrative, sans partenaire réel',
  },
]

function SearchRestaurants() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function submit(event) {
    event.preventDefault()
    navigate(`/restaurants${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
  }

  return (
    <form className="home-search" role="search" onSubmit={submit}>
      <label className="sr-only" htmlFor="restaurant-search">
        Restaurant, plat ou cuisine
      </label>
      <span aria-hidden="true">⌕</span>
      <input
        id="restaurant-search"
        type="search"
        placeholder="Restaurant, plat ou cuisine…"
        value={query}
        onChange={event => setQuery(event.target.value)}
      />
      <Button type="submit">Explorer</Button>
    </form>
  )
}

function HomePage() {
  return (
    <>
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <span className="eyebrow">
            <span aria-hidden="true">✦</span> VOTRE UNIVERS GOURMAND, EN QUELQUES CLICS
          </span>

          <h1 id="hero-title">
            Découvrez,<br />
            Commandez et<br />
            <em>Savourez !</em>
          </h1>

          <p>
            Toutes vos envies gourmandes au même endroit.
            Découvrez les restaurants, explorez leurs menus et
            savourez vos plats préférés, à votre façon.
          </p>

          <SearchRestaurants />

          <div className="hero-note">
            <span aria-hidden="true">✓</span>
            Explorez librement, sans créer de compte
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-glow" aria-hidden="true" />

          <img
            src={heroFoodPhoto}
            alt="Assiette colorée de légumes frais, inspiration pour découvrir de nouvelles saveurs"
            fetchPriority="high"
            onError={event => {
              event.currentTarget.hidden = true
              event.currentTarget.parentElement.classList.add('has-image-fallback')
            }}
          />

          <div className="visual-caption">
            <span className="caption-icon" aria-hidden="true">✳</span>
            <span>
              <strong>Une envie, mille façons</strong>
              <small>Livraison · Retrait · Sur place</small>
            </span>
          </div>

          <div className="hero-order-card">
            <span className="hero-order-icon" aria-hidden="true">⌁</span>
            <span>
              <strong>Votre prochain coup de cœur</strong>
              <small>À découvrir près de vous</small>
            </span>
            <span className="hero-order-arrow" aria-hidden="true">↗</span>
          </div>

          <div className="hero-floating-stamp" aria-hidden="true">
            <span>Bon</span>
            <strong>appétit !</strong>
          </div>
        </div>

        <a className="hero-scroll" href="#categories">
          <span aria-hidden="true">↓</span> DÉCOUVRIR
        </a>
      </section>

      <section
        className="home-section categories-section"
        id="categories"
        aria-labelledby="categories-title"
      >
        <SectionTitle
          eyebrow="À VOTRE GOÛT"
          title="Qu’est-ce qui vous ferait plaisir ?"
          description="Parcourez les saveurs et trouvez l’inspiration."
        />

        <div className="category-grid">
          {categories.map(category => (
            <CategoryCard
              key={category.name}
              name={category.name}
              image={categoryPhotos[category.id]}
              href={`/restaurants?categorie=${category.id}`}
            />
          ))}
        </div>
      </section>

      <section
        className="home-section restaurants-section"
        id="restaurants"
        aria-labelledby="restaurants-title"
      >
        <div className="section-heading-row">
          <SectionTitle
            eyebrow="À DÉCOUVRIR"
            title="Une table à votre image"
            description="Quelques exemples pour illustrer les fiches restaurants à venir."
          />
          <Link className="text-link" to="/restaurants">
            Explorer l’annuaire <span aria-hidden="true">→</span>
          </Link>
        </div>

        <p className="demo-note">
          <span aria-hidden="true">ⓘ</span>
          Cartes de démonstration — aucun restaurant partenaire réel n’est présenté.
        </p>

        <div className="restaurant-grid">
          {examples.map(restaurant => (
            <RestaurantCard
              key={restaurant.name}
              {...restaurant}
              demo
            />
          ))}
        </div>
      </section>

      <section
        className="steps-section"
        id="comment-ca-marche"
        aria-labelledby="steps-title"
      >
        <div className="steps-intro">
          <span className="eyebrow">SIMPLE COMME BONJOUR</span>
          <h2 id="steps-title">
            Du premier regard<br />
            à la dernière bouchée.
          </h2>
          <p>Votre prochaine bonne adresse est à quelques étapes.</p>
          <Link className="text-link" to="/restaurants">
            Trouver un restaurant <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ol className="steps-list">
          <li>
            <span>01</span>
            <div>
              <h3>Découvrez</h3>
              <p>Parcourez les restaurants et leurs spécialités.</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <h3>Choisissez</h3>
              <p>Explorez les menus et trouvez votre envie du jour.</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <h3>Commandez</h3>
              <p>Optez pour la livraison, le retrait ou la table.</p>
            </div>
          </li>
          <li>
            <span>04</span>
            <div>
              <h3>Savourez</h3>
              <p>Profitez du repas, à votre façon.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="partner-section" id="partenaires">
        <div className="partner-mark" aria-hidden="true">✳</div>

        <div>
          <span className="eyebrow">VOUS TENEZ UN RESTAURANT ?</span>
          <h2>
            Faites découvrir<br />
            votre savoir-faire.
          </h2>
          <p>
            Rejoignez l’espace Business Go Daba pour présenter
            votre établissement et préparer la gestion de vos
            menus et commandes.
          </p>
          <Link className="partner-button" to="/business/inscription">
            Découvrir l’espace partenaire <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="partner-orbit" aria-hidden="true">
          <span>Go<br />Daba</span>
        </div>
      </section>

      <section className="use-section" id="contact" aria-labelledby="use-title">
        <span className="use-icon" aria-hidden="true">⌂</span>

        <div>
          <span className="eyebrow">OÙ QUE VOUS SOYEZ</span>
          <h2 id="use-title">Vos bonnes adresses vous suivent.</h2>
          <p>
            Utilisez Go Daba directement sur le web, depuis votre
            téléphone, votre tablette ou votre ordinateur.
            Aucune application mobile publiée n’est nécessaire
            pour découvrir la plateforme.
          </p>
        </div>

        <Link className="use-link" to="/restaurants">
          Explorer sur le web <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  )
}

export default HomePage
