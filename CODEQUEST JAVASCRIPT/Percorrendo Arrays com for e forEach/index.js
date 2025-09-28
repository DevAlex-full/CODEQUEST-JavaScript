// Criando o array numeros com valores de 1 a 5
const numeros = [1, 2, 3, 4, 5];

// Percorrendo o array usando loop for
console.log("Usando loop for:");
for (let i = 0; i < numeros.length; i++) {
    console.log(numeros[i]);
}

// Adicionando uma linha em branco para separar os resultados
console.log("");

// Percorrendo o array usando forEach
console.log("Usando forEach:");
numeros.forEach(numero => {
    console.log(numero);
});