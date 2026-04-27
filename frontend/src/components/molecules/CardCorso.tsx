import React from 'react';
import { Corso } from '../../types';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

interface Props {
  corso: Corso;
  onDelete: (id: number) => void;
}

const statoBadge = (stato: string) => {
  if (stato === 'attivo') return <Badge label="Attivo" color="#15803d" bg="#dcfce7" />;
  if (stato === 'completo') return <Badge label="Completo" color="#b45309" bg="#fef3c7" />;
  return <Badge label="Sospeso" color="#dc2626" bg="#fee2e2" />;
};

export default function CardCorso({ corso, onDelete }: Props) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '18px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontWeight: 700, fontSize: '16px' }}>{corso.nome}</span>
        {statoBadge(corso.stato)}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>👤 {corso.istruttore}</div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>📅 {corso.giorno} — {corso.ora}</div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>🪑 {corso.prenotati}/{corso.posti} posti</div>
      <Button variant="danger" onClick={() => onDelete(corso.id)}>Elimina</Button>
    </div>
  );
}