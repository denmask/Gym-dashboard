import React from 'react';

interface Props {
  title: string;
  value: string | number;
  icon: string;
  color: string;
}

export default function StatCard({ title, value, icon, color }: Props) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '20px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      flex: 1,
      minWidth: '160px',
    }}>
      <div style={{
        width: '48px', height: '48px',
        borderRadius: '12px',
        background: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '22px',
      }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '13px', color: '#6b7280' }}>{title}</div>
        <div style={{ fontSize: '24px', fontWeight: 700 }}>{value}</div>
      </div>
    </div>
  );
}