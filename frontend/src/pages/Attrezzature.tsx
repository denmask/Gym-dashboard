import React, { useEffect, useState } from 'react';
import { getAttrezzature, createAttrezzatura, deleteAttrezzatura } from '../services/api';
import { Attrezzatura } from '../types';
import CardAttrezzatura from '../components/molecules/CardAttrezzatura';
import Button from '../components/atoms/Button';
import Input from '../components/atoms/Input';

const vuoto = { nome: '', tipo: '', stato: 'funzionante' as Attrezzatura['stato'], ultimaRevisione: '' };

export default function Attrezzature() {
  const [lista, setLista] = useState<Attrezzatura[]>([]);
  const [form, setForm] = useState(vuoto);
  const [mostraForm, setMostraForm] = useState(false);

  const carica = () => getAttrezzature().then(setLista);
  useEffect(() => { carica(); }, []);

  const handleSubmit = async () => {
    await createAttrezzatura(form);
    setForm(vuoto);
    setMostraForm(false);
    carica();
  };

  const handleDelete = async (id: number) => {
    await deleteAttrezzatura(id);
    carica();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontWeight: 700, fontSize: '22px' }}>Attrezzature</h1>
        <Button onClick={() => setMostraForm(!mostraForm)}>+ Aggiungi attrezzatura</Button>
      </div>

      {mostraForm && (
        <div style={{ background: '#fff', borderRadius: '12px', padding: '20px', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <Input label="Nome" value={form.nome} onChange={v => setForm({ ...form, nome: v })} />
          <Input label="Tipo" value={form.tipo} onChange={v => setForm({ ...form, tipo: v })} />
          <Input label="Ultima revisione" value={form.ultimaRevisione} onChange={v => setForm({ ...form, ultimaRevisione: v })} type="date" />
          <div style={{ display: 'flex', gap: '8px' }}>
            <Button onClick={handleSubmit}>Salva</Button>
            <Button variant="secondary" onClick={() => setMostraForm(!mostraForm)}>Annulla</Button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
        {lista.map(a => <CardAttrezzatura key={a.id} attrezzatura={a} onDelete={handleDelete} />)}
      </div>
    </div>
  );
}