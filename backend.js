// o express lida com as rquisições http
// o nodemon lida com as alterações instantaneas, como o live server
// mongodb+srv://aulaTeste:<db_password>@cluster0.vrug9bn.mongodb.net/?appName=Cluster0
const express = require("express");
const app = express();
const cors = require ('cors')
const mongoose = require ('mongoose')
app.use(express.json());
app.use(cors())


// let filmes = [
//   {
//     titulo: "Exterminador do X-Tudp",
//     sinopse: "gordão que come demais",
//   },
//   {
//     titulo: "Enzo, o filme",
//     sinopse:
//       "cachorro que é maneirto mas no final da alguma coisa errada que eu nn lembro",
//   },
// ];
// Vamos tirar essa coleção de filmes pois agora estamos pegando os filmes do banco de dados;

const Filme = mongoose.model ("Filme", mongoose.Schema({
 titulo: {type: String},
 sinopse: {type: String}
 }))

// vamos fazer um requisição para pegar os filmes
app.get("/filmes",  async (req, res) => {
  const filmes = await Filme.find()
  res.json(filmes)
});
// requisição para enviar um filme
app.post("/filmes", async (req, res) => {
  // vamos pegar o conteudo
  const titulo = req.body.titulo;
  const sinopse = req.body.sinopse;
  //monta um objeto agrupando os dados. Ele representa um novo filme
 //a seguir, construímos um objeto Filme a partir do modelo do mongoose
 const filme = new Filme({titulo: titulo, sinopse: sinopse})
  //save salva o novo filme na base gerenciada pelo MongoDB
 await filme.save()
 const filmes = await Filme.find()
  res.json(filmes)
});

 async function conectarAoMongoDB() {
 await
 mongoose.connect('mongodb+srv://aulaTeste:aula123@cluster0.vrug9bn.mongodb.net/?appName=Cluster0')
 }

app.listen(4000, () => {
    try{
        conectarAoMongoDB()
        console.log("Conectado ao Banco De Dados")
    } catch (error){
        console.log("Erro" + error)
    }
});
