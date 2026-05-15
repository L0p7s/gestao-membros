import { useMembros } from './hooks/useMembros';
import { MembroForm } from './components/MembroForm';
import { MembroList } from './components/MembroList';

function App() {
  const { membros, loading, cadastrar, deletar } = useMembros();

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '2rem' }}>
      <h1>Gestão de Membros</h1>
      <hr />
      <MembroForm onCadastrar={cadastrar} />
      <hr />
      {loading ? <p>Carregando...</p> : <MembroList membros={membros} onDeletar={deletar} />}
    </div>
  );
}

export default App;