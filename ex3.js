const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite a temperatura em Celsius: ", (c) => {

  let celsius = Number(c);
  let fahrenheit = (celsius * 9/5) + 32;

  console.log(`Temperatura em Fahrenheit: ${fahrenheit}`);

  rl.close();
});