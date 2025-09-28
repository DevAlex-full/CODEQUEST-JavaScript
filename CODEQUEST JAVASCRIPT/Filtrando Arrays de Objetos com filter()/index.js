// Criando o array de produtos com objetos contendo nome e preço
const produtos = [
    { nome: "Notebook", preco: 2500 },
    { nome: "Mouse", preco: 25 },
    { nome: "Teclado", preco: 80 },
    { nome: "Monitor", preco: 400 },
    { nome: "Cabo USB", preco: 15 },
    { nome: "Smartphone", preco: 1200 }
];

// Usando filter() para criar array com produtos que custam mais de 50
const produtosCaros = produtos.filter(produto => produto.preco > 50);

// Exibindo o array completo de produtos
console.log("Array produtos:", produtos);

// Exibindo o array de produtos caros
console.log("Array produtosCaros:", produtosCaros);