const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o raio de um circulo (cm): ", (r) => {
    let raio = Number(r);
    let perimetro = 2 * 3.1415 * raio;

    console.log("O perimetro é: " + perimetro);

    rl.close();
});