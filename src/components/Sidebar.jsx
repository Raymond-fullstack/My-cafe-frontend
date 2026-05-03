import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  ShieldCheck, 
  UserCircle, 
  LogOut, 
  LayoutDashboard,
  X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', roles: ['USER', 'STAFF', 'CASHIER', 'MANAGER'] },
    { name: 'Users', icon: Users, path: '/manager/users', roles: ['MANAGER'] },
    { name: 'Staff Members', icon: ShieldCheck, path: '/manager/staff', roles: ['MANAGER'] },
    { name: 'My Profile', icon: UserCircle, path: '/profile', roles: ['USER', 'STAFF', 'CASHIER', 'MANAGER'] },
  ];

  const filteredMenu = menuItems.filter(item => user && item.roles.includes(user.role));

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <aside className={cn(
      "w-sidebar-width bg-white h-screen fixed left-0 top-0 border-r border-slate-200 flex flex-col z-50 transition-transform duration-300 lg:translate-x-0",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="p-6 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl">C</div>
          <span className="font-bold text-xl tracking-tight text-slate-800">CampusDine</span>
        </div>
        <button 
          onClick={onClose}
          className="lg:hidden p-2 text-slate-400 hover:bg-slate-50 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2 px-3">Main Menu</div>
        {filteredMenu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            onClick={handleLinkClick}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm",
              location.pathname === item.path 
                ? "bg-secondary-container text-secondary" 
                : "text-slate-500 hover:bg-slate-50"
            )}
          >
            <item.icon className="w-5 h-5" />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-sky-200 flex items-center justify-center text-sky-700 font-bold overflow-hidden flex-shrink-0">
            {user?.fullName[0]}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate text-slate-800">{user?.fullName}</p>
            <p className="text-[10px] text-slate-500 uppercase font-medium">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={() => {
            logout();
            handleLinkClick();
          }}
          className="flex w-full items-center gap-3 px-3 py-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all font-medium text-sm"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
