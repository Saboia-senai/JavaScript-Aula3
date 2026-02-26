const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite seu peso (kg): ", (p) => {
  rl.question("Digite sua altura (m): ", (a) => {

    let peso = Number(p);
    let altura = Number(a);

    let imc = peso / (altura * altura);

    console.log(`Seu IMC é: ${imc}=`);

    rl.close();
  });
});