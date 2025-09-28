// Criando a função somar que recebe dois números e retorna a soma
function somar(numero1, numero2) {
    return numero1 + numero2;
}

// Criando uma variável para armazenar o resultado da função
let resultado = somar(5, 3);

// Exibindo o resultado no console
console.log(resultado);

// Exemplos adicionais com diferentes valores:
console.log('\n--- Testando com diferentes valores ---');

let soma1 = somar(10, 20);
console.log(`10 + 20 = ${soma1}`);

let soma2 = somar(7.5, 2.3);
console.log(`7.5 + 2.3 = ${soma2}`);

let soma3 = somar(-5, 8);
console.log(`-5 + 8 = ${soma3}`);

let soma4 = somar(100, 50);
console.log(`100 + 50 = ${soma4}`);

// Exemplo usando a função diretamente no console.log
console.log('\n--- Usando a função diretamente no console.log ---');
console.log('Resultado de 15 + 25:', somar(15, 25));
console.log('Resultado de 3.14 + 2.86:', somar(3.14, 2.86));

// Exemplo com variáveis como argumentos
console.log('\n--- Usando variáveis como argumentos ---');
let a = 12;
let b = 18;
let somaVariaveis = somar(a, b);
console.log(`${a} + ${b} = ${somaVariaveis}`);