let player = document.getElementById("player");
let granny = document.getElementById("granny");
let key = document.getElementById("key");
let door = document.getElementById("door");
let message = document.getElementById("message");

let playerX = 50;
let playerY = 50;
let hasKey = false;

document.addEventListener("keydown", function(e) {
    if(e.key === "ArrowUp") playerY -= 10;
    if(e.key === "ArrowDown") playerY += 10;
    if(e.key === "ArrowLeft") playerX -= 10;
    if(e.key === "ArrowRight") playerX += 10;

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    checkCollision();
});

function checkCollision() {
    // Key pickup
    if(isColliding(player, key)) {
        hasKey = true;
        key.style.display = "none";
        message.innerText = "You got the key! 🔑";
    }

    // Granny touch = Game Over
    if(isColliding(player, granny)) {
        message.innerText = "Granny caught you! 💀 Game Over!";
        location.reload();
    }

    // Door escape
    if(isColliding(player, door) && hasKey) {
        message.innerText = "You Escaped! 🎉";
        alert("You Win!");
        location.reload();
    }
}

function isColliding(a, b) {
    let aRect = a.getBoundingClientRect();
    let bRect = b.getBoundingClientRect();

    return !(
        aRect.top > bRect.bottom ||
        aRect.bottom < bRect.top ||
        aRect.right < bRect.left ||
        aRect.left > bRect.right
    );
}
