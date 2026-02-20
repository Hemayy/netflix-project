import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Main navigation bar with logo, search slot (used by parent), and logout.
 */
export default function Navbar({ searchSlot }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-netflix-dark/95 backdrop-blur border-b border-gray-800">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14 sm:h-16">
        <Link to="/dashboard" className="flex items-center gap-2 shrink-0">
          <span
            className="text-2xl sm:text-3xl font-bold text-netflix-red"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            NETFLIX
          </span>
        </Link>
        <div className="flex-1 max-w-xl mx-4 hidden sm:block">{searchSlot}</div>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm truncate max-w-[120px] sm:max-w-[180px]" title={user?.email}>
            {user?.name || user?.email}
          </span>
          <button
            onClick={logout}
            className="px-4 py-2 rounded text-sm font-medium bg-netflix-red hover:bg-red-600 text-white transition"
          >
            Logout
          </button>
        </div>
      </nav>
      {/* Mobile search below navbar */}
      <div className="sm:hidden px-4 pb-3">{searchSlot}</div>
    </header>
  );
}
