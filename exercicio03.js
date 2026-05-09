// Criando o nosso "armário" de itens
const listaDeCompras = ["Pão", "Leite", "Café", "Manteiga"];

// Usando o robô (forEach) para percorrer a lista automaticamente
listaDeCompras.forEach(function(item) {
  
  // Ação que será repetida para cada gaveta
  console.log("Preciso comprar: " + item);

});