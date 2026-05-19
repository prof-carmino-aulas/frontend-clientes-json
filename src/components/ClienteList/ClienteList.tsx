import type { Cliente } from "../../types/Cliente";
import { ClienteItem } from "../ClienteItem/ClienteItem";
import "./ClienteList.css";

interface ClienteListProps {
  clientes: Cliente[];
  onEditar: (cliente: Cliente) => void;
  onExcluir: (id: string) => void;
}

export function ClienteList({
  clientes,
  onEditar,
  onExcluir,
}: Readonly<ClienteListProps>) {
  if (clientes.length === 0) {
    return (
      <div className="empty-state surface">
        Nenhum cliente encontrado.
      </div>
    );
  }

  return (
    <section className="cliente-list stack stack--md">
      {clientes.map((cliente) => (
        <ClienteItem
          key={cliente.id}
          cliente={cliente}
          onEditar={onEditar}
          onExcluir={onExcluir}
        />
      ))}
    </section>
  );
}