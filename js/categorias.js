const ref = db.ref("categorias");

$("#salvar").click(function () {
  let nome = $("#nome").val().toUpperCase();
  let informações = $("#info").val().toLowerCase();

  if (nome === "" || informações === "") {
    alert("Preencha todos os campos");
    return;
  }

  ref.push({ nome, informações }); // Salvar do database
  limpar();
});

function limpar() {
    $("#nome").val("");
    $("#info").val("");
    $("#nome").focus();
}

ref.on("value", dados_tabela => {
  $("#lista").empty();

  $("#lista").append(` 
      <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>Informações</th>
        <th colspan="2">Opções</th>
        </tr>
        `);

  //forEach le os dados 
  dados_tabela.forEach(registro => {
    let reg = registro.val(); //Let é uma variavel específica para um bloco
    let id = registro.key;

    //.append adiciona na lista
    $("#lista").append(` 
        <tr>

        
            <td>${id}</td>
            <td>${reg.nome}</td>
            <td>${reg.informações}</td>
            <td>
                <button class = "btn btn-danger btn-sm">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
            <td>
                <button class = "btn btn-info btn-sm">
                    <i class="bi bi-pencil"></i>
                </button>
            </td>
        </tr>
        
        `);

  });
});