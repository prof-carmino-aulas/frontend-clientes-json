import type { Cliente, ClienteFormData } from "../types/Cliente";

const API_URL = "http://localhost:3000/clientes";

export async function listarClientes(): Promise<Cliente[]> {
  const resposta = await fetch(API_URL);

  if (!resposta.ok) {
    throw new Error("Erro ao listar clientes.");
  }

  return resposta.json();
}

export async function cadastrarCliente(
  dadosCliente: ClienteFormData
): Promise<Cliente> {
  const resposta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dadosCliente),
  });

  if (!resposta.ok) {
    throw new Error("Erro ao cadastrar cliente.");
  }

  return resposta.json();
}

export async function atualizarCliente(
  id: string,
  dadosCliente: ClienteFormData
): Promise<Cliente> {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(dadosCliente),
  });

  if (!resposta.ok) {
    throw new Error("Erro ao atualizar cliente.");
  }

  return resposta.json();
}

export async function excluirCliente(id: string): Promise<void> {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!resposta.ok) {
    throw new Error("Erro ao excluir cliente.");
  }
}