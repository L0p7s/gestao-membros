import axios from 'axios';
import type{ Membro, MembroRequest } from '../types/index';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export const listarMembros = async (): Promise<Membro[]> => {
  const response = await api.get('/membros');
  return response.data;
};

export const cadastrarMembro = async (membro: MembroRequest): Promise<Membro> => {
  const response = await api.post('/membros', membro);
  return response.data;
};

export const deletarMembro = async (id: number): Promise<void> => {
  await api.delete(`/membros/${id}`);
};