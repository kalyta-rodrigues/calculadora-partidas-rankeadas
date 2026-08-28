let vitorias = Number (prompt ('Quantas vitorias tem? '));
let derrotas = Number (prompt ('Quantas derrotas tem? '));

function resultado (vitorias, derrotas){
   let saldo = vitorias - derrotas;
    console.log(saldo + '  É o seu saldo de partida');
}
resultado(vitorias, derrotas);
