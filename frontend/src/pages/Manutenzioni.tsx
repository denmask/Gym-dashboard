import React, { useEffect, useState } from 'react';
import { getManutenzioni, createManutenzione, deleteManutenzione } from '../services/api';
import { Manutenzione } from '../types';
import TableManutenzioni from '../components/organisms/TableManutenzioni';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';

const vuoto = { attrezzaturaId: 0, attrezzaturaNome: '', tipo: '', tecnico: '', data: '', note: '', stato: 'in attesa' as Manutenzione['stato'] };

export default function Manutenzioni() {
  const [lista, setLista] = useState<Manutenzione[]>([]);
  const [form, setForm] = useState(vuoto);
  const [step, setStep] = useState(1);
  const [mostraForm, setMostraForm] = useState(false);

  const carica = () => getManutenzioni().then(setLista);
  useEffect(() => { carica(); }, []);

  const handleSubmit = async () => {
    await createManutenzione(form);
    setForm(vuoto);
    setStep(1);
    setMostraForm(false);
    carica();
  };

  const handleDelete = async (id: number) => {
    await deleteManutenzione(id);
    carica();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontWeight: 700, fontSize: '22px' }}>Manutenzioni</h1>
        <Button onClick={() => setMostraForm(!mostraForm)}>+ Nuova manutenzione</Button>
      </div>

      {mostraForm && (
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            {[1, 2].map(s => (
              <div key={s} style={{ padding: '6px 16px', borderRadius: '20px', fontWeight: 600, fontSize: '13px', background: step === s ? '#4f46e5' : '#e5e7eb', color: step === s ? '#fff' : '#374151' }}>
                Step {s}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Input label="Nome attrezzatura" value={form.attrezzaturaNome} onChange={v => setForm({ ...form, attrezzaturaNome: v })} />
              <Input label="Tipo intervento" value={form.tipo} onChange={v => setForm({ ...form, tipo: v })} />
              <Button onClick={() => setStep(2)}>Avanti →</Button>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <Input label="Tecnico" value={form.tecnico} onChange={v => setForm({ ...form, tecnico: v })} />
              <Input label="Data" value={form.data} onChange={v => setForm({ ...form, data: v })} type="date" />
              <Input label="Note" value={form.note} onChange={v => setForm({ ...form, note: v })} />
              <div style={{ display: 'flex', gap: '8px' }}>
                <Button variant="secondary" onClick={() => setStep(1)}>← Indietro</Button>
                <Button onClick={handleSubmit}>Salva</Button>
              </div>
            </div>
          )}
        </div>
      )}

      <TableManutenzioni manutenzioni={lista} onDelete={handleDelete} />
    </div>
  );
}