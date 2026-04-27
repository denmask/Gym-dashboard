import React from 'react';
import { Manutenzione } from '../../types';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';

interface Props {
  manutenzioni: Manutenzione[];
  onDelete: (id: number) => void;
}

const statoBadge = (stato: string) => {
  if (stato === 'completata') return <Badge label="Completata" color="#15803d" bg="#dcfce7" />;
  if (stato === 'in attesa') return <Badge label="In attesa" color="#dc2626" bg="#fee2e2" />;
  return <Badge label="Programmata" color="#1d4ed8" bg="#dbeafe" />;
};

export default function TableManutenzioni({ manutenzioni, onDelete }: Props) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
        <thead>
          <tr style={{ background: '#f9fafb' }}>
            {['Attrezzatura', 'Tipo', 'Tecnico', 'Data', 'Note', 'Stato', 'Azioni'].map(h => (
              <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '13px', color: '#6b7280', fontWeight: 600 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {manutenzioni.map(m => (
            <tr key={m.id} style={{ borderTop: '1px solid #f3f4f6' }}>
              <td style={{ padding: '12px 16px', fontSize: '14px' }}>{m.attrezzaturaNome}</td>
              <td style={{ padding: '12px 16px', fontSize: '14px' }}>{m.tipo}</td>
              <td style={{ padding: '12px 16px', fontSize: '14px' }}>{m.tecnico}</td>
              <td style={{ padding: '12px 16px', fontSize: '14px' }}>{m.data}</td>
              <td style={{ padding: '12px 16px', fontSize: '14px' }}>{m.note}</td>
              <td style={{ padding: '12px 16px' }}>{statoBadge(m.stato)}</td>
              <td style={{ padding: '12px 16px' }}>
                <Button variant="danger" onClick={() => onDelete(m.id)}>Elimina</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}