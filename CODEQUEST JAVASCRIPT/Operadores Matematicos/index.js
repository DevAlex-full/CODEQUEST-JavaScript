// Criando variáveis numéricas
let numero1 = 15;
let numero2 = 4;
let numero3 = 8;
let numero4 = 2.5;

console.log("=== VARIÁVEIS CRIADAS ===");
console.log("Número 1:", numero1);
console.log("Número 2:", numero2);
console.log("Número 3:", numero3);
console.log("Número 4:", numero4);
console.log("");

// OPERAÇÕES MATEMÁTICAS

console.log("=== OPERAÇÕES DE SOMA ===");
let soma1 = numero1 + numero2;
let soma2 = numero3 + numero4;
let somaTotal = numero1 + numero2 + numero3 + numero4;

console.log(`${numero1} + ${numero2} = ${soma1}`);
console.log(`${numero3} + ${numero4} = ${soma2}`);
console.log(`Soma de todos os números: ${somaTotal}`);
console.log("");

console.log("=== OPERAÇÕES DE SUBTRAÇÃO ===");
let subtracao1 = numero1 - numero2;
let subtracao2 = numero3 - numero4;
let subtracao3 = numero4 - numero2;

console.log(`${numero1} - ${numero2} = ${subtracao1}`);
console.log(`${numero3} - ${numero4} = ${subtracao2}`);
console.log(`${numero4} - ${numero2} = ${subtracao3}`);
console.log("");

console.log("=== OPERAÇÕES DE MULTIPLICAÇÃO ===");
let multiplicacao1 = numero1 * numero2;
let multiplicacao2 = numero3 * numero4;
let multiplicacao3 = numero1 * numero3;

console.log(`${numero1} × ${numero2} = ${multiplicacao1}`);
console.log(`${numero3} × ${numero4} = ${multiplicacao2}`);
console.log(`${numero1} × ${numero3} = ${multiplicacao3}`);
console.log("");

console.log("=== OPERAÇÕES DE DIVISÃO ===");
let divisao1 = numero1 / numero2;
let divisao2 = numero3 / numero4;
let divisao3 = numero1 / numero3;

console.log(`${numero1} ÷ ${numero2} = ${divisao1}`);
console.log(`${numero3} ÷ ${numero4} = ${divisao2}`);
console.log(`${numero1} ÷ ${numero3} = ${divisao3.toFixed(2)}`);
console.log("");

console.log("=== OPERAÇÕES DE RESTO DA DIVISÃO (MÓDULO) ===");
let resto1 = numero1 % numero2;
let resto2 = numero3 % numero2;
let resto3 = 17 % 5; // Exemplo adicional

console.log(`${numero1} % ${numero2} = ${resto1} (resto da divisão de 15 por 4)`);
console.log(`${numero3} % ${numero2} = ${resto2} (resto da divisão de 8 por 4)`);
console.log(`17 % 5 = ${resto3} (resto da divisão de 17 por 5)`);
console.log("");

console.log("=== OPERAÇÕES COMBINADAS ===");
let operacaoCombinadaA = (numero1 + numero2) * numero3;
let operacaoCombinadaB = numero1 / numero2 + numero3;
let operacaoCombinadaC = (numero1 - numero2) % numero3;

console.log(`(${numero1} + ${numero2}) × ${numero3} = ${operacaoCombinadaA}`);
console.log(`${numero1} ÷ ${numero2} + ${numero3} = ${operacaoCombinadaB}`);
console.log(`(${numero1} - ${numero2}) % ${numero3} = ${operacaoCombinadaC}`);
console.log("");

console.log("=== RESUMO FINAL ===");
console.log("Exercício de operações matemáticas concluído!");
console.log("Verifique todos os resultados acima no console do navegador.");