// Função assíncrona para buscar um usuário específico por ID
async function buscarUsuarioPorId(id) {
    try {
        // Fazendo a requisição à API usando o ID do usuário
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
        // Verificando se a requisição foi bem-sucedida
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        
        // Convertendo a resposta para JSON
        const usuario = await response.json();
        
        // Exibindo os dados do usuário
        console.log("Dados do usuário:");
        console.log(`Nome: ${usuario.name}`);
        console.log(`E-mail: ${usuario.email}`);
        console.log(`Endereço: ${usuario.address.street}, ${usuario.address.city}`);
        
    } catch (error) {
        // Tratamento de erro caso a requisição falhe
        console.error("Erro ao buscar usuário:", error);
    }
}

// Chamando a função com ID 3 como exemplo
buscarUsuarioPorId(3);