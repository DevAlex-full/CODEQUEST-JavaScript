// Criando o array de usuários com objetos contendo id e nome
const usuarios = [
    { id: 1, nome: "Ana Silva" },
    { id: 2, nome: "João Santos" },
    { id: 3, nome: "Maria Oliveira" },
    { id: 4, nome: "Carlos Ferreira" },
    { id: 5, nome: "Lucia Costa" }
];

// Usando find() para procurar o usuário com id igual a 3
const usuarioEncontrado = usuarios.find(usuario => usuario.id === 3);

// Exibindo o usuário encontrado no console
console.log("Usuário encontrado:", usuarioEncontrado);