let vitorias = NaN;
while (isNaN(vitorias) || vitorias < 0){
   vitorias = Number (prompt ('Quantas vitorias tem? '));
}

let derrotas = NaN;
while (isNaN (derrotas) || derrotas <0){
   derrotas = Number (prompt ('Quantas derrotas tem? ')); 
}

   


function resultado(vitorias, derrotas){
   let saldo = vitorias - derrotas;
   return saldo;
}
let SaldoVitorias = resultado (vitorias, derrotas);

let nivel;

if ( vitorias < 10) {
   nivel = 'Ferro';
}
else if (vitorias >= 11 && vitorias <=20) {
   nivel = 'Bronze';
}
else if (vitorias >= 21 && vitorias <=50) {
   nivel = 'Prata';
}
else if (vitorias >= 51 && vitorias <=80) {
   nivel = 'Ouro';
}
else if (vitorias >= 81 && vitorias <=90) {
   nivel = 'Diamante';
}
else if (vitorias >= 91 && vitorias <=100) {
   nivel = 'Bronze';
}
else if (vitorias >= 101){
   nvel = 'Imortal';
}
console.log ('O Heroi tem saldo de ${saldoVitorias} e está no nivel de ${nivel}');