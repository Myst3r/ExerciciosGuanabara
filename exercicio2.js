console.log("Qual é o seu nome?");

process.stdin.on("data", (input) => {
    let dados = input;
    console.log("Seu nome é " + dados);
    process.exit();
})