// Inicializa a variável "i" com 0 (contador)
var i = 0;

// Inicializa a variável "n" com 0 (acumulador)
var n = 0;

// Enquanto "i" for menor que 5, o laço continua
while (i < 5) {

  // Incrementa "i" em 1 a cada iteração
  i++;

  // Verifica se "i" é igual a 3
  if (i === 3) {

    // Pula o restante do código desta iteração e vai para a próxima
    continue;
  }

  // Soma o valor de "i" à variável "n"
  n += i;
}
