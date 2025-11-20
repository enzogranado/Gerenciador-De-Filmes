// o express lida com as rquisições http
// o nodemon lida com as alterações instantaneas, como o live server
// mongodb+srv://aulaTeste:<db_password>@cluster0.vrug9bn.mongodb.net/?appName=Cluster0
const express = require("express");
const app = express();
const cors = require ('cors')
const mongoose = require ('mongoose')
const bcrypt = require('bcrypt')
const uniqueValidator = require('mongoose-unique-validator')
const jwt = require('jsonwebtoken')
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

 // vamos criar um schema para o usuário:
 const usuarioSchema = mongoose.Schema({
  login: {type: String, required:true, unique: true},
  password: {type:String, required: true}
 })
 usuarioSchema.plugin(uniqueValidator)
 const Usuario = mongoose.model("Usuario", usuarioSchema)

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

app.post("/signup", async (req,res) =>{
  try{
    const login = req.body.login
  const password = req.body.password
  const criptografada = await bcrypt.hash(password, 10)
  const usuario = new Usuario({
    login:login,
    password: criptografada
  })
  const respMongo = await usuario.save()
  console.log(respMongo)
  } catch (error){
    console.log(error)
    res.status(201).end
  } 
})

// app.post("/login", async (req, res) =>{
//   const login = req.body.login 
//   const password = require.body.password
//   //tentamos encontrar no MongoDB
//   const u = await Usuario.findOne({login: req.body.login})
//   if(!u){
//      //senão foi encontrado, encerra por aqui com código 401
//      return res.status(401).json({mensagem: "login inválido"})
//   }
//   //se foi encontrado, comparamos a senha, após descriptográ-la
//  const senhaValida = await bcrypt.compare(password, u.password)
//  if(!senhaValida){
//   return res.status(401).json({mensagem: "senha inválida"})
//  }
//   res.end()
// })

app.post('/login', async (req, res) => {
 //login/senha que o usuário enviou
 const login = req.body.login
 const password = req.body.password
 //tentamos encontrar no MongoDB
 const u = await Usuario.findOne({login: req.body.login})
 if(!u){
 //senão foi encontrado, encerra por aqui com código 401
 return res.status(401).json({mensagem: "login inválido"})
 }
 //se foi encontrado, comparamos a senha, após descriptográ-la
 const senhaValida = await bcrypt.compare(password, u.password)
 if (!senhaValida){
 return res.status(401).json({mensagem: "senha inválida"})
 }
 const token =  jwt.sign(
  {login:login},
  "chave-secreta",
  {expiresIn: "1h"}
 )
 res.status(200).json({token:token})
 })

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
