import { FaEdit, FaTrash } from "react-icons/fa";
import type { Cliente } from "../../types/Cliente";
import "./ClienteItem.css";

interface ClienteItemProps {
  cliente: Cliente;
  onEditar: (cliente: Cliente) => void;
  onExcluir: (id: string) => void;
}

export function ClienteItem({
  cliente,
  onEditar,
  onExcluir,
}: Readonly<ClienteItemProps>) {
  return (
    <article className="cliente-item surface row row--between gap-md">
      <div className="cliente-item__content stack stack--sm">
        <h3 className="cliente-item__name">{cliente.nome}</h3>

        <p className="cliente-item__info">
          <strong>E-mail:</strong> {cliente.email}
        </p>

        <p className="cliente-item__info">
          <strong>Telefone:</strong> {cliente.telefone}
        </p>
      </div>

      <div className="cliente-item__actions row gap-sm">
        <button
          className="icon-button icon-button--edit"
          type="button"
          onClick={() => onEditar(cliente)}
          title="Editar cliente"
        >
          <FaEdit />
        </button>

        <button
          className="icon-button icon-button--delete"
          type="button"
          onClick={() => onExcluir(cliente.id)}
          title="Excluir cliente"
        >
          <FaTrash />
        </button>
      </div>
    </article>
  );
}