// Criando o primeiro array de números
const numeros1 = [1, 2, 3];

// Criando o segundo array de números
const numeros2 = [4, 5, 6];

// Usando spread operator para juntar os dois arrays
const todosNumeros = [...numeros1, ...numeros2];

// Criando o objeto pessoa com nome e idade
const pessoa = {
    nome: "Ana Costa",
    idade: 25
};

// Usando spread operator para criar novo objeto com propriedade adicional
const pessoaAtualizada = {
    ...pessoa,
    cidade: "Rio de Janeiro"
};

// Exibindo todos os resultados no console
console.log("numeros1:", numeros1);
console.log("numeros2:", numeros2);
console.log("todosNumeros:", todosNumeros);
console.log("pessoa:", pessoa);
console.log("pessoaAtualizada:", pessoaAtualizada);