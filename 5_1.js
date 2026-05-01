// Declara uma função chamada "testaBreak" que recebe um parâmetro "x"
function testaBreak(x) {

  // Inicializa a variável "i" com valor 0
  var i = 0;

  // Enquanto "i" for menor que 6, o laço continua
  while (i < 6) {

    // Se "i" for igual a 3
    if (i == 3) {

      // Interrompe o laço imediatamente
      break;
    }

    // Incrementa "i" de 1 em 1
    i += 1;
  }

  // Retorna o valor de "i" multiplicado por "x"
  return i * x;
}
