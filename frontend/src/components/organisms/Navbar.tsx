import React from 'react';

export default function Navbar() {
  return (
    <div style={{
      background: '#fff',
      padding: '14px 28px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      <span style={{ fontWeight: 700, fontSize: '20px', color: '#4f46e5' }}>🏋️ GymManager</span>
      <span style={{ fontSize: '14px', color: '#6b7280' }}>Dashboard di gestione palestra</span>
    </div>
  );
}