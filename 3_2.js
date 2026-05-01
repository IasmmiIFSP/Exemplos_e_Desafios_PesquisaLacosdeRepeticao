// Cria um array com alguns números
const numeros = [3, 8, 11, 20, 7];

// Percorre cada valor do array "numeros"
for (let num of numeros) {
  
  // "num" representa o número atual da iteração
  
  // Verifica se o número é par (resto da divisão por 2 é igual a 0)
  if (num % 2 === 0) {
    
    // Exibe o número no console se ele for par
    console.log(num);
  }
}
