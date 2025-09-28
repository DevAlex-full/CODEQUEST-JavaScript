// Função assíncrona para buscar posts da API
async function buscarPosts() {
    try {
        // Fazendo a requisição à API de posts
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        
        // Verificando se a requisição foi bem-sucedida
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }
        
        // Convertendo a resposta para JSON
        const posts = await response.json();
        
        // Pegando apenas os primeiros 5 posts
        const primeiros5Posts = posts.slice(0, 5);
        
        // Exibindo título e corpo dos primeiros 5 posts
        console.log("Primeiros 5 posts:");
        primeiros5Posts.forEach((post, index) => {
            console.log(`\n--- Post ${index + 1} ---`);
            console.log(`Título: ${post.title}`);
            console.log(`Corpo: ${post.body}`);
        });
        
    } catch (error) {
        // Tratamento de erro caso a requisição falhe
        console.error("Erro ao buscar posts:", error);
    }
}

// Chamando a função para executar a requisição
buscarPosts();