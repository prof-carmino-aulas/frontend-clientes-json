import { FaSearch } from "react-icons/fa";
import "./SearchBar.css";

interface SearchBarProps {
  valorBusca: string;
  onChangeBusca: (valor: string) => void;
}

export function SearchBar({ valorBusca, onChangeBusca }: Readonly<SearchBarProps>) {
  return (
    <div className="search-bar surface row gap-md">
      <FaSearch className="search-bar__icon" />

      <input
        className="search-bar__input"
        type="text"
        placeholder="Buscar cliente por nome, e-mail ou telefone"
        value={valorBusca}
        onChange={(event) => onChangeBusca(event.target.value)}
      />
    </div>
  );
}