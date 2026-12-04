import { Validacao } from "./Validacao.js";

async function create(data) {
    const RESPOSNSE = await fetch("http://localhost:3000/usuarios",

        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(data)

        });
    return RESPOSNSE
}

//     let form = document.querySelector("form")

//     form.addEventListener("submit", async (e) => {
//         e.preventDefault();

//         let dados = new FormData(form)
//         let sendData = {
//             id: crypto.randomUUID(),
//             nome: dados.get("nome"),
//             email: dados.get("email"),
//             senha: dados.get("senha")
//         }
//         let validacao = new Validacao(sendData)
//         try{
//             if(validacao.validar()){
//                 alert("Validado com sucesso")
//             }
//             else{
//                 alert("Erro!")
//                 return
//             }
//         }
//         catch(erro){
//             console.log(erro)
//             return
//         }

//     if (await create(sendData)) {
//         console.log("dados enviados com sucesso")
//     }
// })





async function atualizar(id, dados) {
    const RESPONSE = await fetch(`http://localhost:3000/usuarios/${id}`,

        {
            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(dados)

        });
    return RESPONSE

}
let form2 = document.querySelector("#form2")
let params = new URLSearchParams(window.location.search)




let id = params.get("id")

form2.addEventListener("submit", async (e) => {
    e.preventDefault();

    let dados = new FormData(form2);





    let user = {
        nome: dados.get("nome")
    };

    if (await atualizar(id, user)) {
        console.log("dados atualizados com sucesso")
    }

})


