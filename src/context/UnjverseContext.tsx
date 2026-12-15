import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_USERS,
  INITIAL_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRESS_RELEASES,
  INITIAL_SAVED_EVENTS,
  INITIAL_TEAM,
  INITIAL_TICKETS,
  INITIAL_TRANSACTIONS,
} from '../data/seedData';
import {
  AppNotification,
  CampusEvent,
  PenyelenggaraCategory,
  PendingFlowAction,
  PressRelease,
  SavedEvent,
  TamuCategory,
  TeamMember,
  Ticket,
  Transaction,
  User,
} from '../types/unjverse';

interface ContactInfo {
  email: string;
  instagram: string;
}

interface UnjverseContextValue {
  users: User[];
  currentUser: User | null;
  events: CampusEvent[];
  savedEvents: SavedEvent[];
  tickets: Ticket[];
  transactions: Transaction[];
  pressReleases: PressRelease[];
  notifications: AppNotification[];
  teamMembers: TeamMember[];
  contactInfo: ContactInfo;
  pendingAction: PendingFlowAction | null;
  toastMessage: string | null;
  setPendingAction: (action: PendingFlowAction | null) => void;
  showToast: (msg: string) => void;
  loginAsTamu: (payload: {
    name: string;
    email: string;
    phone: string;
    nim?: string;
    category: TamuCategory;
  }) => User;
  loginWithGoogleDemo: (category: TamuCategory) => User;
  loginAsPenyelenggara: (payload: {
    identifier: string;
    password: string;
    category: PenyelenggaraCategory;
  }) => { success: boolean; user?: User; error?: string };
  registerOrganizerForUpload: (payload: {
    category: PenyelenggaraCategory;
    name: string;
    nim?: string;
    email: string;
    phone: string;
  }) => User;
  logout: () => void;
  updateCurrentUser: (updates: Partial<User>) => void;
  isEventSaved: (eventId: string) => boolean;
  toggleSaveEvent: (eventId: string) => boolean;
  saveEventExplicit: (eventId: string) => void;
  purchaseTickets: (payload: {
    eventId: string;
    tierId: string;
    quantity: number;
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    paymentMethod: string;
    simulateSuccess: boolean;
  }) => { success: boolean; ticket?: Ticket; transaction?: Transaction; error?: string };
  publishOrSaveEvent: (
    eventData: Omit<CampusEvent, 'id' | 'createdAt' | 'organizerId'>,
    existingId?: string,
    simulatePaymentSuccess?: boolean,
    paymentMethod?: string,
    publicationFee?: number
  ) => { success: boolean; event?: CampusEvent; error?: string };
  saveOrPublishPressRelease: (
    prData: Omit<PressRelease, 'id' | 'createdAt' | 'authorId' | 'authorName'>,
    existingId?: string
  ) => PressRelease;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (
    notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>
  ) => void;
  updateTeamMember: (id: string, name: string, role: string) => void;
  updateContactInfo: (email: string, instagram: string) => void;
  resetDemoData: () => void;
}

const UnjverseContext = createContext<UnjverseContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  USERS: 'unjverse_v1_users',
  CURRENT_USER: 'unjverse_v1_current_user',
  EVENTS: 'unjverse_v1_events',
  SAVED: 'unjverse_v1_saved',
  TICKETS: 'unjverse_v1_tickets',
  TRANSACTIONS: 'unjverse_v1_transactions',
  PRESS_RELEASES: 'unjverse_v1_press_releases',
  NOTIFICATIONS: 'unjverse_v1_notifications',
  TEAM: 'unjverse_v1_team',
  CONTACT: 'unjverse_v1_contact',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const UnjverseProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [users, setUsers] = useState<User[]>(() =>
    readStorage(STORAGE_KEYS.USERS, DEMO_USERS)
  );
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    readStorage(STORAGE_KEYS.CURRENT_USER, null)
  );
  const [events, setEvents] = useState<CampusEvent[]>(() =>
    readStorage(STORAGE_KEYS.EVENTS, INITIAL_EVENTS)
  );
  const [savedEvents, setSavedEvents] = useState<SavedEvent[]>(() =>
    readStorage(STORAGE_KEYS.SAVED, INITIAL_SAVED_EVENTS)
  );
  const [tickets, setTickets] = useState<Ticket[]>(() =>
    readStorage(STORAGE_KEYS.TICKETS, INITIAL_TICKETS)
  );
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    readStorage(STORAGE_KEYS.TRANSACTIONS, INITIAL_TRANSACTIONS)
  );
  const [pressReleases, setPressReleases] = useState<PressRelease[]>(() =>
    readStorage(STORAGE_KEYS.PRESS_RELEASES, INITIAL_PRESS_RELEASES)
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    readStorage(STORAGE_KEYS.NOTIFICATIONS, INITIAL_NOTIFICATIONS)
  );
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() =>
    readStorage(STORAGE_KEYS.TEAM, INITIAL_TEAM)
  );
  const [contactInfo, setContactInfo] = useState<ContactInfo>(() =>
    readStorage(STORAGE_KEYS.CONTACT, {
      email: 'sevorteam@gmail.com',
      instagram: '@unjverse',
    })
  );

  const [pendingAction, setPendingAction] = useState<PendingFlowAction | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED, JSON.stringify(savedEvents));
  }, [savedEvents]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRESS_RELEASES, JSON.stringify(pressReleases));
  }, [pressReleases]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(teamMembers));
  }, [teamMembers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONTACT, JSON.stringify(contactInfo));
  }, [contactInfo]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const addNotification = (
    notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>
  ) => {
    const newNotif: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: 'Baru saja',
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const loginAsTamu = (payload: {
    name: string;
    email: string;
    phone: string;
    nim?: string;
    category: TamuCategory;
  }): User => {
    const existing = users.find(
      (u) =>
        u.role === 'tamu' &&
        (u.email.toLowerCase() === payload.email.toLowerCase() ||
          (payload.nim && u.nim === payload.nim))
    );
    if (existing) {
      const updated: User = {
        ...existing,
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        nim: payload.nim?.trim() || existing.nim,
        category: payload.category,
        isVerified: true,
      };
      setUsers((prev) => prev.map((u) => (u.id === existing.id ? updated : u)));
      setCurrentUser(updated);
      return updated;
    }

    const created: User = {
      id: `tamu-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      nim: payload.nim?.trim(),
      role: 'tamu',
      category: payload.category,
      isVerified: true,
      points: 5,
    };
    setUsers((prev) => [...prev, created]);
    setCurrentUser(created);
    return created;
  };

  const loginWithGoogleDemo = (category: TamuCategory): User => {
    const demoUser =
      category === 'Mahasiswa UNJ'
        ? users.find((u) => u.id === 'user-tamu-unj') || DEMO_USERS[0]
        : users.find((u) => u.id === 'user-tamu-umum') || DEMO_USERS[1];
    setCurrentUser(demoUser);
    return demoUser;
  };

  const loginAsPenyelenggara = (payload: {
    identifier: string;
    password: string;
    category: PenyelenggaraCategory;
  }): { success: boolean; user?: User; error?: string } => {
    const idNorm = payload.identifier.trim().toLowerCase();
    const matched = users.find(
      (u) =>
        u.role === 'penyelenggara' &&
        u.category === payload.category &&
        (u.email.toLowerCase() === idNorm ||
          (u.username && u.username.toLowerCase() === idNorm) ||
          (u.nim && u.nim === idNorm))
    );

    if (!matched) {
      return {
        success: false,
        error: `Akun penyelenggara ${payload.category} tidak ditemukan. Gunakan akun demo atau periksa email/username.`,
      };
    }
    if (matched.password && matched.password !== payload.password) {
      return {
        success: false,
        error: 'Kata sandi tidak sesuai. Silakan periksa kembali atau klik "Lupa Kata Sandi?".',
      };
    }

    setCurrentUser(matched);
    return { success: true, user: matched };
  };

  const registerOrganizerForUpload = (payload: {
    category: PenyelenggaraCategory;
    name: string;
    nim?: string;
    email: string;
    phone: string;
  }): User => {
    const existing = users.find(
      (u) =>
        u.role === 'penyelenggara' &&
        u.category === payload.category &&
        ((payload.nim && u.nim === payload.nim.trim()) ||
          u.email.toLowerCase() === payload.email.trim().toLowerCase())
    );
    if (existing) {
      const updated = { ...existing, isVerified: true };
      setCurrentUser(updated);
      return updated;
    }

    const newOrg: User = {
      id: `org-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      nim: payload.nim?.trim(),
      phone: payload.phone.trim(),
      role: 'penyelenggara',
      category: payload.category,
      isVerified: true,
    };
    setUsers((prev) => [...prev, newOrg]);
    setCurrentUser(newOrg);
    return newOrg;
  };

  const logout = () => {
    setCurrentUser(null);
    setPendingAction(null);
    showToast('Anda telah keluar dari akun UNJVERSE.');
  };

  const updateCurrentUser = (updates: Partial<User>) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
    showToast('Profil akun berhasil diperbarui.');
  };

  const isEventSaved = (eventId: string) => {
    if (!currentUser) return false;
    return savedEvents.some(
      (s) => s.userId === currentUser.id && s.eventId === eventId
    );
  };

  const saveEventExplicit = (eventId: string) => {
    if (!currentUser) return;
    const already = savedEvents.some(
      (s) => s.userId === currentUser.id && s.eventId === eventId
    );
    const ev = events.find((e) => e.id === eventId);
    if (!already) {
      const entry: SavedEvent = {
        id: `sav-${Date.now()}`,
        userId: currentUser.id,
        eventId,
        savedAt: new Date().toISOString(),
      };
      setSavedEvents((prev) => [entry, ...prev]);
      addNotification({
        userId: currentUser.id,
        title: 'Event Berhasil Disimpan',
        description: `"${ev?.title || 'Event'}" telah ditambahkan ke daftar Event Tersimpan Anda.`,
        type: 'save',
      });
    }
    showToast('Event berhasil disimpan');
  };

  const toggleSaveEvent = (eventId: string): boolean => {
    if (!currentUser) return false;
    const existing = savedEvents.find(
      (s) => s.userId === currentUser.id && s.eventId === eventId
    );
    const ev = events.find((e) => e.id === eventId);
    if (existing) {
      setSavedEvents((prev) => prev.filter((s) => s.id !== existing.id));
      showToast('Event dihapus dari daftar tersimpan.');
      return false;
    } else {
      const entry: SavedEvent = {
        id: `sav-${Date.now()}`,
        userId: currentUser.id,
        eventId,
        savedAt: new Date().toISOString(),
      };
      setSavedEvents((prev) => [entry, ...prev]);
      addNotification({
        userId: currentUser.id,
        title: 'Event Berhasil Disimpan',
        description: `"${ev?.title || 'Event'}" masuk ke daftar Event Tersimpan.`,
        type: 'save',
      });
      showToast('Event berhasil disimpan');
      return true;
    }
  };

  const purchaseTickets = (payload: {
    eventId: string;
    tierId: string;
    quantity: number;
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    paymentMethod: string;
    simulateSuccess: boolean;
  }): {
    success: boolean;
    ticket?: Ticket;
    transaction?: Transaction;
    error?: string;
  } => {
    if (!currentUser) {
      return { success: false, error: 'Silakan login terlebih dahulu.' };
    }
    const targetEvent = events.find((e) => e.id === payload.eventId);
    if (!targetEvent) {
      return { success: false, error: 'Event tidak ditemukan.' };
    }
    const targetTier = targetEvent.ticketTiers.find((t) => t.id === payload.tierId);
    if (!targetTier) {
      return { success: false, error: 'Kategori tiket tidak tersedia.' };
    }
    const remaining = targetTier.quota - targetTier.sold;
    if (payload.quantity <= 0 || payload.quantity > remaining) {
      return {
        success: false,
        error: `Jumlah tiket melebihi sisa kuota (${remaining} tersedia).`,
      };
    }

    const totalPrice = targetTier.price * payload.quantity;

    if (!payload.simulateSuccess) {
      const failedTrx: Transaction = {
        id: `TRX-FAIL-${Date.now().toString().slice(-6)}`,
        userId: currentUser.id,
        eventId: targetEvent.id,
        type: 'ticket_purchase',
        description: `${targetEvent.title} (${targetTier.name} × ${payload.quantity})`,
        amount: totalPrice,
        paymentMethod: payload.paymentMethod,
        status: 'Gagal',
        createdAt: new Date().toISOString(),
      };
      setTransactions((prev) => [failedTrx, ...prev]);
      return {
        success: false,
        transaction: failedTrx,
        error:
          'Pembayaran tidak berhasil dikonfirmasi (Simulasi Gagal). Pesanan belum ditandai lunas. Silakan coba kembali.',
      };
    }

    const trxId = `TRX-UNJ-${Date.now().toString().slice(-6)}`;
    const ticketId = `TIX-UNJ-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

    const newTransaction: Transaction = {
      id: trxId,
      userId: currentUser.id,
      eventId: targetEvent.id,
      type: 'ticket_purchase',
      description: `${targetEvent.title} (${targetTier.name} × ${payload.quantity})`,
      amount: totalPrice,
      paymentMethod: payload.paymentMethod,
      status: 'Berhasil',
      createdAt: new Date().toISOString(),
    };

    const newTicket: Ticket = {
      id: ticketId,
      userId: currentUser.id,
      eventId: targetEvent.id,
      eventTitle: targetEvent.title,
      eventDate: targetEvent.date,
      eventTime: `${targetEvent.startTime} - ${targetEvent.endTime} WIB`,
      eventLocation: targetEvent.location,
      tierId: targetTier.id,
      tierName: targetTier.name,
      quantity: payload.quantity,
      unitPrice: targetTier.price,
      totalPrice,
      qrCodeValue: `UNJVERSE|${ticketId}|${targetEvent.id}|${currentUser.id}|${trxId}`,
      buyerName: payload.buyerName,
      buyerEmail: payload.buyerEmail,
      buyerPhone: payload.buyerPhone,
      status: 'Aktif',
      purchasedAt: new Date().toISOString(),
    };

    // Deduct stock
    setEvents((prev) =>
      prev.map((ev) => {
        if (ev.id !== targetEvent.id) return ev;
        return {
          ...ev,
          ticketTiers: ev.ticketTiers.map((tier) =>
            tier.id === targetTier.id
              ? { ...tier, sold: tier.sold + payload.quantity }
              : tier
          ),
        };
      })
    );

    setTransactions((prev) => [newTransaction, ...prev]);
    setTickets((prev) => [newTicket, ...prev]);

    addNotification({
      userId: currentUser.id,
      title: 'Pembayaran Berhasil & Tiket Terbit',
      description: `Tiket ${ticketId} untuk "${targetEvent.title}" telah disimpan ke menu Tiket Saya.`,
      type: 'ticket',
    });

    return { success: true, ticket: newTicket, transaction: newTransaction };
  };

  const publishOrSaveEvent = (
    eventData: Omit<CampusEvent, 'id' | 'createdAt' | 'organizerId'>,
    existingId?: string,
    simulatePaymentSuccess = true,
    paymentMethod = 'QRIS (Simulasi)',
    publicationFee = 0
  ): { success: boolean; event?: CampusEvent; error?: string } => {
    if (!currentUser) {
      return { success: false, error: 'Anda harus masuk sebagai Penyelenggara.' };
    }

    if (!existingId && !simulatePaymentSuccess) {
      const failedTrx: Transaction = {
        id: `TRX-PUB-FAIL-${Date.now().toString().slice(-6)}`,
        userId: currentUser.id,
        type: 'event_publication',
        description: `Publikasi Event: ${eventData.title}`,
        amount: publicationFee,
        paymentMethod,
        status: 'Gagal',
        createdAt: new Date().toISOString(),
      };
      setTransactions((prev) => [failedTrx, ...prev]);
      return {
        success: false,
        error:
          'Pembayaran publikasi event gagal diverifikasi (Simulasi Gagal). Event belum dipublikasikan. Silakan coba kembali.',
      };
    }

    if (existingId) {
      const existing = events.find((e) => e.id === existingId);
      if (!existing || existing.organizerId !== currentUser.id) {
        return {
          success: false,
          error: 'Anda tidak memiliki akses untuk mengubah event ini.',
        };
      }
      const scheduleChanged =
        existing.date !== eventData.date ||
        existing.startTime !== eventData.startTime ||
        existing.location !== eventData.location;
      const updatedEvent: CampusEvent = {
        ...existing,
        ...eventData,
      };
      setEvents((prev) =>
        prev.map((e) => (e.id === existingId ? updatedEvent : e))
      );
      if (scheduleChanged) {
        addNotification({
          userId: 'all',
          title: 'Perubahan Jadwal Event',
          description: `Jadwal/lokasi "${updatedEvent.title}" diperbarui menjadi ${updatedEvent.date} di ${updatedEvent.location}.`,
          type: 'schedule',
        });
      } else {
        addNotification({
          userId: currentUser.id,
          title: 'Event Diperbarui',
          description: `Perubahan informasi pada "${updatedEvent.title}" telah disimpan.`,
          type: 'publish',
        });
      }
      showToast('Informasi event berhasil diperbarui.');
      return { success: true, event: updatedEvent };
    }

    const newEvent: CampusEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
      organizerId: currentUser.id,
      createdAt: new Date().toISOString(),
      status: 'Published',
    };

    const pubTrx: Transaction = {
      id: `TRX-PUB-${Date.now().toString().slice(-6)}`,
      userId: currentUser.id,
      eventId: newEvent.id,
      type: 'event_publication',
      description: `Publikasi Event: ${newEvent.title}`,
      amount: publicationFee,
      paymentMethod,
      status: 'Berhasil',
      createdAt: new Date().toISOString(),
    };

    setEvents((prev) => [newEvent, ...prev]);
    setTransactions((prev) => [pubTrx, ...prev]);

    addNotification({
      userId: 'all',
      title: 'Event Baru Dipublikasikan',
      description: `"${newEvent.title}" oleh ${newEvent.organizerName} kini tersedia di Beranda & Kalender UNJVERSE.`,
      type: 'publish',
    });

    showToast('Event berhasil dipublikasikan!');
    return { success: true, event: newEvent };
  };

  const saveOrPublishPressRelease = (
    prData: Omit<PressRelease, 'id' | 'createdAt' | 'authorId' | 'authorName'>,
    existingId?: string
  ): PressRelease => {
    const authorId = currentUser?.id || 'org-bem-unj';
    const authorName = currentUser?.name || 'Penyelenggara UNJVERSE';

    if (existingId) {
      let updatedItem!: PressRelease;
      setPressReleases((prev) =>
        prev.map((p) => {
          if (p.id === existingId && p.authorId === authorId) {
            updatedItem = { ...p, ...prData };
            return updatedItem;
          }
          return p;
        })
      );
      if (prData.status === 'Published') {
        addNotification({
          userId: 'all',
          title: 'Press Release Diterbitkan',
          description: `"${prData.title}" telah dipublikasikan di halaman Press Release UNJVERSE.`,
          type: 'press',
        });
      }
      showToast(
        prData.status === 'Published'
          ? 'Press Release berhasil diterbitkan!'
          : 'Draft Press Release disimpan.'
      );
      return updatedItem;
    }

    const created: PressRelease = {
      ...prData,
      id: `pr-${Date.now()}`,
      authorId,
      authorName,
      createdAt: new Date().toISOString(),
    };
    setPressReleases((prev) => [created, ...prev]);
    if (created.status === 'Published') {
      addNotification({
        userId: 'all',
        title: 'Press Release Diterbitkan',
        description: `"${created.title}" telah dipublikasikan di halaman Press Release UNJVERSE.`,
        type: 'press',
      });
    }
    showToast(
      created.status === 'Published'
        ? 'Press Release berhasil diterbitkan!'
        : 'Draft Press Release disimpan.'
    );
    return created;
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const updateTeamMember = (id: string, name: string, role: string) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, name, role } : m))
    );
    showToast('Data anggota tim diperbarui.');
  };

  const updateContactInfo = (email: string, instagram: string) => {
    setContactInfo({ email, instagram });
    showToast('Informasi kontak diperbarui.');
  };

  const resetDemoData = () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setUsers(DEMO_USERS);
    setCurrentUser(null);
    setEvents(INITIAL_EVENTS);
    setSavedEvents(INITIAL_SAVED_EVENTS);
    setTickets(INITIAL_TICKETS);
    setTransactions(INITIAL_TRANSACTIONS);
    setPressReleases(INITIAL_PRESS_RELEASES);
    setNotifications(INITIAL_NOTIFICATIONS);
    setTeamMembers(INITIAL_TEAM);
    setContactInfo({ email: 'sevorteam@gmail.com', instagram: '@unjverse' });
    setPendingAction(null);
    showToast('Seluruh data demo berhasil direset ke kondisi awal.');
  };

  return (
    <UnjverseContext.Provider
      value={{
        users,
        currentUser,
        events,
        savedEvents,
        tickets,
        transactions,
        pressReleases,
        notifications,
        teamMembers,
        contactInfo,
        pendingAction,
        toastMessage,
        setPendingAction,
        showToast,
        loginAsTamu,
        loginWithGoogleDemo,
        loginAsPenyelenggara,
        registerOrganizerForUpload,
        logout,
        updateCurrentUser,
        isEventSaved,
        toggleSaveEvent,
        saveEventExplicit,
        purchaseTickets,
        publishOrSaveEvent,
        saveOrPublishPressRelease,
        markNotificationRead,
        markAllNotificationsRead,
        addNotification,
        updateTeamMember,
        updateContactInfo,
        resetDemoData,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0B2E22] text-white px-5 py-3 rounded-xl shadow-xl border border-[#F7DC3D]/40 text-sm font-medium flex items-center gap-2.5 max-w-[92vw]"
        >
          <span className="w-2 h-2 rounded-full bg-[#F7DC3D] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </UnjverseContext.Provider>
  );
};

export function useUnjverse() {
  const ctx = useContext(UnjverseContext);
  if (!ctx) {
    throw new Error('useUnjverse must be used inside UnjverseProvider');
  }
  return ctx;
}
