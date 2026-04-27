import React, { useEffect, useState } from 'react';
import { getCorsi, getAttrezzature } from '../services/api';
import { Corso, Attrezzatura } from '../types';
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line, ResponsiveContainer
} from 'recharts';

const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#8b5cf6'];

export default function Report() {
  const [corsi, setCorsi] = useState<Corso[]>([]);
  const [attrezzature, setAttrezzature] = useState<Attrezzatura[]>([]);

  useEffect(() => {
    getCorsi().then(setCorsi);
    getAttrezzature().then(setAttrezzature);
  }, []);

  const pieData = corsi.map(c => ({ name: c.nome, value: c.prenotati }));

  const barData = corsi.map(c => ({
    nome: c.nome,
    prenotati: c.prenotati,
    disponibili: c.posti - c.prenotati,
  }));

  const statoAttr = ['funzionante', 'guasto', 'manutenzione'].map(s => ({
    name: s,
    value: attrezzature.filter(a => a.stato === s).length
  }));

  const lineData = [
    { mese: 'Gen', utenti: 20 },
    { mese: 'Feb', utenti: 35 },
    { mese: 'Mar', utenti: 50 },
    { mese: 'Apr', utenti: 45 },
    { mese: 'Mag', utenti: 60 },
    { mese: 'Giu', utenti: 80 },
  ];

  return (
    <div>
      <h1 style={{ fontWeight: 700, fontSize: '22px', marginBottom: '24px' }}>Report & Statistiche</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: 600 }}>Prenotazioni per corso</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: 600 }}>Posti per corso</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nome" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="prenotati" fill="#4f46e5" name="Prenotati" />
              <Bar dataKey="disponibili" fill="#10b981" name="Disponibili" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: 600 }}>Stato attrezzature</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={statoAttr} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                {statoAttr.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '16px', fontWeight: 600 }}>Nuovi iscritti (ultimi 6 mesi)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mese" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="utenti" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}