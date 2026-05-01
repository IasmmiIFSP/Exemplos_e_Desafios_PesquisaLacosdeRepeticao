// Cria um objeto que pode ser percorrido de forma assíncrona (iterável assíncrono)
var asyncIterable = {

  // Define o comportamento do iterador assíncrono usando Symbol.asyncIterator
  [Symbol.asyncIterator]() {
    return {
      i: 0, // contador inicial

      // Método chamado a cada iteração
      next() {

        // Enquanto i for menor que 3, continua iterando
        if (this.i < 3) {

          // Retorna uma Promise resolvida com o valor atual e indica que ainda não terminou
          return Promise.resolve({ value: this.i++, done: false });
        }

        // Quando terminar, retorna uma Promise indicando que acabou
        return Promise.resolve({ done: true });
      },
    };
  },
};

// Função assíncrona autoexecutável (IIFE)
(async function () {

  // Percorre o iterável assíncrono usando for await...of
  for await (let num of asyncIterable) {

    // "num" recebe o valor resolvido da Promise a cada iteração

    // Exibe o valor no console
    console.log(num);
  }

})();
