import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { apiClient } from "../api/apiClient";
import { type InscricaoDTO } from "../interfaces/InscricaoDTO";
import { type ResultadoPaginado } from "../interfaces/ResultadoPaginado"; // <-- Importe o tipo correto

const fetchInscricoes = async (turmaId: number, pagina: number, termoPesquisa: string) => {
  // Alterado de Page<...> para ResultadoPaginado<...>
  const { data } = await apiClient.get<ResultadoPaginado<InscricaoDTO>>(
    `/inscricoes/paginacao`,
    {
      params: {
        pagina: pagina,
        tamanho: 5,
        turma: turmaId,
        nome: termoPesquisa
      },
    }
  );
  return data;
};

export const useRecuperarInscricoesPaginadas = (
  turmaId?: number,
  pagina?: number,
  termoPesquisa: string = ""
) => {
  return useQuery({
    queryKey: ["inscricoes", turmaId, pagina, termoPesquisa],
    queryFn: () => fetchInscricoes(turmaId!, pagina!, termoPesquisa),
    enabled: !!turmaId,
    placeholderData: keepPreviousData,
  });
};