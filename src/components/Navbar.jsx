import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import Button from './Button.jsx'
import { brand } from '../data/brand.js'

const links = [
  ['Menu', '#menu'],
  ['Paket', '#bento'],
  ['Cerita', '#story'],
  ['Kontak', '#footer'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className={`nav${open ? ' nav-open' : ''}`}>
      <Logo />
      <ul>
        {links.map(([label, href]) => (
          <li key={label}>
            <a href={href} onClick={() => setOpen(false)}>{label}</a>
          </li>
        ))}
        <li className="nav-mobile-cta">
          <a href="#booking" onClick={() => setOpen(false)}>Booking Meja</a>
        </li>
      </ul>
      <span className="nav-hours">● Open · {brand.hours}</span>
      <div className="nav-actions">
        <Button href="#booking">Booking Meja</Button>
        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </nav>
  )
}