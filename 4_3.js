// Cria um objeto iterável assíncrono
var asyncIterable = {

  // Define o iterador assíncrono
  [Symbol.asyncIterator]() {
    return {
      i: 1, // valor inicial

      // Método chamado a cada iteração
      next() {

        // Enquanto i for menor ou igual a 5
        if (this.i <= 5) {

          // Retorna uma Promise com o valor atual e continua a iteração
          return Promise.resolve({ value: this.i++, done: false });
        }

        // Quando terminar, indica que não há mais valores
        return Promise.resolve({ done: true });
      },
    };
  },
};

// Função assíncrona autoexecutável
(async function () {

  // Percorre o iterável assíncrono
  for await (let num of asyncIterable) {

    // "num" recebe o valor resolvido da Promise

    // Verifica se o número é maior que 2
    if (num > 2) {

      // Exibe apenas os números maiores que 2
      console.log(num);
    }
  }

})();
