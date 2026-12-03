import { test, expect } from '@playwright/test'

test.describe('Lead magnet temporairement indisponible', () => {
  test('masque les formulaires sur l’accueil, le Journal et les articles', async ({ page }) => {
    for (const path of ['/', '/journal', '/journal/apres-la-mao-lia']) {
      await page.goto(path)
      await expect(page.locator('[data-testid="lead-magnet-form"], #lead-name')).toHaveCount(0)
    }
  })

  test('explique l’indisponibilité sans proposer le téléchargement absent', async ({ page }) => {
    await page.goto('/thank-you')
    await expect(page.getByText('L’extrait officiel du manuel LES ZIKOS® est momentanément indisponible.')).toBeVisible()
    await expect(page.locator('a[href="/lead-magnet.pdf"]')).toHaveCount(0)
  })
})

// ─────────────────────────────────────────────
// Suite 2 : API /api/lead-magnet — Endpoint
// ─────────────────────────────────────────────
test.describe('API /api/lead-magnet', () => {
  test('retourne 400 si email manquant', async ({ request }) => {
    const res = await request.post('/api/lead-magnet', {
      data: { name: 'Test' },
    })
    expect(res.status()).toBe(400)
    const body = await res.json()
    expect(body).toHaveProperty('error')
  })

  test('retourne 400 si nom trop court', async ({ request }) => {
    const res = await request.post('/api/lead-magnet', {
      data: { name: 'A', email: 'test@test.com' },
    })
    expect(res.status()).toBe(400)
  })

  test('retourne 405 si méthode GET', async ({ request }) => {
    const res = await request.get('/api/lead-magnet')
    expect(res.status()).toBe(405)
  })

  test('retourne 200 avec un payload valide', async ({ request }) => {
    const res = await request.post('/api/lead-magnet', {
      data: { name: 'Test User', email: `test+${Date.now()}@hervenanfang.art` },
    })
    // 200 même si email non configuré (non-bloquant)
    expect(res.status()).toBe(200)
    const body = await res.json()
    expect(body.success).toBe(true)
  })
})

// ─────────────────────────────────────────────
// Suite 3 : API /api/track-event — Endpoint
// ─────────────────────────────────────────────
test.describe('API /api/track-event', () => {
  test('retourne 400 si event manquant', async ({ request }) => {
    const res = await request.post('/api/track-event', { data: {} })
    expect(res.status()).toBe(400)
  })

  test('retourne 200 avec event valide', async ({ request }) => {
    const res = await request.post('/api/track-event', {
      data: { event: 'test_event', params: { source: 'playwright' } },
    })
    // 200 même si GA4 non configuré
    expect(res.status()).toBe(200)
  })
})
