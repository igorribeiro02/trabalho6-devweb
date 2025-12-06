import { create } from 'zustand';

interface InscricaoState {
    disciplinaId?: number;
    turmaId?: number;
    alunoId?: number;
    termoPesquisa: string;
    pagina: number;

    setDisciplinaId: (id?: number) => void;
    setTurmaId: (id?: number) => void;
    setAlunoId: (id?: number) => void;
    setTermoPesquisa: (termo: string) => void;
    setPagina: (pagina: number) => void;
}

export const useInscricaoStore = create<InscricaoState>((set) => ({
    disciplinaId: undefined,
    turmaId: undefined,
    alunoId: undefined,
    termoPesquisa: '',
    pagina: 0,

    setDisciplinaId: (id) => set(() => ({ 
        disciplinaId: id, 
        turmaId: undefined, // Limpa a turma
        alunoId: undefined, // Limpa o aluno
        pagina: 0,          // Reseta a página
        termoPesquisa: ''   // Limpa a pesquisa
    })),

    setTurmaId: (id) => set(() => ({ 
        turmaId: id, 
        alunoId: undefined, 
        pagina: 0,          // Reseta a página
        termoPesquisa: ''   // Limpa a pesquisa ao trocar de turma
    })),

    setAlunoId: (id) => set({ alunoId: id }),

    // --- A CORREÇÃO ESTÁ AQUI ---
    setTermoPesquisa: (termo) => set(() => ({
        termoPesquisa: termo,
        pagina: 0, // <--- OBRIGATÓRIO: Reseta para a primeira página ao pesquisar
    })),

    setPagina: (pagina) => set({ pagina }),
}));

