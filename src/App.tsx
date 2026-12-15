/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { UnjverseProvider } from './context/UnjverseContext';
import { BerandaPage } from './pages/BerandaPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { HomeGatewayPage } from './pages/HomeGatewayPage';
import { LandingPage } from './pages/LandingPage';
import { LoginPenyelenggaraPage } from './pages/LoginPenyelenggaraPage';
import { LoginTamuPage } from './pages/LoginTamuPage';
import { PressReleasePage } from './pages/PressReleasePage';
import { ProfilPage } from './pages/ProfilPage';
import { UploadEventPage } from './pages/UploadEventPage';

export default function App() {
  return (
    <UnjverseProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<HomeGatewayPage />} />
          <Route path="/login/tamu" element={<LoginTamuPage />} />
          <Route path="/login/penyelenggara" element={<LoginPenyelenggaraPage />} />
          <Route path="/beranda" element={<BerandaPage />} />
          <Route path="/event/:id" element={<EventDetailPage />} />
          <Route path="/checkout/:eventId" element={<CheckoutPage />} />
          <Route path="/upload-event" element={<UploadEventPage />} />
          <Route path="/press-release" element={<PressReleasePage />} />
          <Route path="/profil" element={<ProfilPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </UnjverseProvider>
  );
}
