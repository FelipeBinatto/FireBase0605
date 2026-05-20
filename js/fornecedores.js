const ref = db.ref("fornecedores");

let idcapturado = null; // Variável para armazenar o ID do cliente capturado para edição
$("#cancelar").hide(); // Esconde o botão de cancelar inicialmente


$("#salvar").click(function () {
  let nome = $("#nome").val().toUpperCase();
  let cnpj = $("#cnpj").val();
  let email = $("#email").val().toLowerCase();
  let estado = $("input[name='estado']:checked").val();

  if (nome === "" || cnpj === "" || email === "" || !estado) {
    alert("Preencha todos os campos");
    return;
  }

  if (idcapturado) { // editar
    ref.child(idcapturado).update({ nome, cnpj, email, estado });
    idcapturado = null;
    $("#salvar").text("Salvar");

    $("#cancelar").hide(); // Esconde o botão de cancelar inicialmente
    $("#salvar").removeClass("btn-success").addClass("btn-primary");
    $("#status").text("Registro atualizado");

  } else { //salvar
    ref.push({ nome, cnpj, email, estado });  // Salvar do database
  }

  limpar();
});

function limpar() {
  $("#nome").val("");
  $("#cnpj").val("");
  $("#email").val("");
  $("input[name='estado']").prop("checked", false);
  $("#nome").focus();
}

ref.on("value", dados_tabela => {
  $("#lista").empty();

  $("#lista").append(` 
      <tr>
        <th>ID</th>
        <th>Nome</th>
        <th>CNPJ</th>
        <th>E-mail</th>
        <th>Estado</th>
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
            <td>${reg.cnpj}</td>
            <td>${reg.email}</td>
            <td>${reg.estado}</td>

            <td>
                <button class = "btn btn-danger btn-sm">
                    <i class="bi bi-trash"></i>
                </button>
            </td>
            <td>
                <button class = "btn btn-info btn-sm" onclick="editar('${id}', '${reg.nome}', '${reg.cnpj}', '${reg.email}', '${reg.estado}')">
                    <i class="bi bi-pencil"></i>
                </button>
            </td>
        </tr>
        
        `);

  });
});

function editar(id, nome, cnpj, email, estado) { 
  $("#nome").val(nome);
  $("#cnpj").val(cnpj);
  $("#email").val(email);
  $(`input[name='estado'][value='${estado}']`).prop("checked", true);

  idcapturado = id;

  $("#cancelar").show();

  $("#salvar").text("Atualizar").removeClass("btn-primary").addClass("btn-success");
  $("#status").text("Editando Registro ...");
}
