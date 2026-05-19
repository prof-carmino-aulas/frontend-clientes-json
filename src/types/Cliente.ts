export interface Cliente {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  criadoEm?: string;
  atualizadoEm?: string;
}

export interface ClienteFormData {
  nome: string;
  email: string;
  telefone: string;
}