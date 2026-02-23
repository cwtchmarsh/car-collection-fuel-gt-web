import { CarFront, ChartNoAxesCombined, GitCompareArrows, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Garage', icon: CarFront },
  { to: '/compare', label: 'Compare', icon: GitCompareArrows },
  { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export const Sidebar = () => (
  <aside className="sidebar">
    <div>
      <p className="eyebrow">MY GARAGE</p>
      <h1>Telemetry Suite</h1>
    </div>
    <nav>
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
          <Icon size={17} /> {label}
        </NavLink>
      ))}
    </nav>
  </aside>
);
