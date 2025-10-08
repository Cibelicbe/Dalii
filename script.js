const textoElemento = document.getElementById('texto-digitado');
const botoesContainer = document.querySelector('.botoes-container');

// Personalize AQUI a sua mensagem!
const mensagemCompleta = "Olá, Cariño.\n\n Queria dizer muitas coisas,mas caso amanhã eu nao esteja aqui, quero que saiba que seu olhar se tornou o meu favorito.\n\n Quero que saiba que cada estrela que tem no ceu, contem os sonhos e alegrias que eu desejo pra voce.Que me tira do serio, me inspira a ser a melhor versão de mim. Você é a pessoa mais incrível que já conheci.\n\nPor isso, eu te pergunto mais uma vez: Deixa eu cuidar de você e da Emilly? Aceita namorar comigo?";

let i = 0;
const velocidade = 60; // Velocidade da digitação em milissegundos (quanto menor, mais rápido)

function maquinaDeEscrever() {
    // 1. Adiciona a classe para o cursor piscar
    textoElemento.classList.add('digitando');

    if (i < mensagemCompleta.length) {
        // 2. Adiciona o próximo caractere
        textoElemento.innerHTML += mensagemCompleta.charAt(i).replace('\n', '<br>');
        i++;
        // 3. Continua chamando a função para o próximo caractere
        setTimeout(maquinaDeEscrever, velocidade);
    } else {
        // 4. Quando o texto termina: remove o cursor e revela os botões
        textoElemento.classList.remove('digitando');
        
        // Remove a classe 'hidden' para mostrar os botões
        botoesContainer.classList.remove('hidden');
    }
}

// Inicia a animação quando a página carrega
document.addEventListener('DOMContentLoaded', maquinaDeEscrever);


// Funções de resposta
function aceitou() {
    // Altera o conteúdo para a mensagem de aceitação
    document.body.innerHTML = `
        <div class="container-final">
            <h1>Minha namorada! ❤️</h1>
            <p>Quero tentar ao maximo te fazer feliz!</p>
            </div>
    `;
    
    // Opcional: Estilização adicional para o final
    const estiloFinal = document.createElement('style');
    estiloFinal.innerHTML = `
        .container-final {
            padding: 60px;
            background-color: #e8f5e9;
        }
        .container-final h1 {
            color: #4caf50;
        }
        .container-final p {
            font-size: 1.3em;
        }
    `;
    document.head.appendChild(estiloFinal);
}

function recusou() {
    // Para o caso da surpresa não dar certo (mantenha a leveza!)
    alert("O QUÊ?! Tente novamente. Acho que você errou o botão! 😉");
    
    // Você pode fazer o botão "Não" sumir ou se mover para forçar um "Sim"
    // Ou simplesmente não fazer nada e esperar a pessoa clicar no "Sim"
}