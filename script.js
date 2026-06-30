const nomeText = "Gustavo Lima Duarte";
const profissaoText = "Estudante de Front-end";

let i = 0;
let j = 0;

function escreverNome() {
  if (i < nomeText.length) {
    document.getElementById("nome").innerHTML =
      nomeText.substring(0, i + 1) + "<span class='cursor'>|</span>";
    i++;
    setTimeout(escreverNome, 120); // velocidade nome
  } else {
    escreverProfissao();
  }
}

function escreverProfissao() {
  if (j < profissaoText.length) {
    document.getElementById("profissao").innerHTML =
      profissaoText.substring(0, j + 1);
    j++;
    setTimeout(escreverProfissao, 150); // velocidade profissão
  }
}

escreverNome();
