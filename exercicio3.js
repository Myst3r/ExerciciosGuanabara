console.log("Qual o nome do fucionário?");
let nome = "";
let salario = 0;
let etapa = 0;
process.stdin.on("data", (input) => {
    let dados = input;

    if (etapa === 0) {
        nome = dados;
        console.log("Qual o seu salário?");
        etapa = etapa + 1;
    } else if (etapa === 1) {
        salario = dados;
        console.log(`O funcionário ${nome} tem um salário de ${salario}`);
        process.exit();

    }

})
