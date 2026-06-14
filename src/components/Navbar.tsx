import { NavLink } from 'react-router-dom';
import { bakery } from '../data/bakery';

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Visit' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-cream/70 border-b border-cocoa/10">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-honey to-crust shadow-inner" aria-hidden />
          <span className="font-display text-xl font-bold tracking-wide text-cocoa">{bakery.name}</span>
        </NavLink>
        <ul className="flex gap-2 sm:gap-6 text-sm font-medium">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-full transition ${
                    isActive ? 'bg-cocoa text-cream' : 'text-cocoa/80 hover:text-cocoa hover:bg-cocoa/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
