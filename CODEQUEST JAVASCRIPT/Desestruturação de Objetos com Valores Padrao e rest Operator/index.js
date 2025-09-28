// Criando o objeto usuario com nome e idade
const usuario = {
    nome: "Carlos Silva",
    idade: 30,
    email: "carlos@email.com",
    telefone: "(11) 99999-9999"
};

// Fazendo a desestruturação com valor padrão para cidade e rest operator
const { nome, idade, cidade = 'Desconhecida', ...resto } = usuario;

// Criando novo objeto juntando nome, cidade e as propriedades do resto
const novoUsuario = {
    nome,
    cidade,
    ...resto
};

// Exibindo o objeto novoUsuario no console
console.log("novoUsuario:", novoUsuario);