import { useInscricaoStore } from "../store/inscricaoStore";

const Pesquisa = () => {
  // Obtém o valor e a função do Zustand
  const { termoPesquisa, setTermoPesquisa, turmaId } = useInscricaoStore();

  return (
    <div className="card border-dark mb-3">
      <div className="card-body d-flex align-items-center py-3">
        <label className="fw-bold me-3">Pesquisa</label>
        <input
          type="text"
          className="form-control border-dark"
          placeholder="Informe o nome de um aluno"
          value={termoPesquisa}
          // Ao digitar, chama o setTermoPesquisa que já reseta a página para 0
          onChange={(e) => setTermoPesquisa(e.target.value)}
          disabled={!turmaId}
          style={{ maxWidth: "100%" }}
        />
      </div>
    </div>
  );
};

export default Pesquisa;