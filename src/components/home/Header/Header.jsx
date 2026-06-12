import { navLinks } from '@/constants/navigation'
import './Header.css'
import logo from "@/assets/icons/logo.png";

export function Header({ variant = 'light' }) {
  return (
    <header className={`site-header site-header--${variant}`}>
      <a className="site-header__logo" href="/" aria-label="RxMen home">
        <img src={logo} alt="RxMen logo" className="site-header__logo-image" />
      </a>

      <nav className="site-header__nav" aria-label="Primary">
        <ul className="site-header__nav-list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a className="site-header__nav-link" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a className="site-header__cta" href="#speak-to-sales">
        Speak to sales
      </a>
    </header>
  )
}
