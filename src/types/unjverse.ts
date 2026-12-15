export type UserRole = 'tamu' | 'penyelenggara';

export type TamuCategory = 'Mahasiswa UNJ' | 'Luar UNJ/Umum';
export type PenyelenggaraCategory = 'Internal' | 'Eksternal';

export type EventCategory =
  | 'Talkshow'
  | 'Seminar'
  | 'Workshop'
  | 'Kompetisi'
  | 'Pameran'
  | 'Festival'
  | 'Pengabdian Masyarakat'
  | 'Konser'
  | 'Lomba'
  | 'Kegiatan'
  | 'Lainnya';

export type FacultyUnit =
  | 'FIP'
  | 'FBS'
  | 'FMIPA'
  | 'FIS'
  | 'FT'
  | 'FE'
  | 'FIK'
  | 'FPPsi'
  | 'Unit Kemahasiswaan';

export type PressReleaseCategory = 'Event' | 'Kegiatan' | 'Prestasi';

export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  nim?: string;
  phone: string;
  role: UserRole;
  category: TamuCategory | PenyelenggaraCategory;
  avatarUrl?: string;
  isVerified: boolean;
  password?: string;
  points?: number;
}

export interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  quota: number;
  sold: number;
}

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  faculty?: FacultyUnit;
  posterUrl: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  location: string;
  organizerId: string;
  organizerName: string;
  organizerContact: string;
  organizerType: 'Internal' | 'Eksternal';
  hasTicket: boolean;
  ticketTiers: TicketTier[];
  requirements: string;
  status: 'Published' | 'Draft';
  createdAt: string;
}

export interface SavedEvent {
  id: string;
  userId: string;
  eventId: string;
  savedAt: string;
}

export interface Ticket {
  id: string;
  userId: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  eventTime: string;
  eventLocation: string;
  tierId: string;
  tierName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  qrCodeValue: string;
  buyerName: string;
  buyerEmail: string;
  buyerPhone: string;
  status: 'Aktif' | 'Digunakan';
  purchasedAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  eventId?: string;
  type: 'ticket_purchase' | 'event_publication';
  description: string;
  amount: number;
  paymentMethod: string;
  status: 'Berhasil' | 'Gagal' | 'Menunggu';
  createdAt: string;
}

export interface PressRelease {
  id: string;
  title: string;
  category: PressReleaseCategory;
  imageUrl: string;
  summary: string;
  content: string;
  date: string;
  location?: string;
  relatedEventId?: string;
  authorId: string;
  authorName: string;
  status: 'Published' | 'Draft';
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  type: 'save' | 'payment' | 'ticket' | 'publish' | 'schedule' | 'press';
}

export interface PendingFlowAction {
  type: 'save' | 'buy' | 'profile';
  eventId?: string;
  returnTo?: string;
}
