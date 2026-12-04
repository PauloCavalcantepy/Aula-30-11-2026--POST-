let params = new URLSearchParams(window.location.search)

 let nome = params.get("nome")
 console.log(nome)

function loadForm(){
    document.querySelector("body").innerHTML +=
    `    <form id="form2">
        <H1>Atualizar</H1>

        <label for="nome">Nome</label>
        <input type="text" name="nome" id="nome" value="${nome}">

        <button id="atualizar">Atualizar</button>
    </form>`
}
loadForm()
