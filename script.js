// let lista1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
// let lista2= ["jão", "kaique", "thomas", "gabi", "Rayane", "julias" ]

// for (let indice in lista1){
//     console.log(indice);
// }

// for (let item in lista1){
//     console.log(item);
// }

// let frase = "Meus alunos"; 
// lista1,=.foreach(function(item){
//   frse+=item+" ";
// })

// console.log(frase);

// Atividade 1
let lista = [1, 2, 3, 4, 5];
let dobro = lista.map(function(item){ // o map é uma função que percorre cada item da lista e retorna um novo array com os resultados da função aplicada a cada item, nesse caso, estamos multiplicando cada item por 2
    return item * 2;
})

console.log(dobro);

// Atividade 2
let lista2 = [10, 8, 7, 9, 6, 5, 8, 7];
let soma = 0;

for (let i = 0; i < lista2.length; i++) {
  soma = soma + lista2[i];
}

let media = soma / lista2.length;

console.log("A média aritmética é: " + media);

// Atividade 3
let lista3 = [10, 20, 35, 7, 15, 25, 18, 90, 50, 82, 60, 45, 30, 12, 5, 8, 9, 11, 14, 17];
let Idade = 0;

for (let a = 0; a < lista3.length; a++) {
  Idade = Idade + lista3[a];
}

let idade = numeros.filter(function(item){ // o filter é uma função que percorre cada item da lista e retorna um novo array com os itens que passam no teste da função, nesse caso, estamos filtrando os itens que são maiores ou iguais a 18
    return item >= 18;
}
)

console.log("A média de idade é: " + Idade / lista3.length);
console.log("A quantidade de pessoas maiores de idade é: " + idade.length);







// const btn = document.querySelector('button');

// function random(number){
//     return Math.floor(Math.random() * (number + 1)); // o Math.random() gera um número aleatório entre 0 e 1, e o Math.floor() arredonda para baixo, então o resultado final é um número inteiro entre 0 e o número passado como parâmetro
// }

// function btChange() {
//     document.querySelector('button').style.backgroundColor =
//     "rgb(" + random(255) + "," + random(255) + "," + random(255) + ")"; // aqui estamos mudando a cor de fundo do botão para uma cor aleatória, usando a função random para gerar os valores de vermelho, verde e azu
    
// }

// btn.addEventListener('click', btChange); // o addEventListener é a forma mais fácil de adicionar um evento a um elemento, nesse caso, o click, e a função que vai ser executada quando o evento acontecer, nesse caso, a função btChange


// // Atividade 1
// const botao = document.getElementById("contador");

// let numero = 0;

// botao.onclick = function () {
//   numero++;
//   botao.textContent = numero;
// };

// // Atividade 2
// const card = document.getElementById("card");
// const btnCor = document.getElementById("mudarCor");


// function mudarCor() {
//  card.style.backgroundColor = "#86a6ff";
// };

// btnCor.addEventListener("click", mudarCor);


// // Atividade 3
// const entrada = document.getElementById("entrada");
// const saida = document.getElementById("saida");

// entrada.oninput = function () {
//  saida.textContent = entrada.value;
// };

















    


// function btChange(e) { // o "e" é o evento que aconteceu, nesse caso, o click
//     let color = 
//     "rgb(" + random(255) + "," + random(255) + "," + random(255) + ")";
//     e.target.style.backgroundColor = color; // esse é o jeito mais fácil de acessar o elemento que foi clicado, usando o "e.target"
//     // document.body.style.backgroundColor = color; // aqui estamos mudando a cor de fundo do body para a mesma cor do botão, usando o "document.body.style.backgroundColor"
//     console.log(e);
// }

// btn.addEventListener('click', btChange); // o addEventListener é a forma mais fácil de adicionar um evento a um elemento, nesse caso, o click, e a função que vai ser executada quando o evento acontecer, nesse caso, a função btChange    