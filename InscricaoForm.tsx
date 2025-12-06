import AlunoComboBox from "./AlunoComboBox";
import DisciplinaComboBox from "./DisciplinaComboBox";
import TurmaComboBox from "./TurmaComboBox";
import { useInscricaoStore } from "../store/inscricaoStore";
import { useInscreverAluno } from "../hooks/useInscreverAluno";

const InscricaoForm = () => {
  const { turmaId, alunoId, setAlunoId } = useInscricaoStore();
  const { mutate: inscreverAluno, isPending } = useInscreverAluno();

  const handleInscrever = () => {
    if (turmaId && alunoId) {
      inscreverAluno(
        { turmaId, alunoId },
        {
          onSuccess: () => setAlunoId(undefined), // Limpa o combo de alunos após sucesso
          onError: () => alert("Erro ao inscrever aluno.")
        }
      );
    }
  };

  return (
    <div className="card border-dark mb-3">
      <div className="card-body">
        <h5 className="card-title" style={{ textDecoration: "underline", fontWeight: "bold" }}>
          Inscrição de Aluno em Turma
        </h5>
        
        {/* Linha 1: Disciplina e Turma */}
        <div className="row mb-2 align-items-center">
          <div className="col-md-6 d-flex align-items-center">
             <label className="fw-bold me-2 w-25">Disciplina:</label>
             <div className="flex-grow-1">
                <DisciplinaComboBox />
             </div>
          </div>
          <div className="col-md-6 d-flex align-items-center">
             <label className="fw-bold me-2 w-25">Turma:</label>
             <div className="flex-grow-1">
                <TurmaComboBox />
             </div>
          </div>
        </div>

        {/* Linha 2: Nome do Aluno */}
        <div className="row mb-2 align-items-center">
          <div className="col-md-6 d-flex align-items-center">
             <label className="fw-bold me-2 w-25">Nome:</label>
             <div className="flex-grow-1">
                <AlunoComboBox />
             </div>
          </div>
        </div>

        {/* Botão Inscrever */}
        <div className="row">
           <div className="col-md-6 offset-md-0"> {/* Ajuste para alinhar com o input de nome */}
              <div className="d-flex">
                <span className="w-25 me-2"></span> {/* Espaçador para alinhar com o input acima */}
                <button 
                  className="btn btn-light border-dark fw-bold flex-grow-1"
                  onClick={handleInscrever}
                  disabled={!turmaId || !alunoId || isPending}
                >
                  {isPending ? "Inscrevendo..." : "Inscrever Aluno"}
                </button>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default InscricaoForm;