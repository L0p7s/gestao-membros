export interface Membro {
  id: number;
  nome: string;
  cpf: string;
  dataNascimento: string;
  ativo: boolean;
}

export interface MembroRequest {
  nome: string;
  cpf: string;
  dataNascimento: string;
  ativo: boolean;
}