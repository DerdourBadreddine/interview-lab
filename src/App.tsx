/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar, Footer } from './components/Common';
import LandingPage from './pages/LandingPage';
import ExpertsPage from './pages/ExpertsPage';
import BookingPage from './pages/BookingPage';
import SimulationPage from './pages/SimulationPage';
import FeedbackPage from './pages/FeedbackPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/experts" element={<ExpertsPage />} />
            <Route path="/book/:id" element={<BookingPage />} />
            <Route path="/session/:id" element={<SimulationPage />} />
            <Route path="/feedback/:id" element={<FeedbackPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
