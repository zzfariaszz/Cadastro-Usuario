const cepInput = document.getElementById("cep")
const form = document.getElementById("formCadastro")

const nome = document.getElementById("nome")
const email = document.getElementById("email")
const rua = document.getElementById("rua")
const bairro = document.getElementById("bairro")
const cidade = document.getElementById("cidade")
const estado = document.getElementById("estado")

cepInput.addEventListener("blur", () => {

const cep = cepInput.value.replace(/\D/g,'')

if(cep.length !== 8){
return
}

fetch(`https://viacep.com.br/ws/${cep}/json/`)
.then(response => response.json())
.then(dados => {

if(dados.erro){
alert("CEP não encontrado")
return
}

rua.value = dados.logradouro
bairro.value = dados.bairro
cidade.value = dados.localidade
estado.value = dados.uf

salvarDados()

})
.catch(() => {
alert("Erro ao buscar CEP")
})

})

function salvarDados(){

const dadosUsuario = {

nome: nome.value,
email: email.value,
cep: cepInput.value,
rua: rua.value,
bairro: bairro.value,
cidade: cidade.value,
estado: estado.value

}

localStorage.setItem("cadastroUsuario", JSON.stringify(dadosUsuario))

}

form.addEventListener("submit",(e)=>{

e.preventDefault()

salvarDados()

alert("Cadastro salvo com sucesso!")

})

window.addEventListener("load", ()=>{

const dadosSalvos = localStorage.getItem("cadastroUsuario")

if(dadosSalvos){

const dados = JSON.parse(dadosSalvos)

nome.value = dados.nome
email.value = dados.email
cepInput.value = dados.cep
rua.value = dados.rua
bairro.value = dados.bairro
cidade.value = dados.cidade
estado.value = dados.estado

}

})