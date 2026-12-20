import { expect, test } from '@playwright/test'

test('le catalogue affiche les restaurants de démonstration', async ({ page }) => {
  await page.goto('/restaurants')

  await expect(page.getByRole('heading', { name: /trouvez votre prochaine adresse/i })).toBeVisible()
  await expect(page.getByText(/établissements fictifs/i)).toBeVisible()
  await expect(page.getByRole('link', { name: /maquis du marché/i })).toBeVisible()
})

test('un client peut ajouter un plat et modifier sa quantité dans le panier', async ({ page }) => {
  await page.goto('/restaurants/demo-maquis-ivoirien/menu')

  await page.getByRole('button', { name: 'Ajouter' }).first().click()
  await expect(page.getByRole('status')).toContainText('ajouté au panier')
  await page.getByRole('link', { name: /voir le panier/i }).click()

  await expect(page.getByRole('heading', { name: /mon panier/i })).toBeVisible()
  await expect(page.getByText('Attiéké poisson braisé')).toBeVisible()
  await expect(page.getByText('3 500 FCFA').first()).toBeVisible()

  await page.getByRole('button', { name: /ajouter une unité de attiéké poisson braisé/i }).click()
  await expect(page.getByRole('region', { name: 'Articles du panier' }).getByText('2', { exact: true })).toBeVisible()
  await expect(page.getByText('7 000 FCFA').first()).toBeVisible()
})

test('le parcours de commande en livraison se termine en simulation', async ({ page }) => {
  await page.goto('/restaurants/demo-maquis-ivoirien/menu')
  await page.getByRole('button', { name: 'Ajouter' }).first().click()
  await page.getByRole('link', { name: /voir le panier/i }).click()
  await page.getByRole('link', { name: /préparer ma commande/i }).click()

  await page.getByLabel('Commune / quartier').fill('Cocody, Angré')
  await page.getByLabel('Adresse de livraison').fill('Angré 8e tranche, près du carrefour')
  await page.getByLabel('Nom complet').fill('Client Test')
  await page.getByLabel('Téléphone').fill('0700000000')
  await page.getByRole('button', { name: /simuler la préparation/i }).click()

  await expect(page.getByRole('heading', { name: /votre parcours de commande est prêt/i })).toBeVisible()
  await expect(page.getByText(/aucune commande n’a été envoyée/i)).toBeVisible()
})

test('le formulaire adapte les champs au retrait et au repas sur place', async ({ page }) => {
  await page.goto('/restaurants/demo-maquis-ivoirien/menu')
  await page.getByRole('button', { name: 'Ajouter' }).first().click()
  await page.getByRole('link', { name: /voir le panier/i }).click()
  await page.getByRole('link', { name: /préparer ma commande/i }).click()

  await page.getByLabel(/à emporter/i).click()
  await expect(page.getByText(/récupérerez votre commande directement/i)).toBeVisible()
  await expect(page.getByLabel('Adresse de livraison')).toHaveCount(0)

  await page.getByLabel(/sur place/i).click()
  await expect(page.getByLabel('Numéro de table (si connu)')).toBeVisible()
})
