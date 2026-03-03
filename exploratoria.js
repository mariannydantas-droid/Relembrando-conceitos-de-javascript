let usuario = {
    nome: "Italo",
    idade: "17",
    email: "italo.vasconcelos@gmail.com",
    ativo: true 
}
console.log(usuario.nome);
console.log(usuario.email);
 
if (usuario.idade >= 18) {
    console.log("É maior de idade");
} else{
    console.log("É menor de idade");
}