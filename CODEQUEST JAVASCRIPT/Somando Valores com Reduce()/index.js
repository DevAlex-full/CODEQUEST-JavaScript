// Criando o array numeros com os valores especificados
const numeros = [10, 20, 30, 40];

// Usando reduce() para somar todos os valores do array
const soma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);

// Exibindo o valor da soma no console
console.log("Soma dos números:", soma);