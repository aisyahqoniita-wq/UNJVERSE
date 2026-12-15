import React from 'react';
import {
  Bell,
  Bookmark,
  Calendar,
  CheckCheck,
  CreditCard,
  Megaphone,
  Newspaper,
  Ticket,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useUnjverse } from '../context/UnjverseContext';
import { AppNotification } from '../types/unjverse';
import { backdropVariants, drawerVariants } from '../utils/motion';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ICON_MAP: Record<AppNotification['type'], React.ReactNode> = {
  save: <Bookmark className="w-4 h-4 text-[#085E45]" />,
  payment: <CreditCard className="w-4 h-4 text-[#085E45]" />,
  ticket: <Ticket className="w-4 h-4 text-[#085E45]" />,
  publish: <Megaphone className="w-4 h-4 text-[#085E45]" />,
  schedule: <Calendar className="w-4 h-4 text-[#085E45]" />,
  press: <Newspaper className="w-4 h-4 text-[#085E45]" />,
};

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const { notifications, currentUser, markNotificationRead, markAllNotificationsRead } =
    useUnjverse();

  const visibleNotifs = notifications.filter(
    (n) => n.userId === 'all' || (currentUser && n.userId === currentUser.id)
  );
  const unreadCount = visibleNotifs.filter((n) => !n.isRead).length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-50 flex justify-end bg-[#0B2E22]/50 backdrop-blur-xs"
        >
          <motion.div
            variants={drawerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-white h-full shadow-2xl flex flex-col border-l border-[#085E45]/10"
            role="dialog"
            aria-label="Notifikasi UNJVERSE"
          >
            <div className="bg-[#085E45] text-white px-4 sm:px-5 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <Bell className="w-5 h-5 text-[#F7DC3D] shrink-0" />
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-base leading-tight">
                    Notifikasi
                  </h2>
                  <p className="text-xs text-white/80">
                    {unreadCount > 0 ? `${unreadCount} belum dibaca` : 'Semua telah dibaca'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-medium text-[#F7DC3D] hover:underline flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CheckCheck className="w-3.5 h-3.5" />
                    Tandai Semua
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Tutup Notifikasi"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
              {visibleNotifs.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-sm">
                  Belum ada notifikasi aktivitas.
                </div>
              ) : (
                visibleNotifs.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => markNotificationRead(n.id)}
                    className={`w-full text-left px-4 sm:px-5 py-4 flex items-start gap-3 transition-colors cursor-pointer ${
                      n.isRead ? 'bg-white hover:bg-slate-50' : 'bg-[#F7DC3D]/10 hover:bg-[#F7DC3D]/20'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#085E45]/10 flex items-center justify-center shrink-0 mt-0.5">
                      {ICON_MAP[n.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display font-semibold text-sm text-[#0B2E22] truncate">
                          {n.title}
                        </p>
                        {!n.isRead && (
                          <span className="text-[11px] font-semibold text-[#085E45] shrink-0">
                            Baru
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {n.description}
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1.5">{n.timestamp}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
