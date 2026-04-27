import React from 'react';
import { Attrezzatura } from '../../types';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

interface Props {
  attrezzatura: Attrezzatura;
  onDelete: (id: number) => void;
}

const statoBadge = (stato: string) => {
  if (stato === 'funzionante') return <Badge label="Funzionante" color="#15803d" bg="#dcfce7" />;
  if (stato === 'guasto') return <Badge label="Guasto" color="#dc2626" bg="#fee2e2" />;
  return <Badge label="Manutenzione" color="#b45309" bg="#fef3c7" />;
};

export default function CardAttrezzatura({ attrezzatura, onDelete }: Props) {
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
        <span style={{ fontWeight: 700, fontSize: '16px' }}>{attrezzatura.nome}</span>
        {statoBadge(attrezzatura.stato)}
      </div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>🏋️ Tipo: {attrezzatura.tipo}</div>
      <div style={{ fontSize: '14px', color: '#6b7280' }}>🔧 Ultima revisione: {attrezzatura.ultimaRevisione}</div>
      <Button variant="danger" onClick={() => onDelete(attrezzatura.id)}>Elimina</Button>
    </div>
  );
}