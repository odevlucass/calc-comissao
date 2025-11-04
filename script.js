//Pergunto qual o salario fixo do vendedor.
let salarioFixo = parseFloat(prompt("Informe o salario fixo do vendedor"));
//Pergunto qual o valor fixo da comissão do vendedor por carro vendido.
let comissaoFixa = parseFloat(prompt("Informe o valor fixo da comissão do vendedor por venda de carro"));
//Armazeno a porcentagem da comissão do vendedor sobre o valor do carro vendido.
let comissaoVariavel = 5;
//Aqui eu faço o tratamento da comissão da variável para usar em outro momento.
let comissaoVariavelPorcentagem = comissaoVariavel / 100;
//Pergunto a quantidade de vendas que o vendedor fez.
let quantidadeVenda = parseInt(prompt("Informe a quantidade de vendas que o vendedor fez"));

//Monto uma função para perguntar o valor de cada carro vendido pelo vendedor e assim gerar uma lista.
function CriandoArrayComAsComissoes() {
    //Crio a lista para armazenar a venda de cada carro, e começo com ela vazia.
  let listaDasComissoesVariaveis = [];
  //Crio essa variável apenas para o laço de repetição e a mensagem que o programa faz ao usuário para cada venda.
  let idVenda = 1;

  /*Nesse laço de repeição se "idVenda" for menor ou igual a "quantidadeVenda" ele vai perguntar qual foi o valor da venda, calcular a comissão que o vendedor vai ganhar e vai adicionar o valor de comissão na lista "listaDasComissõesVariaveis". Até chegar na quantidade de vendas informado pelo usuario no começo do algoritmo (linha 10).*/
  while (idVenda <= quantidadeVenda) {
    let mensagemVenda = parseFloat(prompt("qual o valor da venda " + idVenda + "?"));
    let calculoDaComissao = mensagemVenda * comissaoVariavelPorcentagem;
    listaDasComissoesVariaveis.push(calculoDaComissao);
    idVenda++;
  }
  return CalculandoComissoes(listaDasComissoesVariaveis, quantidadeVenda);
}

//Monto uma função para calcular o total das comissões fixas e variáveis.
function CalculandoComissoes(listaDasComissoesVariaveis, quantidadeVenda) {
    //Uso o método reduce para que ele pegue todos os valores na lista "listaDasComissoesVariaveis" e faça a soma.
  let somaDasComissoesVariaveis = listaDasComissoesVariaveis.reduce(function(acumulador, valorAtual) {
    return acumulador + valorAtual;
  }, 0);
  //Faço a multiplicação da comissão fixa por carro vendido pela quantidade de carros que o vendedor fez.
  let somaDasComissoesFixas = comissaoFixa * quantidadeVenda;
  return somandoSalarioComComissao(salarioFixo, somaDasComissoesVariaveis, somaDasComissoesFixas);
}

//Monto uma função para somar o Salário Fixo, Comissão Fixa e Comissão Variável que o vendedor deve receber.
function somandoSalarioComComissao(salarioFixo, somaDasComissoesVariaveis, somaDasComissoesFixas) {
  let salarioTotal = salarioFixo + somaDasComissoesVariaveis + somaDasComissoesFixas;
  return resultado(salarioTotal);
}

//Monto uma função para exibir para o usuário o salário que o vendedor deve receber.
function resultado(salarioTotal) {
  alert("O salario total do vendedor é: " + salarioTotal + " reais.")
}

CriandoArrayComAsComissoes();