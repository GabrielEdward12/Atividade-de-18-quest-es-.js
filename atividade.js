//Questão 1:
let idade1 = 12;

if(idade1 >= 0 && idade1 < 12){
    console.log("Criança.");
}
else if(idade1 >= 12 && idade1 < 18){
    console.log("Adolescente.");
}
else if(idade1 >= 18 && idade1 < 60){
    console.log("Adulto.");
}
else if(idade1 >=60){
    console.log("Idoso.");
}   
else{
    console.log("Idade inválida.");
}
//Questão 2:
let n11 = 7;
let n2 = 7;
let n3 = 7;
let med = (n11+n2+n3)/3;

if(med >=7){
    console.log("Aprovado!");
}
else{
    console.log("Reprovado!");
}

//Questão 3:

let senha1 = "";
if(senha1.length == 0){
    console.log("Senha não informada!")
}
else if(senha1.length < 6){
    console.log("Senha fraca.")
}
else if(senha1.length >= 6 && senha1.length <= 9){
    console.log("Senha média.")
}
else{
    console.log("Senha forte.")
}

//Questão 4

let dia = 2;

switch(dia){
    case 1:
        console.log("Domingo.")
        break;

    case 2:
        console.log("Segunda.")
        break;

    case 3:
        console.log("Terça.")
        break;

    case 4:
        console.log("Quarta.")
        break;

    case 5:
        console.log("Quinta.")
        break;

    case 6:
        console.log("Sexta.")
        break;

    case 7:
        console.log("Sábado.")
        break;
        default:
            console.log("Erro.")
}

//Questão 5

let valor = 1000;
if(valor >= 200){
    desconto = valor * 0.1;
}
console.log("Valor original: " + valor);
console.log("Desconto: " + desconto);
console.log("Valor final: " + (valor-desconto));

//Questão 6:
let graus = 22;
if(graus <= 15){
    console.log("Frio.")
}
else if(graus > 15 && graus < 25){
    console.log("Ameno.")
}
else{
    console.log("Quente.")
}
//Questão 7:

let carro = 2;

if(carro <= 2){
    console.log("Valor a pagar: R$10")
}
else if(carro > 2){
    console.log("Valor a pagar: R$20")
}
else{
    console.log("O valor é inválido.")
}

//Questão 8:

let n1 = 2;

if(n1 % 2 == 0){
    console.log("Par")
}
else{
    console.log("Impar")
}

//Questão 9:

let peso = 70;
let altura = 1.75;
let imc = peso / (altura * altura);

console.log("IMC: " + imc.toFixed(2));

if(imc < 18.5){
    console.log("Abaixo do peso.")
}
else if(imc >= 18.5 && imc < 25){
    console.log("Peso normal.")
}
else if(imc >= 25 && imc < 30){
    console.log("Sobrepeso.")
}
else{
    console.log("Obesidade.")
}

//Questão 10:

let num1 = 10;
let num2 = 5;
let operador = "+";

switch(operador){
    case "+":
        console.log("Resultado: " + (num1 + num2));
        break;
    case "-":
        console.log("Resultado: " + (num1 - num2));
        break;
    case "*":
        console.log("Resultado: " + (num1 * num2));
        break;
    case "/":
        if(num2 != 0){
            console.log("Resultado: " + (num1 / num2));
        }
        else{
            console.log("Não é possível dividir por zero.");
        }
        break;
    default:
        console.log("Operador inválido.");
}

//Questão 11:

let idade = 20;
let ingresso = true;

if(idade >= 18 && ingresso == true){
    console.log("Entrada permitida.")
}
else{
    console.log("Entrada negada.")
}

//Questão 12:

let compra = 100;
let assinante = false;

if(compra >= 150 || assinante == true){
    console.log("Frete grátis.")
}
else{
    console.log("Frete: R$ 20,00")
}

//Questão 13:

let usuario = "admin";
let senha = "senai2026";

if(usuario == "admin" && senha == "senai2026"){
    console.log("Acesso liberado.")
}
else{
    console.log("Usuário ou senha incorretos.")
}

//Questão 14:

let cpu = 85;
let memoria = 70;
let disco = 20;

if(cpu > 80 || memoria > 90 || disco < 10){
    console.log("Alerta: verifique o servidor.")
}
else{
    console.log("Servidor funcionando normalmente.")
}

//Questão 15:

let nota = 8;
let frequencia = 80;

if(nota >= 7 && frequencia >= 75){
    console.log("Aprovado.")
}
else if(nota >= 5 && nota < 7 && frequencia >= 75){
    console.log("Recuperação.")
}
else if(frequencia < 75){
    console.log("Reprovado por falta.")
}
else{
    console.log("Reprovado por nota.")
}

//Questão 16:

let idade2 = 15;
let estudante = true;

if(idade2 < 12 || idade2 >= 60 || estudante == true){
    console.log("Meia-entrada: R$ 15,00")
}
else{
    console.log("Ingresso inteiro: R$ 30,00")
}

//Questão 17:

let salario = 2500;
let parcela = 700;

if(salario >= 2000 && parcela <= salario * 0.30){
    console.log("Empréstimo aprovado.")
}
else{
    console.log("Empréstimo negado.")
}

//Questão 18:

let idade3 = 20;

if(idade3 < 16){
    console.log("Não pode votar.")
}
else if(idade3 >= 18 && idade3 <= 70){
    console.log("Voto obrigatório.")
}
else if(idade3 == 16 || idade3 == 17 || idade3 > 70){
    console.log("Voto facultativo.")
}
