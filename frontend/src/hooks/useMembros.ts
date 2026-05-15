import { useState, useEffect } from 'react';
import type { Membro, MembroRequest } from '../types/index';
import { listarMembros, cadastrarMembro, deletarMembro } from '../services/membroService';

export const useMembros = () => {
  const [membros, setMembros] = useState<Membro[]>([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const carregar = async () => {
    setLoading(true);
    try {
      const data = await listarMembros();
      setMembros(data);
    } catch {
      setErro('Erro ao carregar membros');
    } finally {
      setLoading(false);
    }
  };

  const cadastrar = async (membro: MembroRequest) => {
    try {
      await cadastrarMembro(membro);
      await carregar();
      return null;
    } catch (e: any) {
      const msg = e.response?.data?.mensagem || 'Erro ao cadastrar membro';
      return msg;
    }
  };

  const deletar = async (id: number) => {
    try {
      await deletarMembro(id);
      await carregar();
    } catch {
      setErro('Erro ao deletar membro');
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  return { membros, loading, erro, cadastrar, deletar };
};