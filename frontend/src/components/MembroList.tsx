import type { Membro } from '../types/index';

interface Props {
  membros: Membro[];
  onDeletar: (id: number) => void;
}

const formatarCpf = (cpf: string) =>
  cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');

export const MembroList = ({ membros, onDeletar }: Props) => {
  if (membros.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
        <p style={{ fontSize: '3rem' }}>👥</p>
        <br></br>
        <p>Nenhum membro cadastrado ainda.</p>
        <p>Use o formulário acima para adicionar o primeiro!</p>
      </div>
    );
  }

  return (
    <div>
      <h2>Membros Cadastrados ({membros.length})</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Nome</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>CPF</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Nascimento</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Status</th>
            <th style={{ padding: '0.75rem', textAlign: 'left' }}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {membros.map(membro => (
            <tr key={membro.id} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '0.75rem' }}>{membro.nome}</td>
              <td style={{ padding: '0.75rem' }}>{formatarCpf(membro.cpf)}</td>
              <td style={{ padding: '0.75rem' }}>{new Date(membro.dataNascimento).toLocaleDateString('pt-BR')}</td>
              <td style={{ padding: '0.75rem' }}>
                <span style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '999px',
                  backgroundColor: membro.ativo ? '#d4edda' : '#f8d7da',
                  color: membro.ativo ? '#155724' : '#721c24',
                }}>
                  {membro.ativo ? 'Ativo' : 'Inativo'}
                </span>
              </td>
              <td style={{ padding: '0.75rem' }}>
                <button
                  onClick={() => onDeletar(membro.id)}
                  style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};