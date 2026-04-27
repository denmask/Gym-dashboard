import React, { useEffect, useState } from 'react';
import { getCorsi, createCorso, deleteCorso } from '../services/api';
import { Corso } from '../types';
import CardCorso from '../components/molecules/CardCorso';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';

const vuoto = { nome: '', istruttore: '', giorno: '', ora: '', posti: 0, prenotati: 0, stato: 'attivo' as Corso['stato'] };

export default function Corsi() {
  const [corsi, setCorsi] = useState<Corso[]>([]);
  const [form, setForm] = useState(vuoto);
  const [mostraForm, setMostraForm] = useState(false);

  const carica = () => getCorsi().then(setCorsi);
  useEffect(() => { carica(); }, []);

  const handleSubmit = async () => {
    await createCorso(form);
    setForm(vuoto);
    setMostraForm(false);
    carica();
  };

  const handleDelete = async (id: number) => {
    await deleteCorso(id);
    carica();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontWeight: 700, fontSize: '22px' }}>Corsi</h1>
        <Button onClick={() => setMostraForm(!mostraForm)}>+ Aggiungi corso</Button>
      </div>

      {mostraForm && (
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input label="Nome corso" value={form.nome} onChange={v => setForm({ ...form, nome: v })} />
          <Input label="Istruttore" value={form.istruttore} onChange={v => setForm({ ...form, istruttore: v })} />
          <Input label="Giorno" value={form.giorno} onChange={v => setForm({ ...form, giorno: v })} />
          <Input label="Ora" value={form.ora} onChange={v => setForm({ ...form, ora: v })} />
          <Input label="Posti totali" value={String(form.posti)} onChange={v => setForm({ ...form, posti: Number(v) })} type="number" />
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button onClick={handleSubmit}>Salva</Button>
            <Button variant="secondary" onClick={() => setMostraForm(false)}>Annulla</Button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
        {corsi.map(c => <CardCorso key={c.id} corso={c} onDelete={handleDelete} />)}
      </div>
    </div>
  );
}