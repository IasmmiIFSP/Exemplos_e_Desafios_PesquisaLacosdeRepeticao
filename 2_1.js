// Cria um objeto com três propriedades: a, b e c
var obj = { a: 1, b: 2, c: 3 };

// Percorre todas as propriedades do objeto "obj"
for (var prop in obj) {
  
  // "prop" representa o nome da propriedade atual (ex: "a", "b", "c")
  
  // obj[prop] acessa o valor da propriedade atual
  
  // Exibe no console o nome da propriedade e seu valor
  console.log("obj." + prop + " = " + obj[prop]);
}
