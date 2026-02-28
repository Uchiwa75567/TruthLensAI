import { Menu, SunMoon, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button } from '../ui/Button';
import { useTheme } from '../../hooks/useTheme';

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Analyze' },
  { to: '/admin', label: 'Analytics' },
  { to: '/ethics', label: 'Ethics' },
];

export const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 md:px-6">
        <NavLink to="/" className="flex items-center gap-2">
          <img src="/logo__hackaton.png" alt="TruthLens AI logo" className="h-20 w-auto object-contain" />
        </NavLink>

        <nav className="hidden gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm transition-colors ${
                  isActive ? 'bg-electric-blue/20 text-electric-blue' : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" onClick={toggleTheme} className="gap-2">
            <SunMoon size={16} />
            <span className="hidden md:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </Button>
          <Button variant="ghost" onClick={() => setOpen((prev) => !prev)} className="md:hidden">
            {open ? <X size={16} /> : <Menu size={16} />}
          </Button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 px-4 py-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm transition-colors ${
                    isActive ? 'bg-electric-blue/20 text-electric-blue' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
