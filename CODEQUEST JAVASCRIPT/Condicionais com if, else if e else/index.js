// Criando a variável nota com um valor entre 0 e 10
let nota = 7.5;

// Verificando a nota usando if, else if e else
if (nota >= 7) {
    console.log('Aprovado');
} else if (nota >= 5 && nota <= 6) {
    console.log('Recuperação');
} else {
    console.log('Reprovado');
}

// Exemplos com diferentes notas para testar:
console.log('\n--- Testando com diferentes notas ---');

// Teste com nota 8 (Aprovado)
let nota1 = 8;
console.log(`Nota: ${nota1}`);
if (nota1 >= 7) {
    console.log('Aprovado');
} else if (nota1 >= 5 && nota1 <= 6) {
    console.log('Recuperação');
} else {
    console.log('Reprovado');
}

// Teste com nota 5.5 (Recuperação)
let nota2 = 5.5;
console.log(`\nNota: ${nota2}`);
if (nota2 >= 7) {
    console.log('Aprovado');
} else if (nota2 >= 5 && nota2 <= 6) {
    console.log('Recuperação');
} else {
    console.log('Reprovado');
}

// Teste com nota 3 (Reprovado)
let nota3 = 3;
console.log(`\nNota: ${nota3}`);
if (nota3 >= 7) {
    console.log('Aprovado');
} else if (nota3 >= 5 && nota3 <= 6) {
    console.log('Recuperação');
} else {
    console.log('Reprovado');
}