// Criando o array de alunos com objetos contendo nome e nota
const alunos = [
    { nome: "Pedro Lima", nota: 7.5 },
    { nome: "Sofia Mendes", nota: 8.2 },
    { nome: "Gabriel Rocha", nota: 6.8 },
    { nome: "Isabella Torres", nota: 9.1 },
    { nome: "Lucas Barbosa", nota: 7.0 }
];

// Usando map() para criar novo array com as notas aumentadas em 1 ponto
const alunosAtualizados = alunos.map(aluno => ({
    nome: aluno.nome,
    nota: aluno.nota + 1
}));

// Exibindo o array original de alunos
console.log("Array alunos:", alunos);

// Exibindo o array de alunos atualizados
console.log("Array alunosAtualizados:", alunosAtualizados);