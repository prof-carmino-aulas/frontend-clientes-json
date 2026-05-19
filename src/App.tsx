import { useEffect, useMemo, useState } from "react";
import { FaPlus } from "react-icons/fa";

import type { Cliente, ClienteFormData } from "./types/Cliente";

import {
  atualizarCliente,
  cadastrarCliente,
  excluirCliente,
  listarClientes,
} from "./services/clienteService";

import { ClienteFormModal } from "./components/ClienteFormModal/ClienteFormModal";
import { ClienteList } from "./components/ClienteList/ClienteList";
import { SearchBar } from "./components/SearchBar/SearchBar";

import "./App.css";

export default function App() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [valorBusca, setValorBusca] = useState("");
  const [modalAberto, setModalAberto] = useState(false);
  const [clienteSelecionado, setClienteSelecionado] =
    useState<Cliente | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [mensagemErro, setMensagemErro] = useState("");

  useEffect(() => {
    carregarClientes();
  }, []);

  async function carregarClientes() {
    try {
      setCarregando(true);
      setMensagemErro("");

      const clientesCarregados = await listarClientes();

      setClientes(clientesCarregados);
    } catch {
      setMensagemErro("Não foi possível carregar os clientes.");
    } finally {
      setCarregando(false);
    }
  }

  function abrirModalCadastro() {
    setClienteSelecionado(null);
    setModalAberto(true);
  }

  function abrirModalEdicao(cliente: Cliente) {
    setClienteSelecionado(cliente);
    setModalAberto(true);
  }

  function fecharModal() {
    setClienteSelecionado(null);
    setModalAberto(false);
  }

  async function salvarCliente(dadosCliente: ClienteFormData) {
    try {
      setMensagemErro("");

      if (clienteSelecionado) {
        await atualizarCliente(clienteSelecionado.id, dadosCliente);
      } else {
        await cadastrarCliente(dadosCliente);
      }

      await carregarClientes();
      fecharModal();
    } catch {
      setMensagemErro("Não foi possível salvar o cliente.");
    }
  }

  async function removerCliente(id: string) {
    const confirmou = globalThis.confirm(
      "Deseja realmente excluir este cliente?"
    );

    if (!confirmou) {
      return;
    }

    try {
      setMensagemErro("");

      await excluirCliente(id);
      await carregarClientes();
    } catch {
      setMensagemErro("Não foi possível excluir o cliente.");
    }
  }

  const clientesFiltrados = useMemo(() => {
    const busca = valorBusca.trim().toLowerCase();

    if (!busca) {
      return clientes;
    }

    return clientes.filter((cliente) => {
      const nome = cliente.nome.toLowerCase();
      const email = cliente.email.toLowerCase();
      const telefone = cliente.telefone.toLowerCase();

      return (
        nome.includes(busca) ||
        email.includes(busca) ||
        telefone.includes(busca)
      );
    });
  }, [clientes, valorBusca]);

  return (
    <main className="app">
      <section className="clientes-page">
        <header className="clientes-page__header row row--between gap-md">
          <div className="clientes-page__heading stack stack--sm">
            <h1 className="clientes-page__title">Cadastro de clientes</h1>

            <p className="clientes-page__subtitle">
              Gerenciamento simples de clientes consumindo uma API em JSON.
            </p>
          </div>

          <button
            className="button button--primary"
            type="button"
            onClick={abrirModalCadastro}
          >
            <FaPlus />
            Novo cliente
          </button>
        </header>

        <div className="clientes-page__toolbar">
          <SearchBar
            valorBusca={valorBusca}
            onChangeBusca={setValorBusca}
          />
        </div>

        {mensagemErro && (
          <div className="message message--error clientes-page__message">
            {mensagemErro}
          </div>
        )}

        {carregando ? (
          <div className="empty-state surface">
            Carregando clientes...
          </div>
        ) : (
          <ClienteList
            clientes={clientesFiltrados}
            onEditar={abrirModalEdicao}
            onExcluir={removerCliente}
          />
        )}
      </section>

      {modalAberto && (
        <ClienteFormModal
          clienteSelecionado={clienteSelecionado}
          onSalvar={salvarCliente}
          onCancelar={fecharModal}
        />
      )}
    </main>
  );
}