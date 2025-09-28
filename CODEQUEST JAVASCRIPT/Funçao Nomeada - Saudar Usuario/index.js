// Criando a função nomeada saudarUsuario
function saudarUsuario(nome) {
    console.log(`Seja bem vindo ${nome}`);
}

// Chamando a função passando um nome como argumento
saudarUsuario('João');

// Exemplos adicionais testando com diferentes nomes:
console.log('\n--- Testando com diferentes nomes ---');
saudarUsuario('Maria');
saudarUsuario('Pedro');
saudarUsuario('Ana');
saudarUsuario('Carlos');

// Exemplo mostrando que pode usar variáveis também:
console.log('\n--- Usando variáveis ---');
let nomeUsuario = 'Lucas';
saudarUsuario(nomeUsuario);

let outroNome = 'Sofia';
saudarUsuario(outroNome);

// Exemplo com entrada do usuário (simulado):
console.log('\n--- Exemplo simulando entrada do usuário ---');
let nomesUsuarios = ['Roberto', 'Fernanda', 'Gabriel', 'Juliana'];
for (let nome of nomesUsuarios) {
    saudarUsuario(nome);
}