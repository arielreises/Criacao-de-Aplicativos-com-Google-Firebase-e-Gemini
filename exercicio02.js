// Criando a função (nossa fábrica de lógica)
function verificarEntrada(idade) {
  
  if (idade >= 18) {
    // Bloco IF: Executa se a condição for verdadeira
    console.log("Entrada Liberada");
  } else {
    // Bloco ELSE: Executa se a condição for falsa
    console.log("Entrada Bloqueada");
  }

}

// Chamando a função para testar com a idade 15
verificarEntrada(15);