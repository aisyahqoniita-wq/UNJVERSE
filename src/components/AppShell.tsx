import React, { useState } from 'react';
import { Bell, CalendarDays, Compass, Home, Newspaper, User as UserIcon } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { NotificationDrawer } from './NotificationDrawer';
import { UnjverseLogo } from './UnjverseLogo';

interface AppShellProps {
  children: React.ReactNode;
  onOpenCalendar?: () => void;
}

export const AppShell: React.FC<AppShellProps> = ({ children, onOpenCalendar }) => {
  const { currentUser, notifications, setPendingAction } = useUnjverse();
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const unreadCount = notifications.filter(
    (n) =>
      !n.isRead &&
      (n.userId === 'all' || (currentUser && n.userId === currentUser.id))
  ).length;

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path);

  // Flowchart Jalur C: accessing Profil ("Halaman Pengguna") checks "Sudah Login?"
  const handleProfileClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setPendingAction({ type: 'profile', returnTo: '/profil' });
      navigate('/login/tamu');
      return;
    }
    navigate('/profil');
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#0B2E22] flex flex-col pb-20 md:pb-8">
      {/* Top Gradient Green Header matching PDF Design Page 3 & 7 */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[#0B2E22] via-[#085E45] to-[#0D6A4E] text-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="focus-visible:outline-2 focus-visible:outline-[#F7DC3D] rounded-lg"
            >
              <UnjverseLogo variant="light" showTagline size="sm" />
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden md:flex items-center gap-1 ml-2">
              <Link
                to="/"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive('/')
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                Home
              </Link>
              <Link
                to="/beranda"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive('/beranda')
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                Beranda
              </Link>
              <Link
                to="/press-release"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive('/press-release')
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
                  isActive('/profil')
                    ? 'bg-white/15 text-[#F7DC3D]'
                    : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                Profil
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {onOpenCalendar && (
              <button
                type="button"
                onClick={onOpenCalendar}
                aria-label="Buka Kalender Event"
                className="min-w-[40px] min-h-[40px] px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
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

            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#F7DC3D] to-[#EFC927] hover:brightness-95 text-[#0B2E22] text-xs font-bold transition-all whitespace-nowrap shadow-xs"
            >
              <Compass className="w-3.5 h-3.5" />
              Menu Utama
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6">
        {children}
      </main>

      {/* Bottom Navigation Bar for Mobile matching PDF Page 3 */}
      <nav
        aria-label="Navigasi Utama Mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(11,46,34,0.06)]"
      >
        <div className="grid grid-cols-3 h-16 max-w-md mx-auto">
          <Link
            to="/beranda"
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
              isActive('/beranda') ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <Home
              className={`w-5 h-5 ${
                isActive('/beranda') ? 'fill-[#085E45]/15 text-[#085E45]' : ''
              }`}
            />
            <span>Beranda</span>
          </Link>

          <Link
            to="/press-release"
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors ${
              isActive('/press-release')
                ? 'text-[#085E45]'
                : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <Newspaper
              className={`w-5 h-5 ${
                isActive('/press-release') ? 'fill-[#085E45]/15 text-[#085E45]' : ''
              }`}
            />
            <span>Press Release</span>
          </Link>

          <button
            type="button"
            onClick={handleProfileClick}
            className={`flex flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              isActive('/profil') ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            <UserIcon
              className={`w-5 h-5 ${
                isActive('/profil') ? 'fill-[#085E45]/15 text-[#085E45]' : ''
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
