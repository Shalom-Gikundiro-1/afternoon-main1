import { NavLink } from 'react-router-dom';

const links = [
  { label: 'Users',    icon: '👥', path: '/dashboard/users' },
  { label: 'Orders',   icon: '📦', path: '/dashboard/orders' },
  { label: 'Products', icon: '👔', path: '/dashboard/products' },
  { label: 'Shops',    icon: '🏪', path: '/dashboard/shops' },
];

const bottomLinks = [
  { label: 'Notifications', icon: '🔔', path: '/dashboard/notifications' },
  { label: 'Settings',      icon: '⚙️', path: '/dashboard/settings' },
];

const linkCls = ({ isActive }) =>
  `flex items-center gap-2 px-5 py-[0.7rem] text-[0.95rem] no-underline transition-colors ${
    isActive ? 'bg-[#667eea] text-white' : 'text-[#aaa] hover:bg-[#2d2d3f] hover:text-white'
  }`;

export default function Sidebar() {
  return (
    <aside className="w-60 min-h-screen bg-[#1e1e2d] text-[#aaa] flex flex-col shrink-0">
      <div className="px-5 py-6 text-xl font-bold text-white border-b border-[#2d2d3f]">
        Style Confidently
      </div>
      <nav className="flex flex-col py-4 gap-0.5 flex-1">
        {links.map((link) => (
          <NavLink key={link.path} to={link.path} className={linkCls}>
            {link.icon} {link.label}
          </NavLink>
        ))}
      </nav>
      <div className="flex flex-col py-2 border-t border-[#2d2d3f] gap-0.5">
        {bottomLinks.map((link) => (
          <NavLink key={link.path} to={link.path} className={linkCls}>
            {link.icon} {link.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
