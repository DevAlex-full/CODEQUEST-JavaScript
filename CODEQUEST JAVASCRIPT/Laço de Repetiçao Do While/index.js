// Usando loop do while para exibir os números de 1 a 10
console.log('Números de 1 a 10 usando do while:');
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 10);

// Exemplos adicionais com diferentes variações:
console.log('\n--- Exemplo: números pares de 2 a 10 ---');
let pares = 2;
do {
    console.log(pares);
    pares += 2;
} while (pares <= 10);

console.log('\n--- Exemplo: números ímpares de 1 a 9 ---');
let impares = 1;
do {
    console.log(impares);
    impares += 2;
} while (impares <= 9);

console.log('\n--- Exemplo: contagem regressiva de 10 a 1 ---');
let regressiva = 10;
do {
    console.log(regressiva);
    regressiva--;
} while (regressiva >= 1);

// Demonstrando a diferença do do while: executa pelo menos uma vez
console.log('\n--- Exemplo: demonstrando que executa pelo menos uma vez ---');
let teste = 15; // valor já maior que 10
do {
    console.log(`Executou uma vez com valor: ${teste}`);
    teste++;
} while (teste <= 10);