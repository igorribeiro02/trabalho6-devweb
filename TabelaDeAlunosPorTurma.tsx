import { useInscricaoStore } from "../store/inscricaoStore";
import { useRecuperarInscricoesPaginadas } from "../hooks/useRecuperarInscricoesPaginadas";
import { useRecuperarTurmaPorId } from "../hooks/useRecuperarTurmaPorId";
import type { InscricaoDTO } from "../interfaces/InscricaoDTO";

const TabelaDeAlunosPorTurma = () => {
  const { turmaId, pagina, termoPesquisa } = useInscricaoStore();

  const { 
    data: pageData, 
    isLoading, 
    isError 
  } = useRecuperarInscricoesPaginadas(turmaId, pagina, termoPesquisa);

  const { data: turma } = useRecuperarTurmaPorId(turmaId);

  if (!turmaId) {
    return <div className="alert alert-info mt-3">Selecione uma turma acima para ver os alunos.</div>;
  }

  if (isLoading) {
    return <div className="mt-3 text-center"><strong>Carregando alunos...</strong></div>;
  }

  if (isError) {
    return <div className="alert alert-danger mt-3">Erro ao carregar dados. Verifique o servidor.</div>;
  }

  // --- CORREÇÃO PRINCIPAL AQUI ---
  // Usamos "itens" (do ResultadoPaginado) em vez de "content" (do Page)
  const inscricoes = pageData?.itens || []; 

  return (
    <div className="card border-dark mt-3">
      <div className="card-body p-0">
        {/* Cabeçalho */}
        <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom border-dark bg-white">
           <div className="fw-bold small">
              {turma ? (
                <>
                  <span className="me-3">Ano: {turma.ano}</span>
                  <span className="me-3">Período: {turma.periodo}</span>
                  <span className="me-3">Disciplina: {turma.disciplina.nome}</span>
                  <span>Prof. {turma.professor.nome}</span>
                </>
              ) : (
                <span>Carregando detalhes...</span>
              )}
           </div>
           <span className="badge bg-secondary">
              {/* Correção aqui também: totalDeItens */}
              Total: {pageData?.totalDeItens || 0} 
           </span>
        </div>

        {/* Tabela */}
        <div className="table-responsive">
            <table className="table table-bordered border-dark mb-0" style={{borderTop: "none"}}>
            <thead>
                <tr>
                <th className="text-center bg-white border-dark" style={{width: "60px"}}>ID</th>
                <th className="text-center bg-white border-dark">Nome</th>
                <th className="text-center bg-white border-dark">Email</th>
                <th className="text-center bg-white border-dark" style={{width: "150px"}}>CPF</th>
                </tr>
            </thead>
            <tbody>
                {inscricoes.length === 0 ? (
                    <tr>
                        <td colSpan={4} className="text-center p-3">
                            {termoPesquisa 
                                ? "Nenhum aluno encontrado com esse nome." 
                                : "Nenhum aluno inscrito nesta turma ainda."}
                        </td>
                    </tr>
                ) : (
                    inscricoes.map((inscricao: InscricaoDTO) => (
                    <tr key={inscricao.id}>
                        <td className="text-center fw-bold align-middle">{inscricao.id}</td>
                        <td className="fw-bold align-middle">{inscricao.aluno.nome}</td>
                        <td className="fw-bold align-middle">{inscricao.aluno.email}</td>
                        <td className="text-center fw-bold align-middle">{inscricao.aluno.cpf}</td>
                    </tr>
                    ))
                )}
            </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default TabelaDeAlunosPorTurma;

