import { useState } from 'react';
import type { MembroRequest } from '../types/index';

interface Props {
  onCadastrar: (membro: MembroRequest) => Promise<string | null>;
}

const formatarCpf = (valor: string) => {
  const numeros = valor.replace(/\D/g, '').slice(0, 11);
  return numeros
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
};

export const MembroForm = ({ onCadastrar }: Props) => {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [ativo, setAtivo] = useState(true);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro(null);
    setSucesso(false);

    const resultado = await onCadastrar({
      nome,
      cpf: cpf.replace(/\D/g, ''),
      dataNascimento,
      ativo,
    });

    if (resultado) {
      setErro(resultado);
    } else {
      setSucesso(true);
      setNome('');
      setCpf('');
      setDataNascimento('');
      setAtivo(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
      <h2>Cadastrar Membro</h2>

      {erro && <div style={{ color: 'red', marginBottom: '1rem' }}> {erro}</div>}
      {sucesso && <div style={{ color: 'green', marginBottom: '1rem' }}> Membro cadastrado com sucesso!</div>}

      <div>
        <label>Nome</label><br />
        <input value={nome} onChange={e => setNome(e.target.value)} required />
      </div>

      <div>
        <label>CPF</label><br />
        <input
          value={cpf}
          onChange={e => setCpf(formatarCpf(e.target.value))}
          placeholder="000.000.000-00"
          required
        />
      </div>

      <div>
        <label>Data de Nascimento</label><br />
        <input type="date" value={dataNascimento} onChange={e => setDataNascimento(e.target.value)} required />
      </div>

      <div>
        <label>
          <input type="checkbox" checked={ativo} onChange={e => setAtivo(e.target.checked)} />
          {' '}Ativo
        </label>
      </div>

      <br />
      <button type="submit">Cadastrar</button>
    </form>
  );
};