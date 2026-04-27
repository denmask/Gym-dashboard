import axios from 'axios';
import { Corso, Attrezzatura, Manutenzione, Utente } from '../types';

const BASE = '/api';

export const getCorsi = () => axios.get<Corso[]>(`${BASE}/corsi`).then(r => r.data);
export const createCorso = (data: Omit<Corso, 'id'>) => axios.post<Corso>(`${BASE}/corsi`, data).then(r => r.data);
export const updateCorso = (id: number, data: Partial<Corso>) => axios.put<Corso>(`${BASE}/corsi/${id}`, data).then(r => r.data);
export const deleteCorso = (id: number) => axios.delete(`${BASE}/corsi/${id}`);

export const getAttrezzature = () => axios.get<Attrezzatura[]>(`${BASE}/attrezzature`).then(r => r.data);
export const createAttrezzatura = (data: Omit<Attrezzatura, 'id'>) => axios.post<Attrezzatura>(`${BASE}/attrezzature`, data).then(r => r.data);
export const updateAttrezzatura = (id: number, data: Partial<Attrezzatura>) => axios.put<Attrezzatura>(`${BASE}/attrezzature/${id}`, data).then(r => r.data);
export const deleteAttrezzatura = (id: number) => axios.delete(`${BASE}/attrezzature/${id}`);

export const getManutenzioni = () => axios.get<Manutenzione[]>(`${BASE}/manutenzioni`).then(r => r.data);
export const createManutenzione = (data: Omit<Manutenzione, 'id'>) => axios.post<Manutenzione>(`${BASE}/manutenzioni`, data).then(r => r.data);
export const updateManutenzione = (id: number, data: Partial<Manutenzione>) => axios.put<Manutenzione>(`${BASE}/manutenzioni/${id}`, data).then(r => r.data);
export const deleteManutenzione = (id: number) => axios.delete(`${BASE}/manutenzioni/${id}`);

export const getUtenti = () => axios.get<Utente[]>(`${BASE}/utenti`).then(r => r.data);
export const createUtente = (data: Omit<Utente, 'id'>) => axios.post<Utente>(`${BASE}/utenti`, data).then(r => r.data);
export const deleteUtente = (id: number) => axios.delete(`${BASE}/utenti/${id}`);