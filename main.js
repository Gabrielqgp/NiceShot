let estadoJogo = "inicio";
let pontuacao = 0;
let dificuldade = "facil";

let gol = { x: 0, y: 50, w: 300, h: 100 };

let bola = { x: 0, y: 0, r: 15, vx: 0, vy: 0, movendo: false };

let goleiro = { x: 0, y: 0, dir: 1, velocidade: 3 };

let chute = { arrastando: false, inicioX: 0, inicioY: 0, fimX: 0, fimY: 0 };

function setup() {
  createCanvas(windowWidth, windowHeight);
  gol.x = width / 2 - gol.w / 2;
  goleiro.y = gol.y + gol.h - 60;
  resetarBola();
}

function draw() {
  desenharCampo();

  desenharGol();
  desenharGoleiro();
  desenharBola();

  if (estadoJogo === "inicio") {
    desenharInicio();
    desenharPainelInstrucoes();
    return;
  }

  if (estadoJogo === "jogando") {
    atualizarGoleiro();
    atualizarBola();
    desenharPontuacao();
    desenharMira();
    desenharPainelInstrucoes();
  }

  if (estadoJogo === "gameover") {
    desenharGameOver();
  }
}

//Painel de Instruções

function desenharPainelInstrucoes() {
  let w = 300;
  let h = 260;
  let x = width - w - 40;
  let y = height / 2 - h / 2;

  fill(0, 0, 0, 120);
  rect(x, y, w, h, 15);

  fill(255);
  textAlign(CENTER);
  textSize(20);
  text("COMO JOGAR", x + w / 2, y + 30);

  textSize(14);
  text(
    "• Clique na bola\n" +
    "• Arraste para cima\n" +
    "• Direção define o chute\n\n" +
    "Evite o goleiro!\n" +
    "Não erre o gol!",
    x + w / 2,
    y + 80
  );
}


// Desenhamos o campo com linhas verticas diferente através da divisão, se é par uma cor se é ímpar é outra cor

function desenharCampo() {
  for (let i = 0; i < width; i += 40) {
    if ((i / 40) % 2 === 0) {
      fill(40, 160, 80);
    } else {
      fill(30, 140, 70);
    }
    rect(i, 0, 40, height);
  }
}

// Desenho do gol

function desenharGol() {
  noStroke();
  fill(0, 0, 0, 40);
  rect(gol.x + 5, gol.y + 5, gol.w, gol.h, 10);

  
  fill(230);
  rect(gol.x, gol.y, gol.w, gol.h, 10);

  stroke(50);
  strokeWeight(1);
  for (let i = 0; i <= gol.w; i += 20) {
    line(gol.x + i, gol.y, gol.x + i, gol.y + gol.h);
  }
  for (let i = 0; i <= gol.h; i += 20) {
    line(gol.x, gol.y + i, gol.x + gol.w, gol.y + i);
  }

  stroke(50);
  strokeWeight(4);
  noFill();
  rect(gol.x, gol.y, gol.w, gol.h, 10);

  noStroke();
}

// Desenho do goleiro

function desenharGoleiro() {
  fill(220, 0, 0);
  rect(goleiro.x - 20, goleiro.y, 40, 60, 5);

  fill(255, 220, 180);
  ellipse(goleiro.x, goleiro.y - 10, 25);

  fill(0, 0, 0, 50);
  ellipse(goleiro.x, goleiro.y + 65, 40, 10);
}

// Desenho da bola

function desenharBola() {
  fill(0, 0, 0, 50);
  ellipse(bola.x + 5, bola.y + 5, bola.r * 2);

  fill(255);
  ellipse(bola.x, bola.y, bola.r * 2);
}

// Desenho da pontuação

function desenharPontuacao() {
  fill(255);
  stroke(0);
  strokeWeight(3);
  textSize(24);
  text("Gols: " + pontuacao, 50, 30);
  noStroke();
}

// Textos

function desenharInicio() {
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);

  textAlign(CENTER);
  fill(255);
  textSize(32);
  text("Escolha a dificuldade para iniciar o jogo", width / 2, height / 2 - 80);

  desenharBotao(width / 2 - 100, height / 2 - 20, "FÁCIL");
  desenharBotao(width / 2 - 100, height / 2 + 40, "MÉDIO");
  desenharBotao(width / 2 - 100, height / 2 + 100, "DIFÍCIL");
}

function desenharBotao(x, y, texto) {
  let hover =
    mouseX > x && mouseX < x + 200 &&
    mouseY > y && mouseY < y + 40;

  fill(hover ? color(255, 200, 0) : color(255, 220, 70));
  rect(x, y, 200, 40, 10);

  fill(0);
  textSize(18);
  text(texto, x + 100, y + 25);
}

function desenharGameOver() {
  fill(0, 0, 0, 160);
  rect(0, 0, width, height);

  let w = 420;
  let h = 260;
  let x = width / 2 - w / 2;
  let y = height / 2 - h / 2;

  fill(255, 255, 255, 20);
  rect(x, y, w, h, 20);

  textAlign(CENTER);

  fill(255, 80, 80);
  textSize(34);
  text("GAME OVER", width / 2, y + 50);

  fill(255);
  textSize(20);
  text("Gols: " + pontuacao, width / 2, y + 100);

  desenharBotao(width / 2 - 100, y + 130, "JOGAR");

  desenharBotao(width / 2 - 100, y + 180, "DIFICULDADE");
}

//aqui definimos a velocidade do goleiro com base no nível escolhido

function definirDificuldade(nivel) {
  dificuldade = nivel;

  if (nivel === "facil") {
    goleiro.velocidade = 3;
  } else if (nivel === "medio") {
    goleiro.velocidade = 7;
  } else if (nivel === "dificil") {
    goleiro.velocidade = 10;
  }
}

//Aqui desenhamos a mira do chute que vai aparecer para o usuário.

function desenharMira() {
  if (!chute.arrastando) return;

  push();

  stroke(255);
  strokeWeight(3);
  line(chute.inicioX, chute.inicioY, chute.fimX, chute.fimY);

  
  translate(chute.fimX, chute.fimY);
  rotate(atan2(chute.fimY - chute.inicioY, chute.fimX - chute.inicioX));
  triangle(0, 0, -10, -5, -10, 5);
  pop();
}

//Aqui é onde fazemos a movimentação do goleiro e mudamos a direção assim que ele bate na borda

function atualizarGoleiro() {
  goleiro.x += goleiro.dir * goleiro.velocidade;

  if (goleiro.x > gol.x + gol.w - 30 || goleiro.x < gol.x + 30) {
    goleiro.dir *= -1;
  }
}

function atualizarBola() {
  if (!bola.movendo) return;

  bola.x += bola.vx;
  bola.y += bola.vy;

  if(bola.x > windowWidth ||  bola.y > windowHeight){
    estadoJogo ="gameover"
  }

  // Aqui temos 3 if por conta da verificação se a bola vai dentro do espaço do gol e não bate no goleiro

  if (bola.y < gol.y + gol.h) {
    if (bola.x > gol.x && bola.x < gol.x + gol.w) {
      if (!(bola.x > goleiro.x - 40 && bola.x < goleiro.x + 40 && bola.y < goleiro.y + 60)){
      pontuacao++;
      resetarBola();
      }else {
      estadoJogo = "gameover";
      }
    } 
  }
  if (
    bola.x < -50 || 
    bola.x > width + 50 || 
    bola.y > height + 50
  ) {
    estadoJogo = "gameover";
  }
}


function mousePressed() {
  if (estadoJogo === "inicio") {

    // fácil
    if (clicouBotao(width / 2 - 100, height / 2 - 20)) {
      definirDificuldade("facil");
      iniciarJogo();
    }

    // médio
    if (clicouBotao(width / 2 - 100, height / 2 + 40)) {
      definirDificuldade("medio");
      iniciarJogo();
    }

    // difícil
    if (clicouBotao(width / 2 - 100, height / 2 + 100)) {
      definirDificuldade("dificil");
      iniciarJogo();
    }
        
    return;
}

    if (estadoJogo === "gameover") {

    let yBase = height / 2 - 260 / 2;

    if (clicouBotao(width / 2 - 100, yBase + 130)) {
        iniciarJogo();
    }

    if (clicouBotao(width / 2 - 100, yBase + 180)) {
        estadoJogo = "inicio"; 
    }

    return;
  }

  if (estadoJogo !== "jogando") {
    iniciarJogo();
    return;
  }

  let d = dist(mouseX, mouseY, bola.x, bola.y);
  if (d < 30 && !bola.movendo) {
    chute.arrastando = true;
    chute.inicioX = bola.x;
    chute.inicioY = bola.y;
    chute.fimX = mouseX;
    chute.fimY = mouseY;
  }
}

function clicouBotao(x, y) {
  return (
    mouseX > x && mouseX < x + 200 &&
    mouseY > y && mouseY < y + 40
  );
}

function mouseDragged() {
  if (chute.arrastando) {
    chute.fimX = mouseX;
    chute.fimY = mouseY;
  }
}

function mouseReleased() {
  if (!chute.arrastando) return;

  chute.arrastando = false;

  let dx = chute.fimX - chute.inicioX;
  let dy = chute.fimY - chute.inicioY;

  if (dy > 0) return;

  let mag = sqrt(dx * dx + dy * dy);
  dx /= mag;
  dy /= mag;

  bola.vx = dx * 10;
  bola.vy = dy * 10;
  bola.movendo = true;
}


function resetarBola() {
  bola.x = width / 2;
  bola.y = height - 80;
  bola.movendo = false;
  bola.vx = 0;
  bola.vy = 0;
}

function iniciarJogo() {
  pontuacao = 0;
  estadoJogo = "jogando";
  goleiro.x = width / 2;
  resetarBola();
}
