import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Package, FolderTree, Activity } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', path: '/products', icon: Package },
    { name: 'Categories', path: '/categories', icon: FolderTree },
    { name: 'Transactions', path: '/transactions', icon: Activity },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col h-full">
      <div className="h-16 flex items-center justify-center border-b border-border px-6">
        <h1 className="text-lg font-black tracking-[0.2em] text-foreground w-full text-center">
          GESTION<span className="text-muted-foreground">STOCK</span>
        </h1>
      </div>
      
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary text-primary-foreground' 
                    : 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground'
                }`
              }
            >
              <Icon size={18} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-border text-xs font-medium text-muted-foreground tracking-widest text-center uppercase">
        System v1.0.0
      </div>
    </aside>
  );
};

export default Sidebar;