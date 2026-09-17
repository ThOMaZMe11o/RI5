import Descritor from "./descritorEmpresa";
import Empresa from "./empresa";
import Endereco from "./endereco";
import Funcionario from "./funcionario";
import Telefone from "./telefone";

let endereco = new Endereco(1450,'Av. Andrômeda','Jardim Satélite','São José dos Campos')
let telefone = new Telefone('012','3928-4715')
let enderecoFuncionario = new Endereco(287,'Rua Paraibuna','Vila Adyana','São José dos Campos')
let telefoneFuncionario = new Telefone('012','98134-6627')
let funcionario = new Funcionario('Lucas Henrique Almeida','2024031587','418.736.295-40',enderecoFuncionario,telefoneFuncionario)
let funcionarios = [funcionario]
let telefones = [telefone]
let empresa  = new Empresa(funcionarios,endereco,'Vale Paraíba Comércio de Alimentos LTDA','Mercado Bom Preço','27.415.983/0001-62',telefones)

let descritor = new Descritor
descritor.descrever(empresa)
