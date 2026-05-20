const ref = db.ref("categorias");

let idcapturado = null; // Variável para armazenar o ID do cliente capturado para edição
$("#cancelar").hide(); // Esconde o botão de cancelar inicialmente

$("#salvar").click(function () {
  let nome = $("#nome").val().toUpperCase();
  let informações = $("#info").val().toLowerCase();

  if (nome === "" || informações === "") {
    alert("Preencha todos os campos");
    return;
  }

  if (idcapturado) { // editar
    //.child é especifico para trabalhar com o FireBase
    ref.child(idcapturado).update({ nome, informações });
    idcapturado = null;
    $("#salvar").text("Salvar");

    $("#cancelar").hide(); // Esconde o botão de cancelar inicialmente
    $("#salvar").removeClass("btn-success").addClass("btn-primary");
    $("#status").text("Registro atualizado");

  } else { //salvar
    ref.push({ nome, informações });  // Salvar do database
  }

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
                <button class = "btn btn-info btn-sm" onclick="editar('${id}', '${reg.nome}', '${reg.informações}')">
                    <i class="bi bi-pencil"></i>
                </button>
            </td>
        </tr>
        
        `);

  });
});

function editar(id, nome, informações) { 
  $("#nome").val(nome);
  $("#info").val(informações);

  idcapturado = id;

  $("#cancelar").show();

  $("#salvar").text("Atualizar").removeClass("btn-primary").addClass("btn-success");
  $("#status").text("Editando Registro ...");
}