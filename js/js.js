var Game = {};

Game.TECLA = {
  W: 87,
  S: 83,
  D: 68,
};

Game.somDisparo = document.getElementById("somDisparo");
Game.somExplosao = document.getElementById("somExplosao");
Game.musica = document.getElementById("musica");
Game.somGameover = document.getElementById("somGameover");
Game.somPerdido = document.getElementById("somPerdido");
Game.somResgate = document.getElementById("somResgate");

function start() {
  // Inicio da função start()

  $("#inicio").hide(); //ocutar a div inicio

  $("#fundoGame").append("<div id='jogador' class='anima1'></div>");
  $("#fundoGame").append("<div id='inimigo1' class='anima2'></div>");
  $("#fundoGame").append("<div id='inimigo2' ></div>");
  $("#fundoGame").append("<div id='amigo' class='anima3'></div>");
  $("#fundoGame").append("<div id='placar'></div>");
  $("#fundoGame").append("<div id='energia'></div>");

  //Principais variáveis do jogo
  Game.pressionou = []; //posicao do heli do jogador

  Game.velocidade = 5; //velocidade do heli do inimigo
  Game.posicaoY = parseInt(Math.random() * 334); //posicao do heli do inimigo

  Game.podeAtirar = true;

  Game.fimdejogo = false;

  Game.pontos = 0;
  Game.salvos = 0;
  Game.perdidos = 0;

  Game.energiaAtual = 3;

  //Música em loop
  Game.musica.addEventListener(
    "ended",
    function () {
      Game.musica.currentTime = 0;
      Game.musica.play();
    },
    false,
  );
  Game.musica.play();

  //Verifica se o usuário pressionou alguma tecla

  $(document).keydown(function (e) {
    Game.pressionou[e.which] = true;
  });

  $(document).keyup(function (e) {
    Game.pressionou[e.which] = false;
  });

  //Game Loop

  Game.timer = setInterval(loop, 30);

  function loop() {
    Game.movefundo();
    Game.movejogador();
    Game.moveinimigo1();
    Game.moveinimigo2();
    Game.moveamigo();
    Game.colisao();
    Game.placar();
    Game.energia();
  } // Fim da função loop()
} // Fim da função start

//Função que movimenta o fundo do jogo
Game.movefundo = function () {
  var esquerda = parseInt($("#fundoGame").css("background-position"));
  $("#fundoGame").css("background-position", esquerda - 1);
}; // fim da função movefundo()

Game.movejogador = function () {
  if (Game.pressionou[Game.TECLA.W]) {
    var topo = parseInt($("#jogador").css("top"));
    $("#jogador").css("top", topo - 10);

    if (topo <= 0) {
      //nao deixa sair do grid
      $("#jogador").css("top", topo + 10);
    }
  }

  if (Game.pressionou[Game.TECLA.S]) {
    var topo = parseInt($("#jogador").css("top"));
    $("#jogador").css("top", topo + 10);

    if (topo >= 434) {
      //nao deixa sair do grid
      $("#jogador").css("top", topo - 10);
    }
  }

  if (Game.pressionou[Game.TECLA.D]) {
    Game.disparo(); //Chama função Disparo
  }
}; // fim da função movejogador()

Game.moveinimigo1 = function () {
  var posicaoX = parseInt($("#inimigo1").css("left"));
  $("#inimigo1").css("left", posicaoX - Game.velocidade);
  $("#inimigo1").css("top", Game.posicaoY);

  if (posicaoX <= 0) {
    Game.posicaoY = parseInt(Math.random() * 334);
    $("#inimigo1").css("left", 694);
    $("#inimigo1").css("top", Game.posicaoY);
  }
}; //Fim da função moveinimigo1()

Game.moveinimigo2 = function () {
  var posicaoX = parseInt($("#inimigo2").css("left"));
  $("#inimigo2").css("left", posicaoX - 3);

  if (posicaoX <= 0) {
    $("#inimigo2").css("left", 775);
  }
}; // Fim da função moveinimigo2()

Game.moveamigo = function () {
  var posicaoX = parseInt($("#amigo").css("left"));
  $("#amigo").css("left", posicaoX + 1);

  if (posicaoX > 906) {
    $("#amigo").css("left", 0);
  }
}; // fim da função moveamigo()

Game.disparo = function () {
  if (Game.podeAtirar == true) {
    Game.somDisparo.play();
    Game.podeAtirar = false;

    var topo = parseInt($("#jogador").css("top"));
    var posicaoX = parseInt($("#jogador").css("left"));
    var tiroX = posicaoX + 190;
    var topoTiro = topo + 37;
    $("#fundoGame").append("<div id='disparo'></div");
    $("#disparo").css("top", topoTiro);
    $("#disparo").css("left", tiroX);

    var tempoDisparo = setInterval(executaDisparo, 30);
  } //Fecha podeAtirar

  function executaDisparo() {
    var posicaoX = parseInt($("#disparo").css("left"));
    $("#disparo").css("left", posicaoX + 15);

    if (posicaoX > 900) {
      clearInterval(tempoDisparo);
      tempoDisparo = null;
      $("#disparo").remove();
      Game.podeAtirar = true;
    }
  } // Fecha executaDisparo()
}; // Fecha disparo()

Game.colisao = function () {
  var colisao1 = $("#jogador").collision($("#inimigo1"));
  var colisao2 = $("#jogador").collision($("#inimigo2"));
  var colisao3 = $("#disparo").collision($("#inimigo1"));
  var colisao4 = $("#disparo").collision($("#inimigo2"));
  var colisao5 = $("#jogador").collision($("#amigo"));
  var colisao6 = $("#inimigo2").collision($("#amigo"));

  // jogador com o inimigo1

  if (colisao1.length > 0) {
    Game.energiaAtual--;

    var inimigo1X = parseInt($("#inimigo1").css("left"));
    var inimigo1Y = parseInt($("#inimigo1").css("top"));
    Game.explosao1(inimigo1X, inimigo1Y);

    Game.posicaoY = parseInt(Math.random() * 334);
    $("#inimigo1").css("left", 694);
    $("#inimigo1").css("top", Game.posicaoY);
  }

  // jogador com o inimigo2
  if (colisao2.length > 0) {
    Game.energiaAtual--;

    var inimigo2X = parseInt($("#inimigo2").css("left"));
    var inimigo2Y = parseInt($("#inimigo2").css("top"));
    Game.explosao2(inimigo2X, inimigo2Y);

    $("#inimigo2").remove();

    Game.reposicionaInimigo2();
  }

  // Disparo com o inimigo1

  if (colisao3.length > 0) {
    Game.pontos = Game.pontos + 100;

    Game.velocidade = Game.velocidade + 0.3;

    var inimigo1X = parseInt($("#inimigo1").css("left"));
    var inimigo1Y = parseInt($("#inimigo1").css("top"));

    Game.explosao1(inimigo1X, inimigo1Y);
    $("#disparo").css("left", 950);

    Game.posicaoY = parseInt(Math.random() * 334);
    $("#inimigo1").css("left", 694);
    $("#inimigo1").css("top", Game.posicaoY);
  }

  // Disparo com o inimigo2

  if (colisao4.length > 0) {
    Game.pontos = Game.pontos + 50;

    var inimigo2X = parseInt($("#inimigo2").css("left"));
    var inimigo2Y = parseInt($("#inimigo2").css("top"));
    $("#inimigo2").remove();

    Game.explosao2(inimigo2X, inimigo2Y);
    $("#disparo").css("left", 950);

    Game.reposicionaInimigo2();
  }

  // jogador com o amigo

  if (colisao5.length > 0) {
    Game.salvos++;
    Game.somResgate.play();

    Game.reposicionaAmigo();
    $("#amigo").remove();
  }

  //Inimigo2 com o amigo

  if (colisao6.length > 0) {
    Game.perdidos++;

    var amigoX = parseInt($("#amigo").css("left"));
    var amigoY = parseInt($("#amigo").css("top"));
    Game.explosao3(amigoX, amigoY);
    $("#amigo").remove();

    Game.reposicionaAmigo();
  }
}; //Fim da função colisao()

//Explosão 1
Game.explosao1 = function (inimigo1X, inimigo1Y) {
  Game.somExplosao.play();
  $("#fundoGame").append("<div id='explosao1'></div");
  $("#explosao1").css("background-image", "url(imgs/explosao.png)");
  var div = $("#explosao1");
  div.css("top", inimigo1Y);
  div.css("left", inimigo1X);
  div.animate({ width: 200, opacity: 0 }, "slow");

  var tempoExplosao = setInterval(removeExplosao, 1000);

  function removeExplosao() {
    div.remove();
    clearInterval(tempoExplosao);
    tempoExplosao = null;
  }
}; // Fim da função explosao1()

//Explosão2
Game.explosao2 = function (inimigo2X, inimigo2Y) {
  Game.somExplosao.play();
  $("#fundoGame").append("<div id='explosao2'></div");
  $("#explosao2").css("background-image", "url(imgs/explosao.png)");
  var div2 = $("#explosao2");
  div2.css("top", inimigo2Y);
  div2.css("left", inimigo2X);
  div2.animate({ width: 200, opacity: 0 }, "slow");

  var tempoExplosao2 = setInterval(removeExplosao2, 1000);

  function removeExplosao2() {
    div2.remove();
    clearInterval(tempoExplosao2);
    tempoExplosao2 = null;
  }
}; // Fim da função explosao2()

//Explosão3
Game.explosao3 = function (amigoX, amigoY) {
  Game.somPerdido.play();
  $("#fundoGame").append("<div id='explosao3' class='anima4'></div");
  $("#explosao3").css("top", amigoY);
  $("#explosao3").css("left", amigoX);

  var tempoExplosao3 = setInterval(resetaExplosao3, 1000);

  function resetaExplosao3() {
    $("#explosao3").remove();
    clearInterval(tempoExplosao3);
    tempoExplosao3 = null;
  }
}; // Fim da função explosao3

Game.reposicionaInimigo2 = function () {
  var tempoColisao4 = setInterval(reposiciona4, 5000);

  function reposiciona4() {
    clearInterval(tempoColisao4);
    tempoColisao4 = null;

    if (Game.fimdejogo == false) {
      $("#fundoGame").append("<div id=inimigo2></div");
    }
  }
};

//Reposiciona Amigo
Game.reposicionaAmigo = function () {
  var tempoAmigo = setInterval(reposiciona6, 6000);

  function reposiciona6() {
    clearInterval(tempoAmigo);
    tempoAmigo = null;

    if (Game.fimdejogo == false) {
      $("#fundoGame").append("<div id='amigo' class='anima3'></div>");
    }
  }
}; // Fim da função reposicionaAmigo()

//Placar
Game.placar = function () {
  $("#placar").html(
    "<h2> Pontos: " +
      Game.pontos +
      " Salvos: " +
      Game.salvos +
      " Perdidos: " +
      Game.perdidos +
      "</h2>",
  );
}; //fim da função placar()

//Energia
Game.energia = function () {
  if (Game.energiaAtual == 3) {
    $("#energia").css("background-image", "url(imgs/energia3.png)");
  }

  if (Game.energiaAtual == 2) {
    $("#energia").css("background-image", "url(imgs/energia2.png)");
  }

  if (Game.energiaAtual == 1) {
    $("#energia").css("background-image", "url(imgs/energia1.png)");
  }

  if (Game.energiaAtual == 0) {
    $("#energia").css("background-image", "url(imgs/energia0.png)");

    //Fim do Jogo
    Game.gameOver();
  }
}; // Fim da função energia()

//Função GAME OVER
Game.gameOver = function () {
  Game.fimdejogo = true;
  Game.musica.pause();
  Game.somGameover.play();

  clearInterval(Game.timer);
  Game.timer = null;

  $("#jogador").remove();
  $("#inimigo1").remove();
  $("#inimigo2").remove();
  $("#amigo").remove();

  $("#fundoGame").append("<div id='fim'></div>");

  $("#fim").html(
    "<h1> Game Over </h1><p>Sua pontuação foi: " +
      Game.pontos +
      "</p>" +
      "<div id='reinicia' onClick='reiniciaJogo()'><h3>Jogar Novamente</h3></div>",
  );
}; // Fim da função gameOver();

//Reinicia o Jogo
function reiniciaJogo() {
  Game.somGameover.pause();
  $("#fim").remove();
  start();
} //Fim da função reiniciaJogo
