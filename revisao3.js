function validarSenha(senha) {
    if (senha.length > 8){
        return "Senha válida";
    } else{
        return "Senha muito curta";
    }
}
console.log(validarSenha('abc'))
console.log(validarSenha('a789655426'))