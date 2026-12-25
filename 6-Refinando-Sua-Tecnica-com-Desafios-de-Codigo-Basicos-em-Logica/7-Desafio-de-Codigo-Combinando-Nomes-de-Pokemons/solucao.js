// Desafios JavaScript na DIO têm funções "gets" e "print" acessíveis globalmente:
// - "gets" : lê UMA linha com dado(s) de entrada (inputs) do usuário;
// - "print": imprime um texto de saída (output), pulando linha.

function combinandoNomesPokemons(palavra) {
  let palavraPokemon = palavra + "saur";
  return palavraPokemon;
}

var nomeEntrada = gets();
var palavraGerada = combinandoNomesPokemons(nomeEntrada);

print(palavraGerada);
