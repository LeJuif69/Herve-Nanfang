import { expect, test } from '@playwright/test'

test('homepage presents the validated signature, four poles, and corrected credentials', async ({ page }) => {
  await page.goto('/')
  const body = page.locator('body')

  await expect(body).toContainText('Créer · Comprendre · Transmettre · Innover')
  await expect(body).toContainText('Quatre pôles complémentaires')
  await expect(body).toContainText('Le Musicologue')
  await expect(body).toContainText('441 titres documentés')
  await expect(body).toContainText('INMAAC')
  await expect(body).toContainText('Université d’Abomey-Calavi')
  await expect(body).not.toContainText('Lead Magnet')
  await expect(body).not.toContainText('5 disciplines')
  await expect(body).not.toContainText('48h')
  await expect(body).not.toContainText('LES ZIKOS®')
  await expect(body).not.toContainText('Université de Yaoundé I')
})

test('newsletter opt-ins render Musicien Augmenté without emphasis markup', async ({ page }) => {
  for (const path of ['/contact', '/reservation']) {
    await page.goto(path)
    const optIn = page.locator('label').filter({ hasText: 'carnets de recherche' })

    await expect(optIn).toContainText('Musicien Augmenté™')
    await expect(optIn.locator('em')).toHaveCount(0)
  }
})

test('career timeline adds the verified 2017 degree and derives its count', async ({ page }) => {
  await page.goto('/a-propos')
  const body = page.locator('body')

  await expect(page.getByRole('button', { name: 'Toutes les étapes (8)' })).toBeVisible()
  await expect(body).toContainText('Jalon n° 8 / 8')
  await expect(body).toContainText('2017')
  await expect(body).toContainText('Master II en Musicologie')
  await expect(body).toContainText('INMAAC')
  await expect(body).toContainText('Université d’Abomey-Calavi')
  await expect(body).not.toContainText('Université de Yaoundé I')
})

test('research and journal copy avoids stale series and article counts', async ({ page }) => {
  await page.goto('/culture-recherche')
  const seriesStat = page.getByText('Séries du Journal').locator('..')
  await expect(seriesStat).toContainText('8')

  await page.goto('/journal')
  await expect(page.locator('body')).toContainText('Les articles pour approfondir')
  await expect(page.locator('body')).not.toContainText('Douze articles pour approfondir')

  await page.goto('/ia-technologie')
  await expect(page.getByRole('link', { name: 'Lire les articles du Journal' })).toBeVisible()
})

test('legal marks use ™ and not unverified ® registrations', async ({ page }) => {
  await page.goto('/mentions-legales')
  const body = page.locator('body')
  await expect(body).toContainText('LES ZIKOS™')
  await expect(body).toContainText('hello@hervenanfang.art')
  await expect(page.getByRole('link', { name: 'squarespace.com' })).toHaveAttribute(
    'href',
    'https://www.squarespace.com',
  )
  await expect(page.getByRole('link', { name: 'vercel.com' })).toHaveAttribute(
    'href',
    'https://vercel.com',
  )
  await expect(body).not.toContainText('Document à valider juridiquement')
  await expect(body).not.toContainText('®')
  await expect(body).not.toContainText('Alaiz Music')
  await expect(body).not.toContainText('Alaiz Patrimoine')
})

test('services and generated audio use accurate public labels', async ({ page }) => {
  await page.goto('/services')
  await expect(page.locator('#contenu a[href="mailto:hello@hervenanfang.art"]')).toBeVisible()
  await expect(page.locator('body')).not.toContainText('cession totale')

  await page.goto('/musique')
  await expect(page.locator('body')).toContainText('Illustration sonore générée')
  await expect(page.locator('body')).toContainText('Écouter la démonstration sonore')
})

test('thank-you page names the canonical LES ZIKOS™ deliverable', async ({ page }) => {
  await page.goto('/thank-you')
  await expect(page.locator('body')).toContainText('Extrait officiel du Manuel LES ZIKOS™')
  await expect(page.locator('body')).not.toContainText('Lead Magnet')
})
