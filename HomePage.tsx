import { NavLink, Outlet, useNavigate } from "react-router-dom";
import useRecuperarTurmas from "../hooks/useRecuperarTurmas";
import type { Turma } from "../interfaces/Turma";
import { useState, useEffect } from "react";
import { useInscricaoStore } from "../store/inscricaoStore";

const HomePage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: turmas, error } = useRecuperarTurmas();
  const { setTurmaId } = useInscricaoStore();
  const navigate = useNavigate();

  // Limpa a seleção global quando o termo de pesquisa é limpo (opcional, mas bom para UX)
  useEffect(() => {
    if (searchTerm === "") {
      setTurmaId(undefined);
      navigate("/"); // Volta para a raiz para limpar a direita
    }
  }, [searchTerm, setTurmaId, navigate]);

  if (error) return <div className="alert alert-danger">Erro ao carregar turmas.</div>;

  // Lógica de Filtro: Retorna vazio se não tiver termo de pesquisa
  const filteredTurmas = searchTerm.trim() === "" 
    ? [] 
    : turmas?.filter((turma: Turma) => {
        const term = searchTerm.toLowerCase();
        // Pesquisa pelo Código (ex: A001) ou Nome da Disciplina
        return turma.codigo.toLowerCase().includes(term) || 
               turma.disciplina.nome.toLowerCase().includes(term);
      }) || [];

  return (
    <div className="container mt-4">
      {/* 1. Barra de Pesquisa (Topo) */}
      <div className="row mb-3">
        <div className="col-12">
            <div className="d-flex align-items-center border border-dark p-2">
                <label className="fw-bold me-2 fs-5">Pesquisa:</label>
                <input
                    type="text"
                    className="form-control border-dark shadow-none"
                    placeholder="Digite o código da turma (ex: A001)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>
      </div>

      {/* 2. Layout Dividido (Lista Esquerda | Detalhes Direita) */}
      <div className="row border border-dark mx-0 py-3" style={{ minHeight: "400px" }}>
        
        {/* COLUNA ESQUERDA: Lista de Turmas */}
        <div className="col-md-3 border-end border-dark">
            <h5 className="text-center fw-bold text-decoration-underline mb-3">Turmas</h5>
            
            {filteredTurmas.length === 0 && searchTerm !== "" && (
                <p className="text-muted text-center">Nenhuma turma encontrada.</p>
            )}

            <div className="list-group list-group-flush">
                {filteredTurmas.map((turma: Turma) => (
                    <NavLink
                        key={turma.id}
                        to={`/${turma.id}`}
                        className={({ isActive }) =>
                            `list-group-item list-group-item-action border border-dark mb-1 text-center fw-bold ${
                                isActive ? "bg-secondary text-white" : ""
                            }`
                        }
                    >
                        {turma.codigo}
                    </NavLink>
                ))}
            </div>
        </div>

        {/* COLUNA DIREITA: Tabela de Alunos (Renderizada pelo Router) */}
        <div className="col-md-9">
            <Outlet />
        </div>

      </div>
    </div>
  );
};

export default HomePage;