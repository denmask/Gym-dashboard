import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/organisms/Navbar';
import Sidebar from './components/organisms/Sidebar';
import Dashboard from './pages/Dashboard';
import Corsi from './pages/Corsi';
import Attrezzature from './pages/Attrezzature';
import Manutenzioni from './pages/Manutenzioni';
import Report from './pages/Report';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <div style={{ display: 'flex', flex: 1 }}>
          <Sidebar />
          <main style={{ flex: 1, padding: '28px', background: '#f5f6fa' }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/corsi" element={<Corsi />} />
              <Route path="/attrezzature" element={<Attrezzature />} />
              <Route path="/manutenzioni" element={<Manutenzioni />} />
              <Route path="/report" element={<Report />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}