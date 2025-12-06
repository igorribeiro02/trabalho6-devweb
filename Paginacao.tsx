import { useInscricaoStore } from "../store/inscricaoStore";
import { useRecuperarInscricoesPaginadas } from "../hooks/useRecuperarInscricoesPaginadas";

const Paginacao = () => {
  const { turmaId, pagina, setPagina, termoPesquisa } = useInscricaoStore();
  
  // Passamos o termoPesquisa para garantir que a paginação corresponda à busca atual
  const { data } = useRecuperarInscricoesPaginadas(turmaId, pagina, termoPesquisa);

  // Verificação de segurança: Se não tem dados ou o total de páginas é 0 ou 1, não exibe a paginação
  // OBS: Usamos 'totalDePaginas' porque é assim que vem do Java
  if (!turmaId || !data || data.totalDePaginas <= 1) {
    return null;
  }

  const { totalDePaginas } = data; // <--- AQUI ESTAVA O ERRO (antes era totalPages)

  // Funções de navegação com verificação
  const handleAnterior = () => {
    if (pagina > 0) {
      setPagina(pagina - 1);
    }
  };

  const handleProximo = () => {
    // Verifica se a próxima página existe antes de mudar
    if (pagina < totalDePaginas - 1) {
      setPagina(pagina + 1);
    }
  };

  // Cria um array para desenhar os botões numéricos
  const paginas = Array.from({ length: totalDePaginas }, (_, i) => i);

  return (
    <div className="d-flex justify-content-center mt-3">
      <nav aria-label="Navegação de página">
        <ul className="pagination">
          
          {/* Botão ANTERIOR */}
          <li className={`page-item ${pagina === 0 ? "disabled" : ""}`}>
            <button
              className="page-link"
              onClick={handleAnterior}
              disabled={pagina === 0} // Bloqueia se for a primeira página
            >
              <span aria-hidden="true">&laquo;</span>
            </button>
          </li>

          {/* Números das Páginas */}
          {paginas.map((numPagina) => (
            <li
              key={numPagina}
              className={`page-item ${pagina === numPagina ? "active" : ""}`}
            >
              <button
                className="page-link"
                onClick={() => setPagina(numPagina)}
              >
                {numPagina + 1}
              </button>
            </li>
          ))}

          {/* Botão PRÓXIMO */}
          <li
            className={`page-item ${
              pagina === totalDePaginas - 1 ? "disabled" : ""
            }`}
          >
            <button
              className="page-link"
              onClick={handleProximo}
              // AQUI É A VERIFICAÇÃO QUE VOCÊ PEDIU:
              // Se a página atual for a última (total - 1), o botão fica desabilitado.
              disabled={pagina === totalDePaginas - 1}
            >
              <span aria-hidden="true">&raquo;</span>
            </button>
          </li>
          
        </ul>
      </nav>
    </div>
  );
};

export default Paginacao;
