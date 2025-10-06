const canvas = document.getElementById('pongCanvas');
const ctx = canvas.getContext('2d');

// Game Constants
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const BALL_SIZE = 14;
const PLAYER_X = 20;
const AI_X = canvas.width - PADDLE_WIDTH - 20;

let playerY = canvas.height / 2 - PADDLE_HEIGHT / 2;
let aiY = canvas.height / 2 - PADDLE_HEIGHT / 2;
let ballX = canvas.width / 2 - BALL_SIZE / 2;
let ballY = canvas.height / 2 - BALL_SIZE / 2;
let ballSpeedX = 5;
let ballSpeedY = 3;

function drawRect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function drawBall(x, y, size, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
  ctx.fill();
}

function resetBall() {
  ballX = canvas.width / 2 - BALL_SIZE / 2;
  ballY = canvas.height / 2 - BALL_SIZE / 2;
  ballSpeedX = (Math.random() > 0.5 ? 1 : -1) * 5;
  ballSpeedY = (Math.random() > 0.5 ? 1 : -1) * 3;
}

function gameLoop() {
  // Move Ball
  ballX += ballSpeedX;
  ballY += ballSpeedY;

  // Wall collision
  if (ballY <= 0 || ballY + BALL_SIZE >= canvas.height) {
    ballSpeedY *= -1;
    ballY = Math.max(0, Math.min(canvas.height - BALL_SIZE, ballY));
  }

  // Paddle collision (Player)
  if (
    ballX <= PLAYER_X + PADDLE_WIDTH &&
    ballY + BALL_SIZE >= playerY &&
    ballY <= playerY + PADDLE_HEIGHT
  ) {
    ballSpeedX = Math.abs(ballSpeedX);
    // Add some "spin" based on where it hits the paddle
    let contact = (ballY + BALL_SIZE / 2) - (playerY + PADDLE_HEIGHT / 2);
    ballSpeedY += contact * 0.1;
  }

  // Paddle collision (AI)
  if (
    ballX + BALL_SIZE >= AI_X &&
    ballY + BALL_SIZE >= aiY &&
    ballY <= aiY + PADDLE_HEIGHT
  ) {
    ballSpeedX = -Math.abs(ballSpeedX);
    let contact = (ballY + BALL_SIZE / 2) - (aiY + PADDLE_HEIGHT / 2);
    ballSpeedY += contact * 0.1;
  }

  // Ball out of bounds: reset
  if (ballX < 0 || ballX > canvas.width) {
    resetBall();
  }

  // AI paddle movement (simple tracking)
  let aiCenter = aiY + PADDLE_HEIGHT / 2;
  if (aiCenter < ballY + BALL_SIZE / 2 - 10) aiY += 4;
  else if (aiCenter > ballY + BALL_SIZE / 2 + 10) aiY -= 4;
  aiY = Math.max(0, Math.min(canvas.height - PADDLE_HEIGHT, aiY));

  // Draw Everything
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Middle line
  ctx.fillStyle = "#fff";
  for (let i = 0; i < canvas.height; i += 25) {
    ctx.fillRect(canvas.width / 2 - 2, i, 4, 15);
  }

  // Player paddle
  drawRect(PLAYER_X, playerY, PADDLE_WIDTH, PADDLE_HEIGHT, "#0ff");
  // AI paddle
  drawRect(AI_X, aiY, PADDLE_WIDTH, PADDLE_HEIGHT, "#f08");
  // Ball
  drawBall(ballX, ballY, BALL_SIZE, "#fff");

  requestAnimationFrame(gameLoop);
}

// Mouse control for left paddle
canvas.addEventListener('mousemove', function(e) {
  const rect = canvas.getBoundingClientRect();
  let mouseY = e.clientY - rect.top;
  playerY = mouseY - PADDLE_HEIGHT / 2;
  playerY = Math.max(0, Math.min(canvas.height - PADDLE_HEIGHT, playerY));
});

// Start game
resetBall();
requestAnimationFrame(gameLoop);