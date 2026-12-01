

export class Validacao {
    constructor(usuario = {}) {
        this.nome = usuario.nome
        this.email = usuario.email
        this.senha = usuario.senha

    }
    validar(){
        if(this.nome === "" || this.email === "" || this.senha === ""){
            throw new Error("Campo em branco")
        }

        else if(!this.email.includes("@gmail.com")){
            throw new Error("Email invalido!")
        }
        else if(this.senha.length > 8){
            throw new Error("Senha muito extensa")
        }
        else{
            return true
        }
    }
}
