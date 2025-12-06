package com.igorribeiro.trabalho5;

import com.igorribeiro.trabalho5.model.*;
import com.igorribeiro.trabalho5.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.time.LocalDate;
import java.util.List;
import java.util.ArrayList;
import java.util.Arrays;

@RequiredArgsConstructor
@SpringBootApplication
public class Trabalho5Application implements CommandLineRunner {

    private final AlunoRepository alunoRepository;
    private final InscricaoRepository inscricaoRepository;
    private final TurmaRepository turmaRepository;
    private final ProfessorRepository professorRepository;
    private final DisciplinaRepository disciplinaRepository;

    public static void main(String[] args) {
        SpringApplication.run(Trabalho5Application.class, args);
    }

    @Override
    public void run(String... args) throws Exception {
        // --- 1. CRIAR DISCIPLINAS ---
        Disciplina dWeb = disciplinaRepository.save(new Disciplina("Desenvolvimento Web", 64));
        Disciplina dMat = disciplinaRepository.save(new Disciplina("Matemática Discreta", 64));
        Disciplina dCalc = disciplinaRepository.save(new Disciplina("Cálculo II", 64));
        Disciplina dPoo = disciplinaRepository.save(new Disciplina("Programação OO", 64));

        // --- 2. CRIAR PROFESSORES ---
        Professor pCarlos = professorRepository.save(new Professor("Carlos", "carlos@ic.uff.br"));
        Professor pDenise = professorRepository.save(new Professor("Denise", "denise@ic.uff.br"));
        Professor pJoana = professorRepository.save(new Professor("Joana", "joana@ic.uff.br"));

        // --- 3. CRIAR TURMAS ---
        Turma tWeb1 = turmaRepository.save(new Turma("2025", "1º Semestre", pCarlos, dWeb, "WEB01"));
        Turma tWeb2 = turmaRepository.save(new Turma("2025", "2º Semestre", pCarlos, dWeb, "WEB02"));
        Turma tMat1 = turmaRepository.save(new Turma("2025", "1º Semestre", pJoana, dMat, "MAT01"));
        Turma tCalc1 = turmaRepository.save(new Turma("2025", "1º Semestre", pDenise, dCalc, "CAL01"));
        Turma tPoo1 = turmaRepository.save(new Turma("2025", "1º Semestre", pCarlos, dPoo, "POO01"));

        // --- 4. CRIAR ALUNOS COM NOMES REAIS ---
        List<String> nomes = Arrays.asList(
                "Ana Silva", "Beatriz Santos", "Carlos Oliveira", "Daniel Souza", "Eduardo Lima",
                "Fernanda Costa", "Gabriel Pereira", "Helena Rodrigues", "Igor Ribeiro", "Julia Martins",
                "Kaio Alves", "Larissa Ferreira", "Mariana Rocha", "Nicolas Azevedo", "Olivia Mendes",
                "Pedro Henrique", "Quintino Bocaiuva", "Rafael Nogueira", "Sarah Campos", "Thiago Duarte",
                "Ursula Moura", "Vinicius Cardoso", "Wagner Batista", "Xavier Ramos", "Yasmin Pinto",
                "Zeca Pagodinho", "Amanda Correia", "Bernardo Dias", "Camila Farias", "Diego Guimarães",
                "Elisa Jesus", "Felipe Lopes", "Gustavo Machado", "Heitor Neves", "Isabela Pires"
        );

        List<Aluno> alunos = new ArrayList<>();
        int cpfContador = 10;

        for (String nome : nomes) {
            String[] partes = nome.toLowerCase().split(" ");
            String email = partes[0] + "." + partes[1] + "@email.com";
            String cpf = "111.222.333-" + cpfContador;

            alunos.add(alunoRepository.save(new Aluno(nome, email, cpf)));
            cpfContador++;
        }

        // --- 5. REALIZAR INSCRIÇÕES ---
        LocalDate hoje = LocalDate.now();

        // TURMA CHEIA (WEB01) - Para testar paginação (25 alunos)
        for (int i = 0; i < 25; i++) {
            inscricaoRepository.save(new Inscricao(tWeb1, alunos.get(i), hoje.minusDays(i)));
        }

        // TURMA PEQUENA (MAT01) - 3 alunos
        inscricaoRepository.save(new Inscricao(tMat1, alunos.get(25), hoje));
        inscricaoRepository.save(new Inscricao(tMat1, alunos.get(26), hoje));
        inscricaoRepository.save(new Inscricao(tMat1, alunos.get(27), hoje));

        // TURMA ESPALHADA (CALC01)
        inscricaoRepository.save(new Inscricao(tCalc1, alunos.get(0), hoje));
        inscricaoRepository.save(new Inscricao(tCalc1, alunos.get(1), hoje));

        // NOTA: A turma tPoo1 (POO01) continua vazia para testes.

        System.out.println("--- Banco de dados populado com sucesso! ---");
    }
}