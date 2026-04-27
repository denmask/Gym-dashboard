import React from 'react';
import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: '🏠 Dashboard' },
  { to: '/corsi', label: '📋 Corsi' },
  { to: '/attrezzature', label: '🏋️ Attrezzature' },
  { to: '/manutenzioni', label: '🔧 Manutenzioni' },
  { to: '/report', label: '📊 Report' },
];

export default function Sidebar() {
  return (
    <div style={{
      width: '220px',
      minHeight: '100vh',
      background: '#fff',
      boxShadow: '1px 0 4px rgba(0,0,0,0.06)',
      padding: '28px 16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    }}>
      {links.map(l => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.to === '/'}
          style={({ isActive }) => ({
            display: 'block',
            padding: '10px 14px',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '14px',
            textDecoration: 'none',
            background: isActive ? '#ede9fe' : 'transparent',
            color: isActive ? '#4f46e5' : '#374151',
          })}
        >
          {l.label}
        </NavLink>
      ))}
    </div>
  );
}