// Aguarda o conteúdo da página carregar antes de rodar o script
document.addEventListener("DOMContentLoaded", () => {
    
    const listaImagens = [
        'caneta1.png',
        'caneta2.png',
        'caneta3.png',
        'caneta4.png',
        'caneta5.png',
        'caneta6.png',
    ];
    
    const arquivoSom = 'azul.mp3';

    // Pega os elementos do HTML pelos seus IDs
    const imgElement = document.getElementById('randomImage');
    const soundElement = document.getElementById('clickSound');

    // Função para escolher a imagem aleatória
    function carregarImagemAleatoria() {
        // Escolhe um índice aleatório da lista
        const indice = Math.floor(Math.random() * listaImagens.length);
        
        // Pega o nome do arquivo da lista
        const imagemSelecionada = listaImagens[indice];
        
        // Define o caminho da imagem no elemento <img>
        imgElement.src = 'imgs/' + imagemSelecionada;
    }

    // Função para tocar o som
    function tocarSom() {
        // Define o caminho do som no elemento <audio>
        soundElement.src = 'sound/' + arquivoSom;
        
        // Reinicia o som caso já esteja tocando
        soundElement.currentTime = 0;
        
        // Toca o som
        soundElement.play();
    }

    // --- Eventos ---

    // 1. Carrega uma imagem aleatória assim que a página abre
    carregarImagemAleatoria();

    // 2. Adiciona um "ouvinte" de clique na imagem
    imgElement.addEventListener('click', () => {
        tocarSom();
    });
});