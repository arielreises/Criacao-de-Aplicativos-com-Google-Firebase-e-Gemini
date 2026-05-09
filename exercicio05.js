// Lista original de notas
const notas = [5, 8, 4, 9, 10];

// O método .filter cria uma NOVA lista baseada na regra da Arrow Function.
// 'nota' é o parâmetro (o item atual da lista).
// '=>' indica que é uma função de seta.
// 'nota >= 7' é a condição de retorno implícito (não precisa de chaves ou 'return').
const aprovados = notas.filter(nota => nota >= 7);

// Exibe a lista contendo apenas os números que passaram no teste
console.log(aprovados);