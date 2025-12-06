import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useInscricaoStore } from "../store/inscricaoStore";
import TabelaDeAlunosPorTurma from "./TabelaDeAlunosPorTurma";
import Paginacao from "./Paginacao";

const TurmaDetalhesHome = () => {
  // 1. Captura o ID da turma que está na URL (ex: /1, /5)
  const { idTurma } = useParams<{ idTurma: string }>();
  
  // 2. Acessa as funções para atualizar o estado global
  const { setTurmaId, setPagina } = useInscricaoStore();

  // 3. Efeito "Cola": Sempre que o ID da URL mudar, atualiza o Zustand
  useEffect(() => {
    if (idTurma) {
      const id = Number(idTurma);
      if (!isNaN(id)) {
        setTurmaId(id); // Atualiza o ID da turma no estado global
        setPagina(0);   // Reseta para a primeira página
      }
    } else {
      // Se não tiver ID na URL (ex: acessou apenas /), limpa a seleção
      setTurmaId(undefined);
    }
  }, [idTurma, setTurmaId, setPagina]);

  // 4. Se não houver turma selecionada na URL, exibe mensagem ou vazio
  if (!idTurma) {
    return (
      <div className="text-center mt-5 text-muted">
        Selecione uma turma na lista ao lado para ver os detalhes.
      </div>
    );
  }

  // 5. Renderiza a Tabela e a Paginação (que leem o ID do Zustand automaticamente)
  return (
    <div className="p-2">
      {/* A Tabela já possui o cabeçalho com Ano, Período, Prof, etc. */}
      <TabelaDeAlunosPorTurma />
      
      <Paginacao />
    </div>
  );
};

export default TurmaDetalhesHome;