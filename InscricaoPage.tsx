import InscricaoForm from "../components/InscricaoForm";
import Pesquisa from "../components/Pesquisa";
import TabelaDeAlunosPorTurma from "../components/TabelaDeAlunosPorTurma";
import Paginacao from "../components/Paginacao";
import { useInscricaoStore } from "../store/inscricaoStore";
import { useRecuperarInscricoesPaginadas } from "../hooks/useRecuperarInscricoesPaginadas";

const InscricaoPage = () => {
  const { turmaId, pagina } = useInscricaoStore();
  
  // Apenas para pegar o total de elementos para o topo da página
  const { data } = useRecuperarInscricoesPaginadas(turmaId, pagina);

  return (
    <div className="container my-4" style={{ maxWidth: "900px" }}>
      
      {/* Barra Superior com Total (Simulando a NavBar da imagem se necessário, ou apenas info) */}
      <div className="d-flex justify-content-end mb-2">
          <span className="fw-bold fs-5">
            Total de alunos da turma: {data?.totalDeItens || 0}
          </span>
      </div>

      <InscricaoForm />
      
      <Pesquisa />
      
      <TabelaDeAlunosPorTurma />
      
      <Paginacao />
    </div>
  );
};

export default InscricaoPage;