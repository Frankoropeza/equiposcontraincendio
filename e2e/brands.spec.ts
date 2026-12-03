import { expect, test } from '@playwright/test'

test('el directorio busca marcas y combina filtros sin perder el estado', async ({
  page,
}) => {
  await page.goto('/marcas/')
  const search = page.getByRole('searchbox', { name: 'Marca o especialidad' })
  const category = page.getByRole('combobox', { name: 'Tipo de equipo' })
  await search.fill('drager')
  await expect(
    page.getByRole('link', { name: /Explorar Dräger/ }),
  ).toBeVisible()
  await expect(page.getByRole('link', { name: /Explorar Amerex/ })).toBeHidden()
  await category.selectOption('extintores')
  await expect(page.getByRole('status')).toContainText(
    'No hay coincidencias para «drager»',
  )
  await page.reload()
  await expect(search).toHaveValue('drager')
  await expect(category).toHaveValue('extintores')
  await expect(page.getByRole('status')).toContainText(
    'No hay coincidencias para «drager»',
  )
  await page.getByRole('button', { name: 'Limpiar filtros' }).click()
  await expect(
    page.getByRole('link', { name: /Explorar Amerex/ }),
  ).toBeVisible()
  await expect(search).toHaveValue('')
  await expect(page).not.toHaveURL(/\?q=/)
})

test('la ficha conserva la marca al cotizar y enlaza guías existentes', async ({
  page,
}) => {
  await page.goto('/marcas/amerex/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Amerex')
  // SEO-3M: el title es «M1 | M2 | M3» y M1 lo fija marcas-editorial.ts (campo m1).
  await expect(page).toHaveTitle(/^Amerex extintores portátiles \| /)
  await page.getByRole('link', { name: 'Antes de elegir', exact: true }).click()
  await expect(page).toHaveURL(/#seleccion$/)
  await expect(
    page.getByRole('heading', {
      name: 'Un pedido de Amerex empieza por el equipo que necesitas',
    }),
  ).toBeVisible()
  const question = page.getByText(
    '¿Puedo pedir un Amerex únicamente por su capacidad?',
    { exact: true },
  )
  await expect(question).toBeVisible()
  const structured = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents()
  expect(structured.join(' ')).toContain(
    '¿Puedo pedir un Amerex únicamente por su capacidad?',
  )
  const quote = page.getByRole('link', { name: 'Cotizar Amerex', exact: true })
  const url = new URL((await quote.getAttribute('href'))!)
  expect(url.hostname).toBe('wa.me')
  expect(url.searchParams.get('text')).toContain('Amerex')
  await expect(
    page.locator('main a[href="/productos/extintor-pqs/"]'),
  ).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  )
  expect(overflow).toBe(false)
})

test('el directorio permite navegar sin JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  })
  try {
    const page = await context.newPage()
    await page.goto('/marcas/')
    await expect(page.getByRole('searchbox')).toBeHidden()
    await page.getByRole('link', { name: /Explorar Amerex/ }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText(
      'Amerex',
    )
  } finally {
    await context.close()
  }
})
