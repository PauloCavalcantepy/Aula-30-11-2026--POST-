
 async function loadData() {
    const RESPONSE = await fetch(`http://localhost:3000/usuarios`);
    return await RESPONSE.json();
}
const divlist = document.querySelector("#lista")
const dados = await loadData();
console.log(dados);

dados.forEach((dados) => {
  divlist.innerHTML += `
    <div class="card">
    <button> <a href="atualizar.html?id=${dados.id}&nome=${dados.nome}"</a></button>
      <p> Id  / Nome: ${dados.nome}</p>
    </div>
  `;
});
