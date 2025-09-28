// Função assíncrona para buscar dados dos usuários
async function buscarUsuarios() {
    try {
        // Fazendo a requisição à API usando fetch
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        // Convertendo a resposta para JSON
        const usuarios = await response.json();
        
        // Exibindo os nomes e e-mails dos usuários
        console.log("Usuários da API:");
        usuarios.forEach(usuario => {
            console.log(`Nome: ${usuario.name} | E-mail: ${usuario.email}`);
        });
        
    } catch (error) {
        // Tratamento de erro caso a requisição falhe
        console.error("Erro ao buscar usuários:", error);
    }
}

// Chamando a função para executar a requisição
buscarUsuarios();