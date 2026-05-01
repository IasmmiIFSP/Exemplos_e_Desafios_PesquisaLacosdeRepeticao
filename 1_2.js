// Cria um array chamado "produtos" com 3 objetos dentro
const produtos = [ 
    { nome: 'Camiseta', preco: 20 }, // objeto 1
    { nome: 'Calça', preco: 30 },    // objeto 2
    { nome: 'Meia', preco: 5 }       // objeto 3
];

// Percorre cada item do array "produtos"
produtos.forEach(function(produto) { 
    
    // "produto" representa cada objeto do array durante a repetição
    
    // Mostra no console apenas o nome do produto atual
    console.log(produto.nome);

});
