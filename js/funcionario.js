const ref = db.ref("funcionarios");

let idcapturado = null; // Variável para armazenar o ID do funcionário capturado para edição
$("#cancelar").hide(); // Esconde o botão de cancelar inicialmente

$("#salvar").click(function () {
  let nome = $("#nome").val().toUpperCase(); // Sempre cadastrar em letras maiúsculas - .toUpperCase
  let email = $("#email").val().toLowerCase(); // Sempre cadastrar em letras minúsculas - .toLowerCase
  let cargo = $("#cargo").val().toUpperCase(); // Sempre cadastrar em letras maiúsculas - .toUpperCase

  if (nome === "" || email === "" || cargo === "") {
    alert("Preencha todos os campos");
    return;
  }

  if (idcapturado) { // editar
    //.child é especifico para trabalhar com o FireBase
    ref.child(idcapturado).update({ nome, email, cargo });
    idcapturado = null;
    $("#salvar").text("Salvar");

    $("#cancelar").hide(); // Esconde o botão de cancelar inicialmente
    $("#salvar").removeClass("btn-success").addClass("btn-primary");
    $("#status").text("Registro atualizado");

  } else { //salvar
    ref.push({ nome, email, cargo });  // Salvar do database
  }

 
  limpar();
});
//Ele chama os dados e coloca na tabela e o .on atualiza ela constantemente
ref.on("value", dados_tabela => {
  $("#lista").empty();

  $("#lista").append(` 
      <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>E-mail</th>
        <th>Cargo</th>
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
            <td>${reg.email}</td>
            <td>${reg.cargo}</td>

            <td>
                <button class = "btn btn-danger btn-sm">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
            <td>
                <button class = "btn btn-info btn-sm" onclick="editar('${id}', '${reg.nome}', '${reg.email}', '${reg.cargo}')">
                    <i class="bi bi-pencil"></i>
                </button>
            </td>
        </tr>
        
        `);

  });
});

function limpar() {
  $("#nome").val("");
  $("#email").val("");
  $("#cargo").val("");
  $("#nome").focus();
}

function editar(id, nome, email, cargo) { 
  $("#nome").val(nome);
  $("#email").val(email);
  $("#cargo").val(cargo);

  idcapturado = id;

  $("#cancelar").show();

  $("#salvar").text("Atualizar").removeClass("btn-primary").addClass("btn-success");
  $("#status").text("Editando Registro ...");
}

