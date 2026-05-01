// Cria um objeto chamado "aluno" com algumas propriedades
const aluno = {
    nome: "Maria",        // nome do aluno
    idade: 17,            // idade do aluno
    curso: "Informática"  // curso do aluno
};

// Percorre todas as propriedades do objeto "aluno"
for (let prop in aluno) {
    
    // "prop" representa o nome da propriedade atual
    
    // aluno[prop] acessa o valor correspondente à propriedade
    
    // Exibe no console o nome da propriedade e seu valor
    console.log(prop + ": " + aluno[prop]);
}
