// Criando o array carrinho com objetos contendo produto e preço
const carrinho = [
    { produto: "Camiseta", preco: 49.90 },
    { produto: "Calça Jeans", preco: 89.50 },
    { produto: "Tênis", preco: 159.99 },
    { produto: "Boné", preco: 25.00 }
];

// Usando reduce() para calcular o valor total de todos os preços
const total = carrinho.reduce((acumulador, item) => acumulador + item.preco, 0);

// Exibindo o valor total no console
console.log("Valor total do carrinho:", total);