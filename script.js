let filme = JSON.parse(localStorage.getItem("filme")) || [];


document.addEventListener("DOMContentLoaded",renderizarTabela);

function abrirModal(){
    document.getElementById("modal").style.display = "block";
}

function fecharModal(){
    document.getElementById("modal").style.display = "none";
    limparCampos();
}
function acessarHome(){
    window.location.href = "index.html";
}

function salvarFilme() {
    const capa = URL.createObjectURL(document.getElementById("capa").files[0]);
    const nome = document.getElementById("nome").value.trim();
    const genero = document.getElementById("genero").value.trim();
    const classificacao = document.getElementById("classificacao").value.trim();
     const produtora = document.getElementById("produtora").value.trim();
    const ano = document.getElementById("ano").value;

    if(!capa || !nome || !genero || !classificacao || !produtora || !ano) {
        alert("Campos Obrigatórios!");

        return;
    }
    const existe = filme.find
    (filme =>filme.nome === nome);

    if (existe) {
        alert("Nome já cadastrado!");
        return;
    }

    const novoFilme = {
        id: Date.now(),
        capa,
        nome,
        genero,
        classificacao,
        produtora,
        ano
    };
    filme.push(novoFilme);
    atualizarLocalStorage();
    renderizarTabela();
    fecharModal();
}

function renderizarTabela() {
    const tabela = document.getElementById("dados");
    tabela.innerHTML = "";

    filme.forEach(filme =>{
        tabela.innerHTML += `
        <tr>
            <td><img src="${filme.capa}" width="100"></td>
            <td>${filme.nome}</td>
            <td>${filme.genero}</td>
            <td>${filme.ano}</td>
            <td>${filme.classificacao}</td>
            <td>${filme.produtora}</td>
            <td>
                <button onclick="excluirFilme(${filme.id})">Excluir</button>
            </td>
        </tr>
        `;
    });
}

function filtrar() {
  const genero = document.getElementById("filtro").value;

  const tabela = document.getElementById("dados");

  tabela.innerHTML = "";

  filmes.forEach((filme) => {
    if (genero === "todos" || filme.genero === genero) {
      tabela.innerHTML += `
            <tr>
                <td><img src="${filme.capa}"></td>
                <td>${filme.nome}</td>
                <td>${filme.genero}</td>
                <td>${filme.ano}</td>
                <td>${filme.classificacao}</td>
                <td>${filme.produtora}</td>
                <td>
                <button onclick="excluirfilmes(${filme.id})">Excluir</button>
            </td>
            </tr>
`;
    }
  });
}
function excluirFilme(id){
    if(!confirm("Deseja realmente excluir?")) return;

    filme = filme.filter(filme => filme.id !== id)
    atualizarLocalStorage();
    renderizarTabela();
}
function atualizarLocalStorage(){
    localStorage.setItem("filme",JSON.stringify(filme));
}
function limparCampos(){
    document.getElementById("nome").value = "";
    document.getElementById("genero").value = "";
    document.getElementById("classificacao").value = "";
    document.getElementById("ano").value = "";
    document.getElementById("produtora").value="";
}