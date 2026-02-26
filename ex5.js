const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite a base do triangulo (cm): ", (b) => {
    rl.question("Digite a altura do triangulo (cm): ", (a) => {
        
        let base = Number(b);
        let altura = Number(a);

        let area = base * altura;

        console.log("A área do triangulo é: " + area);

        rl.close();

    });
});