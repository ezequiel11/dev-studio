import { test, expect, type Page } from '@playwright/test'
import { business } from '../../src/config/business'

async function useContactChannels(page: Page, channels: Pick<typeof business, 'whatsapp' | 'email'>) {
  await page.route(/\/src\/config\/business\.ts(?:\?.*)?$/, route => route.fulfill({
    contentType: 'application/javascript',
    body: `export const business = ${JSON.stringify({ ...business, ...channels })}`,
  }))
  await page.reload()
}

test.beforeEach(async ({ page }) => { await page.goto('/') })

test('navega por escritorio y muestra el proyecto en un diálogo accesible', async ({ page }) => {
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Proyectos' }).click()
  await expect(page).toHaveURL(/#proyectos$/)
  const details = page.getByRole('button', { name: 'Ver detalles de Sistema de gestión de pedidos' })
  await details.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(details).toBeFocused()
  await page.getByRole('link', { name: 'Quiero algo similar' }).first().click()
  await expect(page.getByRole('radio', { name: 'Sistema administrativo' })).toBeChecked()
})

test('completa una cotización, valida selección y copia el resumen', async ({ page, context }) => {
  await useContactChannels(page, { whatsapp: '', email: '' })
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('link', { name: 'Cotizar mi proyecto' }).click()
  const quote = page.locator('#cotizador')
  await quote.getByRole('button', { name: 'Continuar' }).click()
  await expect(quote.getByRole('alert')).toBeVisible()
  await page.getByRole('link', { name: 'Cotizar servicio: Tiendas y catálogos digitales' }).click()
  await expect(quote.getByRole('radio', { name: 'Catálogo digital' })).toBeChecked()
  await quote.getByRole('button', { name: 'Continuar' }).click()
  await expect(quote.getByRole('checkbox', { name: /Catálogo de productos/ })).toBeDisabled()
  await quote.getByRole('checkbox', { name: 'Inventario' }).check()
  await quote.getByRole('button', { name: 'Volver' }).click()
  await quote.getByRole('button', { name: 'Continuar' }).click()
  await expect(quote.getByRole('checkbox', { name: 'Inventario' })).toBeChecked()
  await quote.getByRole('button', { name: 'Continuar' }).click()
  await quote.getByLabel('Nombre', { exact: true }).fill('Andrea Peña')
  await quote.getByLabel('Nombre del negocio').fill('Estudio Álamo')
  await quote.getByLabel('Giro del negocio').selectOption('Comercio')
  await quote.getByLabel('Contacto preferido').selectOption('WhatsApp')
  await quote.getByLabel('Tiempo esperado').selectOption('Por definir')
  await quote.getByLabel('Presupuesto estimado').selectOption('Por definir')
  await quote.getByRole('button', { name: 'Ver estimación' }).click()
  await expect(quote.getByText('$8,900 MXN – $16,200 MXN')).toBeVisible()
  await expect(quote.getByRole('link', { name: 'Enviar por WhatsApp' })).toHaveCount(0)
  await quote.getByRole('button', { name: 'Copiar resumen' }).click()
  await expect(quote.getByRole('status')).toHaveText('Resumen copiado.')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Negocio: Estudio Álamo')
})

test('valida el contacto, genera resumen y publica el enlace externo configurado', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  const contact = page.locator('#contacto')
  await contact.getByRole('button', { name: 'Preparar mi mensaje' }).click()
  await expect(contact.getByLabel('Nombre', { exact: true })).toBeFocused()
  await contact.getByLabel('Nombre', { exact: true }).fill('Andrea')
  await contact.getByLabel('Correo electrónico').fill('andrea@example.com')
  await contact.getByLabel('Nombre del negocio').fill('Taller Álamo')
  await contact.getByLabel('Servicio de interés').selectOption('Páginas web')
  await contact.getByLabel('Cuéntame qué necesitas').fill('Un sitio web para mi taller.')
  await contact.getByRole('button', { name: 'Preparar mi mensaje' }).click()
  await contact.getByRole('button', { name: 'Copiar resumen' }).click()
  await expect(contact.getByRole('status')).toHaveText('Resumen copiado.')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Correo: andrea@example.com')
  await expect(page.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/ezequiel11')
})

test('navega y cierra el menú en un celular', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const toggle = page.getByRole('button', { name: 'Abrir menú' })
  await toggle.click()
  await page.getByRole('navigation', { name: 'Navegación principal' }).getByRole('link', { name: 'Preguntas frecuentes' }).click()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(page).toHaveURL(/#preguntas$/)
  await page.getByText('¿Mi página funcionará en celulares?').click()
  await expect(page.getByText('Sí. El diseño se adapta a celulares', { exact: false })).toBeVisible()
})

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test(`diseño sin desbordamiento a ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.getByLabel('Periodo de la demostración')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  })
}

test('genera enlaces de WhatsApp y correo con una configuración de prueba aislada', async ({ page }) => {
  await useContactChannels(page, { whatsapp: '525500000000', email: 'cotizaciones@example.test' })
  const contact = page.locator('#contacto')
  await contact.getByLabel('Nombre', { exact: true }).fill('María & Luz')
  await contact.getByLabel('Correo electrónico').fill('cliente@example.test')
  await contact.getByLabel('Nombre del negocio').fill('Té #1')
  await contact.getByLabel('Servicio de interés').selectOption('Páginas web')
  await contact.getByLabel('Cuéntame qué necesitas').fill('Un catálogo para vender té.')
  await contact.getByRole('button', { name: 'Preparar mi mensaje' }).click()

  const whatsapp = new URL((await contact.getByRole('link', { name: 'Enviar por WhatsApp' }).getAttribute('href'))!)
  expect(whatsapp.origin + whatsapp.pathname).toBe('https://wa.me/525500000000')
  expect(whatsapp.searchParams.get('text')).toContain('Negocio: Té #1')
  const email = new URL((await contact.getByRole('link', { name: 'Enviar por correo' }).getAttribute('href'))!)
  expect(email.pathname).toBe('cotizaciones@example.test')
  expect(email.searchParams.get('body')).toContain('Nombre: María & Luz')
  await expect(page.getByRole('link', { name: 'Abrir WhatsApp' })).toBeVisible()
})
