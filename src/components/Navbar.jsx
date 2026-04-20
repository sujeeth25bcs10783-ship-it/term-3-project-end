import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { path: '/journal/new', label: 'New Entry', icon: '＋' },
  { path: '/insights', label: 'Insights', icon: '◱' },
  { path: '/profile', label: 'Profile', icon: '⚙' },
];

const Navbar = () => {
  const { user } = useAuth();

  const getInitials = () => {
    if (user?.displayName) {
      return user.displayName.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return user?.email?.[0]?.toUpperCase() || '?';
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-[var(--color-app-bg)] border-r border-[var(--color-border)] flex-col py-8 px-4 z-40">
        
        {/* Logo Area */}
        <div className="flex items-center gap-3 px-4 mb-10 text-[var(--color-text-main)]">
          <div className="w-8 h-8 rounded bg-[var(--color-primary)] flex items-center justify-center text-white font-bold">M</div>
          <span className="font-semibold text-lg tracking-tight">MindVault</span>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-1 flex-1">
          {navItems.map(({ path, label, icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-[var(--color-surface)] text-[var(--color-text-main)] border border-[var(--color-border)]' 
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-main)] hover:bg-[var(--color-surface)] border border-transparent'}`
              }
            >
              <span className="text-lg">{icon}</span>
              {label}
            </NavLink>
          ))}
        </div>

        {/* User Profile */}
        <div className="mt-auto border-t border-[var(--color-border)] pt-4 px-2 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-xs font-semibold text-[var(--color-text-main)]">
            {getInitials()}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-medium text-[var(--color-text-main)] truncate">{user?.displayName || 'User'}</span>
            <span className="text-xs text-[var(--color-text-tertiary)] truncate">{user?.email}</span>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--color-app-bg)] border-t border-[var(--color-border)] z-40 px-4 py-2 flex justify-between items-center pb-safe">
        {navItems.map(({ path, label, icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 p-2 rounded-lg transition-colors
              ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}`
            }
          >
            <span className="text-xl">{icon}</span>
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
};

export default Navbar;
