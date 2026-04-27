import React, { useEffect, useState } from 'react';
import { getCorsi, getAttrezzature, getManutenzioni, getUtenti } from '../services/api';
import StatCard from '../components/molecules/StatCard';

export default function Dashboard() {
  const [stats, setStats] = useState({ corsi: 0, attrezzature: 0, manutenzioni: 0, utenti: 0 });

  useEffect(() => {
    Promise.all([getCorsi(), getAttrezzature(), getManutenzioni(), getUtenti()]).then(
      ([c, a, m, u]) => setStats({ corsi: c.length, attrezzature: a.length, manutenzioni: m.length, utenti: u.length })
    );
  }, []);

  return (
    <div>
      <h1 style={{ fontWeight: 700, fontSize: '22px', marginBottom: '24px' }}>Dashboard</h1>
      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <StatCard title="Corsi attivi" value={stats.corsi} icon="📋" color="#ede9fe" />
        <StatCard title="Attrezzature" value={stats.attrezzature} icon="🏋️" color="#dbeafe" />
        <StatCard title="Manutenzioni" value={stats.manutenzioni} icon="🔧" color="#fef3c7" />
        <StatCard title="Utenti iscritti" value={stats.utenti} icon="👥" color="#dcfce7" />
      </div>
    </div>
  );
}