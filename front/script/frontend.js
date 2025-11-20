const protocolo = "http://";
const baseURL = "localhost:4000";
// const filmesEndpoint = "/filmes";

async function obterFilmes() {
  const filmesEndpoint = "/filmes";
  const URLCompleta = `${protocolo}${baseURL}${filmesEndpoint}`;
  const filmes = (await axios.get(URLCompleta)).data;
  let tabela = document.querySelector(".filmes");
  let corpoTabela = tabela.getElementsByTagName("tbody")[0];
  for (let filme of filmes) {
    //insertRow(0) para adicionar sempre na primeira linha
    //se quiser adicionar na última, chame insertRow sem
    // argumentos;
    let linha = corpoTabela.insertRow(0);
    let celulaTitulo = linha.insertCell(0);
    let celulaSinopse = linha.insertCell(1);
    celulaTitulo.innerHTML = filme.titulo;
    celulaSinopse.innerHTML = filme.sinopse;
  }
  console.log(filmes);
}

async function cadastrarFilme() {
  //constrói a URL completa
  const filmesEndpoint = "/filmes";
  const URLCompleta = `${protocolo}${baseURL}${filmesEndpoint}`;
  //pega os inputs que contém os valores que o usuário digitou
  let tituloInput = document.querySelector("#tituloInput");
  let sinopseInput = document.querySelector("#sinopseInput");
  //pega os valores digitados pelo usuário
  let titulo = tituloInput.value;
  let sinopse = sinopseInput.value;
  if (titulo && sinopse) {
    tituloInput.value = "";
    sinopseInput.value = "";
    const filmes = (await axios.post(URLCompleta, { titulo, sinopse })).data;
    let tabela = document.querySelector(".filmes");
    let corpoTabela = tabela.getElementsByTagName("tbody")[0];
    corpoTabela.innerHTML = "";
    for (let filme of filmes) {
      let linha = corpoTabela.insertRow(0);
      let celulaTitulo = linha.insertCell(0);
      let celulaSinopse = linha.insertCell(1);
      celulaTitulo.innerHTML = filme.titulo;
      celulaSinopse.innerHTML = filme.sinopse;
    }
  }
  //senão, exibe o alerta por até 2 segundos
  else {
    let alert = document.querySelector(".alert");
    alert.classList.add("show");
    alert.classList.remove("d-none");
    setTimeout(() => {
      alert.classList.remove("show");
      alert.classList.add("d-none");
    }, 2000);
  }
}

async function cadastrarUsuario() {
  let usuarioCadastroInput = document.querySelector("#usuarioCadastroInput");
  let passwordCadastroInput = document.querySelector("#passwordCadastroInput");
  let usuarioCadastro = usuarioCadastroInput.value;
  let passwordCadastro = passwordCadastroInput.value;
  if (usuarioCadastro && passwordCadastro) {
    try {
      const cadastroEndpoint = "/signup";
      const URLCompleta = `${protocolo}${baseURL}${cadastroEndpoint}`;
      await axios.post(URLCompleta, {
        login: usuarioCadastro,
        password: passwordCadastro,
      });
      usuarioCadastroInput.value = "";
      passwordCadastroInput.value = "";
      let alert = document.querySelector(".alert-modal-cadastro");
      alert.innerHTML = "Usuário cadastrado com sucesso!";
      //alert-success significa que o alerta é verde para esse tema
      alert.classList.add("show", "alert-success");
      //alert-danger significa que o alerta é vermelho para esse tema
      alert.classList.remove("d-none", "alert-danger");
      setTimeout(() => {
        alert.classList.remove("show");
        alert.classList.add("d-none");
        let modalCadastro = bootstrap.Modal.getInstance(
          document.querySelector("#modalCadastro")
        );
        modalCadastro.hide();
      }, 2000);
    } catch (error) {
      let alert = document.querySelector(".alert-modal-cadastro");
      alert.innerHTML = "Não foi possível cadastrar";
      alert.classList.add("show", "alert-danger");
      alert.classList.remove("d-none", "alert-success");
      setTimeout(() => {
        alert.classList.remove("show");
        alert.classList.add("d-none");
        let modalCadastro = bootstrap.Modal.getInstance(
          document.querySelector("#modalCadastro")
        );
        modalCadastro.hide();
      }, 2000);
    }
  } else {
    let alert = document.querySelector(".alert-modal-cadastro");
    alert.innerHTML = "Jovem, preencha todos os campos";
    alert.classList.add("show", "alert-danger");
    alert.classList.remove("d-none");
    setTimeout(() => {
      alert.classList.remove("show");
      alert.classList.add("d-none");
    }, 2000);
  }
}
