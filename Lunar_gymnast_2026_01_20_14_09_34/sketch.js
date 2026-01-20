let playerX;
let playerY;
let playerSize = 40;

let squareX;
let squareY;
let squareSize = 30;
let speed = 3;

let score = 0;

function setup() {
  createCanvas(600, 400);
  
  playerX = width / 2;
  playerY = height - 60;
  
  resetSquare();
}

function draw() {
  background(220);
  
  // Pontuação
  textSize(18);
  fill(0);
  text("Pontuação: " + score, 20, 30);
  
  // Jogador
  fill(0, 0, 255);
  rect(playerX, playerY, playerSize, playerSize);
  
  // Quadrado
  fill(255, 0, 0);
  rect(squareX, squareY, squareSize, squareSize);
  
  squareY += speed;
  
  if (squareY > height) {
    resetSquare();
  }
  
  if (collide()) {
    score++;
    resetSquare();
  }
  
  // CONTROLE POR TECLADO (PC)
  if (keyIsDown(LEFT_ARROW)) {
    playerX -= 5;
  }
  if (keyIsDown(RIGHT_ARROW)) {
    playerX += 5;
  }
  
  playerX = constrain(playerX, 0, width - playerSize);
}

// CONTROLE POR TOUCH (CELULAR)
function touchMoved() {
  if (touchX < width / 2) {
    playerX -= 5;
  } else {
    playerX += 5;
  }
  
  playerX = constrain(playerX, 0, width - playerSize);
  
  // Evita scroll da página
  return false;
}

function resetSquare() {
  squareX = random(width - squareSize);
  squareY = -squareSize;
}

function collide() {
  return (
    playerX < squareX + squareSize &&
    playerX + playerSize > squareX &&
    playerY < squareY + squareSize &&
    playerY + playerSize > squareY
  );
}
