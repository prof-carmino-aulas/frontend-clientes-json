import { useEffect, useState } from "react";
import { FaSave, FaTimes } from "react-icons/fa";
import type { Cliente, ClienteFormData } from "../../types/Cliente";
import "./ClienteFormModal.css";

interface ClienteFormModalProps {
  clienteSelecionado: Cliente | null;
  onSalvar: (dadosCliente: ClienteFormData) => void;
  onCancelar: () => void;
}

const formularioInicial: ClienteFormData = {
  nome: "",
  email: "",
  telefone: "",
};

export function ClienteFormModal({
  clienteSelecionado,
  onSalvar,
  onCancelar,
}: Readonly<ClienteFormModalProps>) {
  const [formData, setFormData] =
    useState<ClienteFormData>(formularioInicial);

  const tituloModal = clienteSelecionado
    ? "Editar cliente"
    : "Adicionar cliente";

  useEffect(() => {
    if (clienteSelecionado) {
      setFormData({
        nome: clienteSelecionado.nome,
        email: clienteSelecionado.email,
        telefone: clienteSelecionado.telefone,
      });

      return;
    }

    setFormData(formularioInicial);
  }, [clienteSelecionado]);

  function atualizarCampo(campo: keyof ClienteFormData, valor: string) {
    setFormData((dadosAtuais) => ({
      ...dadosAtuais,
      [campo]: valor,
    }));
  }

  function enviarFormulario(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSalvar(formData);
  }

  return (
    <div className="modal-overlay">
      <section className="cliente-modal">
        <header className="cliente-modal__header row row--between gap-md">
          <h2 className="cliente-modal__title">{tituloModal}</h2>

          <button
            className="icon-button icon-button--neutral"
            type="button"
            onClick={onCancelar}
            title="Fechar"
          >
            <FaTimes />
          </button>
        </header>

        <form className="cliente-modal__form stack" onSubmit={enviarFormulario}>
          <div className="form-field">
            <label className="form-label" htmlFor="nome">
              Nome
            </label>

            <input
              id="nome"
              className="form-input"
              type="text"
              value={formData.nome}
              onChange={(event) => atualizarCampo("nome", event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="email">
              E-mail
            </label>

            <input
              id="email"
              className="form-input"
              type="email"
              value={formData.email}
              onChange={(event) => atualizarCampo("email", event.target.value)}
              required
            />
          </div>

          <div className="form-field">
            <label className="form-label" htmlFor="telefone">
              Telefone
            </label>

            <input
              id="telefone"
              className="form-input"
              type="text"
              value={formData.telefone}
              onChange={(event) =>
                atualizarCampo("telefone", event.target.value)
              }
              required
            />
          </div>

          <footer className="cliente-modal__footer row row--end gap-sm">
            <button
              className="button button--secondary"
              type="button"
              onClick={onCancelar}
            >
              Cancelar
            </button>

            <button className="button button--primary" type="submit">
              <FaSave />
              Salvar
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}