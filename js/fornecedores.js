const ref = db.ref("fornecedores");

$("#salvar").click(function () {
  let nome = $("#nome").val().toUpperCase();
  let cnpj = $("#cnpj").val();
  let email = $("#email").val().toLowerCase();
  let estado = $("input[name='estado']:checked").val();

  if (nome === "" || cnpj === "" || email === "" || !estado) {
    alert("Preencha todos os campos");
    return;
  }

  ref.push({ nome, cnpj, email, estado });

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
                <button class = "btn btn-info btn-sm">
                    <i class="bi bi-pencil"></i>
                </button>
            </td>
        </tr>
        
        `);

  });
});