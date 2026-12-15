import React, { useState } from 'react';
import { Bell, CalendarDays, Home, Newspaper, Search, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { NotificationDrawer } from './NotificationDrawer';
import { UnjverseLogo } from './UnjverseLogo';

interface AppShellProps {
  children: React.ReactNode;
  onOpenCalendar?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({ children, onOpenCalendar }) => {
  const { currentUser, notifications } = useUnjverse();
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const unreadCount = notifications.filter(
    (n) =>
      !n.isRead &&
      (n.userId === 'all' || (currentUser && n.userId === currentUser.id))
  ).length;

  const isBeranda = location.pathname === '/' || location.pathname === '/beranda';
  const isSearch = location.pathname.startsWith('/search');
  const isPress = location.pathname.startsWith('/press-release');
  const isProfil = location.pathname.startsWith('/profil');

  // Guest clicking Profil goes to Login / Pilih Peran screen
  const handleProfileClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!currentUser) {
      navigate('/pilih-peran');
      return;
    }
    navigate('/profil');
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#0B2E22] flex flex-col pb-20 md:pb-8 overflow-x-hidden">
      {/* Top Dark Green Header */}
      <header className="sticky top-0 z-30 bg-[#0D3B28] text-white shadow-sm">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-5 min-w-0">
            <Link
              to="/"
              className="focus-visible:outline-2 focus-visible:outline-[#F7DC3D] rounded-lg shrink-0"
            >
              <UnjverseLogo variant="light" size="sm" />
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isBeranda
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                Beranda
              </Link>
              <Link
                to="/search"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isSearch
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                Cari Event
              </Link>
              <Link
                to="/press-release"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isPress
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                Press Release
              </Link>
              <button
                type="button"
                onClick={handleProfileClick}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isProfil
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {currentUser ? 'Profil' : 'Masuk / Profil'}
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenCalendar && (
              <button
                type="button"
                onClick={onOpenCalendar}
                aria-label="Buka Kalender Event"
                className="min-w-[40px] min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
              >
                <CalendarDays className="w-4 h-4 text-[#F7DC3D]" />
                <span className="hidden sm:inline">Kalender</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label="Buka Notifikasi"
              className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5 text-white" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F7DC3D] text-[#0B2E22] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-5"
      >
        {children}
      </motion.main>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Utama"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(11,46,34,0.06)]"
      >
        <div className="grid grid-cols-4 h-16 max-w-md mx-auto">
          <Link
            to="/"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
              isBeranda ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <Home
              className={`w-5 h-5 ${
                isBeranda ? 'fill-[#085E45]/15 text-[#085E45]' : ''
              }`}
            />
            <span>Beranda</span>
          </Link>

          <Link
            to="/search"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
              isSearch ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <Search
              className={`w-5 h-5 ${
                isSearch ? 'text-[#085E45] stroke-[2.4]' : ''
              }`}
            />
            <span>Cari</span>
          </Link>

          <Link
            to="/press-release"
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
              isPress
                ? 'text-[#085E45]'
                : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <Newspaper
              className={`w-5 h-5 ${
                isPress ? 'fill-[#085E45]/15 text-[#085E45]' : ''
              }`}
            />
            <span>Press</span>
          </Link>

          <button
            type="button"
            onClick={handleProfileClick}
            className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors cursor-pointer ${
              isProfil ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <UserIcon
              className={`w-5 h-5 ${
                isProfil ? 'fill-[#085E45]/15 text-[#085E45]' : ''
              }`}
            />
            <span>Profil</span>
          </button>
        </div>
      </nav>

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};
