import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'
import App from '../src/App'

it('conecta la navegación principal con las secciones y controla el menú', async () => {
  const user = userEvent.setup()
  render(<App />)
  const menu = screen.getByRole('button', { name: 'Abrir menú' })
  await user.click(menu)
  expect(menu).toHaveAttribute('aria-expanded', 'true')
  const nav = screen.getByRole('navigation', { name: 'Navegación principal' })
  expect(within(nav).getByRole('link', { name: 'Proyectos' })).toHaveAttribute('href', '#proyectos')
  await user.keyboard('{Escape}')
  expect(menu).toHaveAttribute('aria-expanded', 'false')
  expect(menu).toHaveFocus()
})

it('preselecciona servicios y precios en el cotizador', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('link', { name: 'Cotizar servicio: Inteligencia artificial' }))
  expect(screen.getByRole('radio', { name: 'Aplicación personalizada' })).toBeChecked()
  await user.click(screen.getByRole('button', { name: 'Continuar' }))
  expect(screen.getByRole('checkbox', { name: 'Inteligencia artificial' })).toBeChecked()
  await user.click(screen.getByRole('link', { name: 'Cotizar Landing Page' }))
  expect(screen.getByRole('radio', { name: 'Landing page' })).toBeChecked()
  expect(screen.getByText('$2,500 MXN')).toBeVisible()
})

it('abre los detalles del portafolio y cambia el periodo ilustrativo', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.selectOptions(screen.getByLabelText('Periodo de la demostración'), '30 días')
  expect(screen.getByText('$92,410')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Ver detalles de Sistema de gestión de pedidos' }))
  const dialog = screen.getByRole('dialog', { name: 'Sistema de gestión de pedidos' })
  expect(within(dialog).getByRole('heading', { name: 'La solución' })).toBeVisible()
  await user.click(within(dialog).getByRole('button', { name: 'Cerrar ventana' }))
  expect(screen.queryByRole('dialog')).toBeNull()
})

it('valida el cotizador, permite regresar y reinicia las selecciones', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Continuar' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Selecciona un tipo')
  await user.click(screen.getByRole('radio', { name: 'Landing page' }))
  await user.click(screen.getByRole('button', { name: 'Continuar' }))
  expect(screen.getByRole('checkbox', { name: /Integración con WhatsApp/ })).toBeDisabled()
  await user.click(screen.getByRole('button', { name: 'Volver' }))
  expect(screen.getByRole('radio', { name: 'Landing page' })).toBeChecked()
  await user.click(screen.getByRole('button', { name: 'Reiniciar' }))
  expect(screen.getByRole('radio', { name: 'Landing page' })).not.toBeChecked()
})

it('expande preguntas y prepara un contacto con opción de copiar', async () => {
  const user = userEvent.setup()
  render(<App />)
  const question = screen.getByText('¿Cuánto cuesta una página web?')
  await user.click(question)
  expect(question.closest('details')).toHaveAttribute('open')
  const contact = within(document.getElementById('contacto')!)
  fireEvent.change(contact.getByLabelText('Nombre', { exact: true }), { target: { value: 'Nadia' } })
  fireEvent.change(contact.getByLabelText('Correo electrónico'), { target: { value: 'nadia@example.com' } })
  fireEvent.change(contact.getByLabelText('Nombre del negocio'), { target: { value: 'Papelería' } })
  await user.selectOptions(contact.getByLabelText('Servicio de interés'), 'Páginas web')
  fireEvent.change(contact.getByLabelText('Cuéntame qué necesitas'), { target: { value: 'Una página para mi negocio.' } })
  await user.click(contact.getByRole('button', { name: 'Preparar mi mensaje' }))
  expect(contact.getByRole('button', { name: 'Copiar resumen' })).toBeVisible()
})
