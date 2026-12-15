/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/AppShell';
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
import { FLUID_EASE, pageVariants } from './utils/motion';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

const STANDALONE_PATHS = ['/search', '/pilih-peran', '/login/tamu', '/login/penyelenggara'];

function AppRoutes() {
  const location = useLocation();
  const isStandalone = STANDALONE_PATHS.some((p) => location.pathname.startsWith(p));
  const topLevelKey = isStandalone ? location.pathname : 'app-shell';

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={location} key={topLevelKey}>
          <Route element={<AppShell />}>
            <Route path="/" element={<BerandaPage />} />
            <Route path="/beranda" element={<Navigate to="/" replace />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/event/:id" element={<EventDetailPage />} />
            <Route path="/checkout/:eventId" element={<CheckoutPage />} />
            <Route path="/upload-event" element={<UploadEventPage />} />
            <Route path="/press-release" element={<PressReleasePage />} />
            <Route path="/profil" element={<ProfilPage />} />
          </Route>

          <Route
            path="/search"
            element={
              <motion.div
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full min-w-0"
              >
                <SearchPage />
              </motion.div>
            }
          />
          <Route path="/pilih-peran" element={<HomeGatewayPage />} />
          <Route path="/login/tamu" element={<LoginTamuPage />} />
          <Route path="/login/penyelenggara" element={<LoginPenyelenggaraPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.36, ease: FLUID_EASE }}>
      <UnjverseProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </UnjverseProvider>
    </MotionConfig>
  );
}
