import { useState, useEffect } from "react";
import useRecuperarTurmas from "../hooks/useRecuperarTurmas";
import useRecuperarInscricoesPorTurma from "../hooks/useRecuperarInscricoesPorTurma";
import TabelaDeInscricoesComAddGrupo from "../components/TabelaDeInscricoesComAddGrupo";
import type { Turma } from "../interfaces/Turma";
import type { Aluno } from "../interfaces/Aluno";
import { Formatters } from "../util/Formatters";

const AlunosPorTurmaPage = () => {
  // 1. Estado inicial deve ser vazio ("") conforme requisito
  const [idTurma, setIdTurma] = useState<string>("");
  
  // 2. Busca as turmas com React Query
  const { 
    data: turmas, 
    error: erroTurmas, 
    isLoading: carregandoTurmas 
  } = useRecuperarTurmas();

  // 3. Encontra o objeto Turma selecionado para pegar o CÓDIGO (A001, etc)
  // Isso é necessário porque o select só nos dá o ID, mas o LocalStorage precisa do Código.
  const turmaSelecionada = turmas?.find((t: Turma) => t.id === Number(idTurma));
  const codigoTurma = turmaSelecionada ? turmaSelecionada.codigo : null;

  // 4. Busca os alunos (inscrições) com React Query
  // Se não tiver idTurma, passa string vazia para não buscar nada
  const {
    data: inscricoes,
    isPending: carregandoAlunos,
    error: erroAlunos,
  } = useRecuperarInscricoesPorTurma(idTurma);

  // 5. Estado do Grupo de Alunos (Array de IDs)
  const [grupo, setGrupo] = useState<number[]>([]);

  // Efeito para CARREGAR do LocalStorage quando a turma muda
  useEffect(() => {
    if (codigoTurma) {
      // Requisito: Chave deve ser o código da turma (ex: "A001")
      const dadosSalvos = localStorage.getItem(codigoTurma);
      if (dadosSalvos) {
        setGrupo(JSON.parse(dadosSalvos));
      } else {
        setGrupo([]);
      }
    } else {
      setGrupo([]);
    }
  }, [codigoTurma]); // Roda sempre que o código da turma mudar

  // Efeito para SALVAR no LocalStorage quando o grupo muda
  useEffect(() => {
    if (codigoTurma) {
      localStorage.setItem(codigoTurma, JSON.stringify(grupo));
    }
  }, [grupo, codigoTurma]);

  // Funções de ação
  const adicionarAoGrupo = (aluno: Aluno) => {
    setGrupo((prev) => [...prev, aluno.id]);
  };

  const removerDoGrupo = (aluno: Aluno) => {
    setGrupo((prev) => prev.filter((id) => id !== aluno.id));
  };

  if (erroTurmas) return <div className="alert alert-danger">Erro ao carregar turmas.</div>;
  if (erroAlunos) return <div className="alert alert-danger">Erro ao carregar alunos.</div>;

  return (
    <div className="container mt-4">
      <div className="mb-3">
        <label htmlFor="selectTurma" className="form-label fw-bold fs-5">
          Turma
        </label>
        <select
          id="selectTurma"
          className="form-select border-dark"
          value={idTurma}
          onChange={(e) => setIdTurma(e.target.value)}
          disabled={carregandoTurmas}
        >
          {/* Requisito: Opção padrão inicial */}
          <option value="">Selecione uma turma</option>
          
          {turmas?.map((turma: Turma) => (
            <option key={turma.id} value={turma.id}>
              {/* Exibe: A001 - Nome da Disciplina ... */}
              {turma.codigo} - {Formatters.getFullTurmaNome(turma)}
            </option>
          ))}
        </select>
      </div>

      {/* Requisito: Tabela vazia (ou oculta) até selecionar turma */}
      {!idTurma ? (
        <div className="alert alert-light border">
          Por favor, selecione uma turma para ver os alunos.
        </div>
      ) : carregandoAlunos ? (
        <p>Carregando alunos...</p>
      ) : (
        <TabelaDeInscricoesComAddGrupo
          inscricoes={inscricoes || []}
          grupo={grupo}
          adicionarAoGrupo={adicionarAoGrupo}
          removerDoGrupo={removerDoGrupo}
        />
      )}
    </div>
  );
};

export default AlunosPorTurmaPage;
