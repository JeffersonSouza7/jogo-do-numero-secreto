//Guardando os números já sorteados
let listaDeNumerosSorteados = [];

//Limitando a quantidade de numero sorteados
let limiteDeNumerosSorteados = 10;

// Gerando o número aleatório
function gerarNumeroAleatorio(){
   let numeroEscolhido = Math.floor(Math.random() * limiteDeNumerosSorteados + 1);

   let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length
   
    if (quantidadeDeElementosNaLista == limiteDeNumerosSorteados) {
        listaDeNumerosSorteados= [];
    }

   if (listaDeNumerosSorteados.includes(numeroEscolhido)){    //Caso o numero aleatorio gerado já esteja na
        return gerarNumeroAleatorio();                       //lista de numeros sorteados anteriormente,
   } else {                                                 //o jogo irá gerar outro numero.            
        listaDeNumerosSorteados.push(numeroEscolhido); 
        console.log(listaDeNumerosSorteados);
        
        return numeroEscolhido;
   }
}

//Guardando o numero aleatorio gerado
let numeroSecreto = gerarNumeroAleatorio();


//Exibindo texto na tela
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    //Adicionando uma função de leitura de textos que aparecem na tela em determinados pontos.
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
    
};

//Exibindo a mensagem inicial
function exibirMensagemInicial(){
    exibirTextoNaTela('h1', 'Jogo do número secreto');
    exibirTextoNaTela('p', 'Escolha um número entre 1 e 10');
};

//Chamando a função pela primeira vez
exibirMensagemInicial();

//Definindo que as tentavivas começam em 1
let tentativas = 1;

// Verificando o número que o usuario digitou
function verificarChute() {
    
    //Pegando o valor do input
    let chute = document.querySelector('input').value;
    
    //Verificando se o jogador acertou ou não o número secreto
    if (chute == numeroSecreto) {

        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto com ${tentativas} ${palavraTentativa}`;

        exibirTextoNaTela('h1', 'Parabéns!');
        exibirTextoNaTela('p', `${mensagemTentativas}`);

        document.getElementById('reiniciar').removeAttribute('disabled');

    } else {
        if (chute > numeroSecreto){
            exibirTextoNaTela('p', `O número secreto é menor que ${chute}`);
        } else {
            exibirTextoNaTela('p', `O número secreto é maior que ${chute}`);
        }
        //Contador de tentativas
        tentativas++;
        limparCampo();
    };
};

//Limpando o campo input depois do jogador clicar em chutar
function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

//Reiniciando o jogo

function reiniciarJogo(){
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}




