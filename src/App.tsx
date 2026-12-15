/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { UnjverseProvider } from './context/UnjverseContext';
import { BerandaPage } from './pages/BerandaPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { HomeGatewayPage } from './pages/HomeGatewayPage';
import { LoginPenyelenggaraPage } from './pages/LoginPenyelenggaraPage';
import { LoginTamuPage } from './pages/LoginTamuPage';
import { PressReleasePage } from './pages/PressReleasePage';
import { ProfilPage } from './pages/ProfilPage';
import { SearchPage } from './pages/SearchPage';
import { UploadEventPage } from './pages/UploadEventPage';

function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<BerandaPage />} />
        <Route path="/beranda" element={<Navigate to="/" replace />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/pilih-peran" element={<HomeGatewayPage />} />
        <Route path="/login/tamu" element={<LoginTamuPage />} />
        <Route path="/login/penyelenggara" element={<LoginPenyelenggaraPage />} />
        <Route path="/event/:id" element={<EventDetailPage />} />
        <Route path="/checkout/:eventId" element={<CheckoutPage />} />
        <Route path="/upload-event" element={<UploadEventPage />} />
        <Route path="/press-release" element={<PressReleasePage />} />
        <Route path="/profil" element={<ProfilPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <UnjverseProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </UnjverseProvider>
  );
}
