# Resgate - Um Jogo de Nave Simples

Este é um jogo de nave simples desenvolvido com tecnologias web clássicas. O objetivo é controlar uma nave, atirar nos inimigos e resgatar amigos, enquanto evita colisões.

## Tecnologias Utilizadas

*   **HTML5:** Para a estrutura e conteúdo principal do jogo.
*   **CSS3:** Para estilização, layout e animações dos elementos do jogo.
*   **JavaScript:** Para toda a lógica de programação do jogo, interatividade e manipulação do DOM.
*   **jQuery (v1.11.1):** Uma biblioteca JavaScript que simplifica a manipulação do DOM, tratamento de eventos e animações.
*   **jQuery Collision Detection Plugin:** Um plugin para jQuery utilizado para facilitar a detecção de colisões entre os elementos do jogo.

## Estrutura do Código

O projeto está organizado da seguinte forma:

*   `index.html`: O arquivo HTML principal que define a estrutura da página do jogo, inclui os scripts e folhas de estilo, e os elementos iniciais do jogo.
*   `css/estilos.css`: Contém todas as regras de estilo CSS para o jogo, incluindo o layout, cores e as animações dos sprites.
*   `js/js.js`: Contém a lógica central do jogo, incluindo:
    *   Inicialização do jogo (`start()` function).
    *   Movimentação do jogador, inimigos e amigo.
    *   Lógica de disparo.
    *   Detecção e tratamento de colisões.
    *   Sistema de pontuação, resgates e perdas.
    *   Controle de energia do jogador.
    *   Lógica de Game Over.
    *   Gerenciamento de áudio.
*   `js/jquery-1.11.1.min.js`: A versão minificada da biblioteca jQuery.
*   `js/jquery-collision.min.js`: O plugin de detecção de colisão para jQuery.
*   `imgs/`: Diretório que armazena todas as imagens e sprites utilizados no jogo (nave do jogador, inimigos, amigo, fundo, explosões, etc.).
*   `sons/`: Diretório que contém os arquivos de áudio para os efeitos sonoros (disparos, explosões, game over) e a música de fundo do jogo.
*   `fontes/`: Contém a fonte personalizada utilizada no jogo.

## Simplificações e Refatorações Recentes

Foram aplicadas as seguintes melhorias para tornar o código mais organizado e fácil de manter:

*   **CSS (`estilos.css`):**
    *   Remoção de prefixos de navegador redundantes para as animações (`-moz-`, `-ms-`, `-o-`), mantendo apenas o `-webkit-` para compatibilidade com navegadores WebKit mais antigos e a regra padrão `@keyframes`. Isso torna o CSS mais limpo e moderno.
*   **JavaScript (`js/js.js`):**
    *   A lógica do jogo foi encapsulada dentro de um objeto global `Game`. Isso ajuda a evitar a poluição do escopo global e melhora a organização do código.
    *   Variáveis globais e elementos de áudio foram movidos para fora da função `start()`, sendo inicializados uma única vez. Isso otimiza o desempenho e melhora o gerenciamento do estado do jogo.
    *   Todas as chamadas de função e acesso a variáveis de estado foram atualizados para utilizar o objeto `Game` (ex: `Game.movejogador()`, `Game.pontos`).
*   **HTML (`index.html`):**
    *   O atributo `onclick="start()"` foi removido da div `#inicio`. Em vez disso, o evento de clique é agora anexado via JavaScript usando jQuery (`$(document).ready(function() { $("#inicio").click(function() { start(); }); });`). Esta é uma prática recomendada para separar a estrutura HTML do comportamento JavaScript.
    *   A ordem de carregamento dos scripts foi corrigida para garantir que as dependências sejam atendidas: `jquery-1.11.1.min.js` é carregado primeiro, seguido por `jquery-collision.min.js` (que depende do jQuery), e finalmente `js.js` (que depende de ambos).

## Como Rodar o Jogo

Para jogar, basta abrir o arquivo `index.html` em qualquer navegador web moderno.

1.  Navegue até o diretório raiz do projeto.
2.  Abra o arquivo `index.html` com seu navegador preferido (clicando duas vezes ou arrastando para a janela do navegador).
3.  Clique na tela inicial para começar o jogo.

**Controles:**
*   **W:** Mover para cima.
*   **S:** Mover para baixo.
*   **D:** Atirar.
