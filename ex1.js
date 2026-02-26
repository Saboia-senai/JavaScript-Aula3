const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite seu nome: ", (nome) => {
  console.log(`Seja bem-vindo, ${nome}`);
  rl.close();
});