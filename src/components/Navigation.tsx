import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { business } from '../config/business'

export const navigation = [['inicio', 'Inicio'], ['servicios', 'Servicios'], ['proyectos', 'Proyectos'], ['precios', 'Precios'], ['proceso', 'Proceso'], ['preguntas', 'Preguntas frecuentes'], ['contacto', 'Contacto']] as const

export function Brand({ href = '#inicio' }: { href?: string }) {
  return <a className="brand" href={href} aria-label={business.name + ' · Inicio'}><img src={business.brand.mark} width="36" height="36" alt="" /><span>{business.name}</span></a>
}

export function Navigation() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const menu = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 16)
      const visible = [...navigation].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 132)
      setActive(visible?.[0] ?? 'inicio')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <header className={`site-header ${scrolled ? 'scrolled' : ''}`} onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); menu.current?.focus() }
  }}>
    <div className="container nav-container">
      <Brand />
      <button type="button" className="menu-toggle" ref={menu} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>{open ? <X /> : <Menu />}</button>
      <nav id="main-nav" aria-label="Navegación principal" className={open ? 'open' : ''}>
        {navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
        <a href="#cotizador" onClick={() => setOpen(false)} className="button primary nav-cta">Cotizar proyecto <ArrowUpRight size={16} /></a>
      </nav>
    </div>
  </header>
}
