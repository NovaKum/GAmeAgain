let player = document.getElementById("player");
let enemy = document.getElementById("enemy");
let scoreText = document.getElementById("score");

let score = 0;
let playerX = 180;
let speed = 3;

document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" && playerX > 0) {
        playerX -= 20;
    }
    if (e.key === "ArrowRight" && playerX < 360) {
        playerX += 20;
    }
});

function moveEnemy() {
    let enemyTop = parseInt(window.getComputedStyle(enemy).getPropertyValue("top"));
    let enemyLeft = parseInt(window.getComputedStyle(enemy).getPropertyValue("left"));

    if (enemyTop >= 600) {
        score++;
        scoreText.textContent = score;

        enemy.style.top = "-50px";
        enemy.style.left = Math.floor(Math.random() * 360) + "px";

        speed += 0.2; // เกมเร็วขึ้นเรื่อย ๆ
    } else {
        enemy.style.top = enemyTop + speed + "px";
    }

    // ตรวจจับชน
    let playerLeft = playerX;
    let playerRight = playerX + 40;
    let enemyRight = enemyLeft + 40;

    if (
        enemyTop > 550 &&
        enemyLeft < playerRight &&
        enemyRight > playerLeft
    ) {
        alert("Game Over! Your Score: " + score);
        location.reload();
    }

    player.style.left = playerX + "px";

    requestAnimationFrame(moveEnemy);
}

moveEnemy();
// สร้างหน้าจอ Game Over
let gameOverScreen = document.getElementById("gameOverScreen");
let restartBtn = document.getElementById("restartBtn");

// ฟังก์ชันจบเกมแบบใหม่
function endGame() {
    gameOverScreen.style.display = "flex";
    cancelAnimationFrame(animation);
}

// ปุ่มรีสตาร์ท
restartBtn.addEventListener("click", () => {
    location.reload();
});

// แทนที่ alert() เดิม โดยใช้ endGame()
let oldMoveEnemy = moveEnemy;

function moveEnemyNew() {
    let enemyTop = parseInt(window.getComputedStyle(enemy).getPropertyValue("top"));
    let enemyLeft = parseInt(window.getComputedStyle(enemy).getPropertyValue("left"));

    if (enemyTop >= 600) {
        score++;
        scoreText.textContent = score;

        enemy.style.top = "-50px";
        enemy.style.left = Math.floor(Math.random() * 360) + "px";

        speed += 0.2;
    } else {
        enemy.style.top = enemyTop + speed + "px";
    }

    let playerLeft = playerX;
    let playerRight = playerX + 40;
    let enemyRight = enemyLeft + 40;

    if (
        enemyTop > 550 &&
        enemyLeft < playerRight &&
        enemyRight > playerLeft
    ) {
        endGame();
        return;
    }

    player.style.left = playerX + "px";

    animation = requestAnimationFrame(moveEnemyNew);
}

// รันเกมใหม่แทนของเดิม
let animation = requestAnimationFrame(moveEnemyNew);
