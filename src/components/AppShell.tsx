import React, { useState } from 'react';
import { Bell, CalendarDays, Home, Newspaper, User as UserIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { pageVariants, SPRING_SNAPPY } from '../utils/motion';
import { CalendarModal } from './CalendarModal';
import { NotificationDrawer } from './NotificationDrawer';
import { UnjverseLogo } from './UnjverseLogo';

interface AppShellProps {
  children?: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    currentUser,
    notifications,
    calendarOpen,
    openCalendar,
    closeCalendar,
    selectedCalendarDate,
    setSelectedCalendarDate,
  } = useUnjverse();
  const [notifOpen, setNotifOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const unreadCount = notifications.filter(
    (n) =>
      !n.isRead &&
      (n.userId === 'all' || (currentUser && n.userId === currentUser.id))
  ).length;

  const isBeranda =
    location.pathname === '/' ||
    location.pathname === '/beranda' ||
    location.pathname.startsWith('/event/') ||
    location.pathname.startsWith('/checkout/') ||
    location.pathname.startsWith('/upload-event');
  const isPress = location.pathname.startsWith('/press-release');
  const isProfil = location.pathname.startsWith('/profil');

  const showCalendarTrigger = location.pathname === '/';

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
    <div className="min-h-dvh w-full max-w-full bg-[#F7F8F4] text-[#0B2E22] flex flex-col pb-20 md:pb-8 overflow-x-clip">
      {/* Top Dark Green Header with Seamless Transparent Logo */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[#0D3B28] via-[#0B4732] to-[#085E45] text-white shadow-sm">
        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2.5 min-w-0">
          <div className="flex items-center gap-5 min-w-0">
            <Link
              to="/"
              className="focus-visible:outline-2 focus-visible:outline-[#F7DC3D] rounded-lg shrink-0 flex items-center"
            >
              <UnjverseLogo variant="light" size="sm" />
            </Link>

            {/* Desktop navigation: 3 main destinations matching mobile bottom nav */}
            <nav className="hidden md:flex items-center gap-1.5">
              <Link
                to="/"
                className={`relative isolate px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  isBeranda ? 'text-[#F7DC3D]' : 'text-white/85 hover:text-white'
                }`}
              >
                {isBeranda && (
                  <motion.span
                    layoutId="desktopNavPill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-xl bg-white/15 z-0"
                  />
                )}
                <span className="relative z-10">Beranda</span>
              </Link>
              <Link
                to="/press-release"
                className={`relative isolate px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  isPress ? 'text-[#F7DC3D]' : 'text-white/85 hover:text-white'
                }`}
              >
                {isPress && (
                  <motion.span
                    layoutId="desktopNavPill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-xl bg-white/15 z-0"
                  />
                )}
                <span className="relative z-10">Press Release</span>
              </Link>
              <button
                type="button"
                onClick={handleProfileClick}
                className={`relative isolate px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isProfil ? 'text-[#F7DC3D]' : 'text-white/85 hover:text-white'
                }`}
              >
                {isProfil && (
                  <motion.span
                    layoutId="desktopNavPill"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-xl bg-white/15 z-0"
                  />
                )}
                <span className="relative z-10">{currentUser ? 'Profil' : 'Masuk / Profil'}</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {showCalendarTrigger && (
              <motion.button
                whileTap={{ scale: 0.94 }}
                type="button"
                onClick={openCalendar}
                aria-label="Buka Kalender Event"
                className="min-w-[40px] min-h-[40px] px-2.5 sm:px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer"
              >
                <CalendarDays className="w-4 h-4 text-[#F7DC3D]" />
                <span className="hidden sm:inline">Kalender</span>
              </motion.button>
            )}

            <motion.button
              whileTap={{ scale: 0.92 }}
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
            </motion.button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-3.5 sm:pt-5 min-w-0">
        {children ? (
          children
        ) : (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full min-w-0"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar — Strictly 3 Tabs: Beranda, Press Release, Profil */}
      <nav
        aria-label="Navigasi Utama"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-[0_-4px_24px_rgba(11,46,34,0.08)]"
      >
        <div className="grid grid-cols-3 h-16 max-w-md mx-auto px-2">
          <Link
            to="/"
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
              isBeranda ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            {isBeranda && (
              <motion.span
                layoutId="mobileNavIndicator"
                transition={SPRING_SNAPPY}
                className="w-10 h-1 rounded-full bg-[#085E45] absolute top-0"
              />
            )}
            <motion.div
              animate={{ scale: isBeranda ? 1.08 : 1, y: isBeranda ? -1 : 0 }}
              transition={SPRING_SNAPPY}
            >
              <Home
                className={`w-5 h-5 ${
                  isBeranda ? 'fill-[#085E45]/15 text-[#085E45]' : ''
                }`}
              />
            </motion.div>
            <span>Beranda</span>
          </Link>

          <Link
            to="/press-release"
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
              isPress ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            {isPress && (
              <motion.span
                layoutId="mobileNavIndicator"
                transition={SPRING_SNAPPY}
                className="w-10 h-1 rounded-full bg-[#085E45] absolute top-0"
              />
            )}
            <motion.div
              animate={{ scale: isPress ? 1.08 : 1, y: isPress ? -1 : 0 }}
              transition={SPRING_SNAPPY}
            >
              <Newspaper
                className={`w-5 h-5 ${
                  isPress ? 'fill-[#085E45]/15 text-[#085E45]' : ''
                }`}
              />
            </motion.div>
            <span>Press Release</span>
          </Link>

          <button
            type="button"
            onClick={handleProfileClick}
            className={`relative flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              isProfil ? 'text-[#085E45]' : 'text-slate-500 hover:text-[#085E45]'
            }`}
          >
            {isProfil && (
              <motion.span
                layoutId="mobileNavIndicator"
                transition={SPRING_SNAPPY}
                className="w-10 h-1 rounded-full bg-[#085E45] absolute top-0"
              />
            )}
            <motion.div
              animate={{ scale: isProfil ? 1.08 : 1, y: isProfil ? -1 : 0 }}
              transition={SPRING_SNAPPY}
            >
              <UserIcon
                className={`w-5 h-5 ${
                  isProfil ? 'fill-[#085E45]/15 text-[#085E45]' : ''
                }`}
              />
            </motion.div>
            <span>Profil</span>
          </button>
        </div>
      </nav>

      <CalendarModal
        isOpen={calendarOpen}
        onClose={closeCalendar}
        selectedDate={selectedCalendarDate}
        onSelectDate={setSelectedCalendarDate}
      />

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};
