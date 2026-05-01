// Cria um array chamado "produtos" contendo objetos
const produtos = [ 
    { nome: 'Camiseta', preco: 20 }, // objeto com nome e preço
    { nome: 'Calça', preco: 30 },
    { nome: 'Meia', preco: 5 }
];

// Percorre cada item do array usando forEach
produtos.forEach(function(produto) { 
    
    // "produto" representa o item atual da lista
    
    // Exibe o nome do produto no console
    console.log(produto.nome);

});
