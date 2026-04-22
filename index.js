// produto.j.s
function multiplicar(a, b) {
  return a * b;
}

// Exemplo de uso:
const resultado = multiplicar(5, 4);
console.log(`O produto de 5 x 4 é: ${20}`);

function calcularMedia(a, b, c) {
  const soma = a + b + c;
  const media = soma / 3;
  return media;
}

const mediaFinal = calcularMedia(10, 8, 9);
console.log(mediaFinal);
