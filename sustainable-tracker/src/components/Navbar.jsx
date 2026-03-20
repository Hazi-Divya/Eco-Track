import { Bell as BellIcon, Search as SearchIcon, Menu, X, Leaf, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../lib/ThemeContext';

export default function Navbar({ toggleSidebar, isSidebarOpen }) {
  const { theme, toggleTheme } = useTheme();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  return (
    <header className="bg-card border-b border-gray-100 h-16 flex items-center justify-between px-4 md:px-6 z-10 sticky top-0">
      
      {/* Left side: Logo (mobile only) and Search (desktop) */}
      <div className="flex items-center gap-4 flex-1">
        <Link to="/" className="flex items-center gap-2 lg:hidden">
          <div className="p-1.5 bg-primary/10 rounded-lg">
            <Leaf className="text-primary h-5 w-5" />
          </div>
          <span className="text-lg font-heading font-bold text-text-dark">EcoTrack</span>
        </Link>

        <div className="relative hidden md:block">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="pl-10 pr-4 py-2 bg-background border-none rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 w-64 transition-all"
          />
        </div>
      </div>
      
      {/* Right side: Theme Toggle, Notifications, Profile, Mobile Menu Toggle */}
      <div className="flex items-center justify-end gap-2 sm:gap-4 flex-1">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-gray-50 transition-colors text-text-light hover:text-text-dark"
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <Link to="/notifications" className="relative p-2 rounded-full hover:bg-gray-50 transition-colors">
          <BellIcon className="h-5 w-5 text-text-light hover:text-text-dark" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
        </Link>
        
        <div className="flex items-center gap-2 sm:gap-3 pl-2 sm:pl-4 border-l border-gray-100">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text-dark">{user?.name || 'User'}</p>
            <p className="text-xs text-text-light">{user?.level || 'Eco Champion'}</p>
          </div>
          <Link to="/profile" className="h-9 w-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium border border-primary/30 hover:bg-primary/30 transition-colors uppercase">
            {user?.name ? user.name.substring(0, 2) : 'US'}
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-2 rounded-lg bg-gray-50 text-text-dark hover:bg-gray-100 transition-colors ml-1"
          onClick={toggleSidebar}
        >
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </header>
  );
}
