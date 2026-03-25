
let contagem = 0;
let precoTotal = 0;


const botoes = document.querySelectorAll('.btn-add');
const displayContador = document.querySelector('#contador');
const displayTotal = document.querySelector('#total');


botoes.forEach(botao => {
    botao.addEventListener('click', (event) => {

        contagem++;
        displayContador.innerText = contagem;

        const card = event.target.parentElement;
        const precoTexto = card.querySelector('.preco').innerText;
        const precoValor = parseFloat(precoTexto);

        precoTotal += precoValor;
        displayTotal.innerText = precoTotal.toLocaleString('pt-BR');


        alert("Produto adicionado com sucesso!");
    });
});