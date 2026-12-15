let canvas = document.querySelector("canvas");
canvas.width = 500;
canvas.height = 500;

const gravity = 0.5;

const character = {
    x: 10, 
    y: 450,
    image: new Image(),
    velocityY: 0
}

const obstacle = {
    x: 300,
    y: 450,
    image: new Image()
}

let context = canvas.getContext("2d");

character.image.src = "images/Google-Dino-Icon-Pixelated-Dinosaur-PNG-thumb.webp"
character.image.onload = function() {
    context.drawImage(character.image, character.x, character.y, 50, 50);
}

requestAnimationFrame(update)

function update(){
    requestAnimationFrame(update);

    context.clearRect(0, 0, 500, 500);

    character.velocityY += gravity;

    character.y = Math.min(character.velocityY + 450, 450);

    context.drawImage(character.image, character.x, character.y, 50, 50);
}

window.addEventListener("keydown", e => {
    if (e.code == "ArrowUp") {
        character.velocityY -= 50;
    }
})