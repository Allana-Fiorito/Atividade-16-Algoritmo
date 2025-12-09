//Atividade 16
let num = parseInt(prompt("Por favor, digite sua idade:"));
if (num < 16){
    document.writeln("Você atualmente não pode votar durante as eleições (possui 16 anos de idade ou menos).");
}
else if (num >= 18 && num <= 70){
    document.writeln("O seu voto é obrigatório durante as eleições (possui entre 18 e 70 anos de idade.)");
}
else{
    document.writeln("O seu voto é facultativo, ou seja, pode escolher entre votar ou não durante as eleições (possui entre 16 e 17 anos de idade ou tem acima de 70 anos de idade).");
}