import { useParams, Link } from "react-router-dom"; // Adicionei Link para botão de voltar
import { useRecuperarTurmaEDetalhes } from "../hooks/useRecuperarTurmasEDetalhes";
import type { Inscricao } from "../interfaces/Inscricao";
import useRecuperarInscricoesPorTurma from "../hooks/useRecuperarInscricoesPorTurma";

export default function TurmaDetalhesPage() {
  const { id } = useParams();
  
  // Recupera os alunos inscritos
  const { 
    data: inscricoes, 
    error: errorRecuperarIncricoes 
  } = useRecuperarInscricoesPorTurma(id!);

  // Recupera os dados da turma (Professor, Disciplina, etc)
  const {
    data: turma,
    isPending: carregandoTurma,
    error: erroRecuperarTurma,
  } = useRecuperarTurmaEDetalhes(id!);

  if (erroRecuperarTurma || errorRecuperarIncricoes)
    return <div className="alert alert-danger mt-3">Erro recuperando detalhes da turma.</div>;
    
  if (carregandoTurma || !turma) return <p className="mt-3">Carregando...</p>;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1>Detalhes da Turma</h1>
        <Link to="/listar-turmas" className="btn btn-secondary">Voltar</Link>
      </div>
      
      <div className="card border-dark mb-4">
        <div className="card-body">
            <h5 className="card-title fw-bold text-decoration-underline">
                {turma.codigo} - {turma.disciplina?.nome}
            </h5>
            <div className="row mt-3">
                <div className="col-md-4">
                    <p><strong>Ano:</strong> {turma.ano}</p>
                </div>
                <div className="col-md-4">
                    <p><strong>Período:</strong> {turma.periodo}</p>
                </div>
                <div className="col-md-4">
                    <p><strong>Professor:</strong> {turma.professor?.nome}</p>
                </div>
            </div>
        </div>
      </div>

      <div className="turma-inscricoes">
        <h4>Alunos Inscritos</h4>
        <hr />
        
        {inscricoes && inscricoes.length > 0 ? (
          <div className="table-responsive">
            <table className="table table-striped table-bordered border-dark">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {inscricoes.map((inscricao: Inscricao) => (
                    <tr key={inscricao.id}>
                        <td>{inscricao.aluno.id}</td>
                        <td>{inscricao.aluno.nome}</td>
                        <td>{inscricao.aluno.email}</td>
                    </tr>
                    ))}
                </tbody>
            </table>
          </div>
        ) : (
          <div className="alert alert-info">Não há inscrições nesta turma.</div>
        )}
      </div>
    </div>
  );
}