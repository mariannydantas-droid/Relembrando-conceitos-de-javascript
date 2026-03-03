const produtos = ['agua', 'amora','arroz', 'abobora', 'abacate']
console.log(produtos)

for (var i = 0; i < produtos.length; i++) {
  if (produtos[i].startsWith("A")) {
    console.log(produtos[i]);
  }
}