// local storage example

// localStorage.setItem("username", "Billy Bob")
console.log(localStorage.getItem("username"))


// 1. Set up game board, initialize characters
const character = {
    image: new Image(),
    x: 10,
    y: 450,
    velocityY: 0
};

let canvas = document.querySelector("canvas");
canvas.width = 800;
canvas.height = 500;

let context = canvas.getContext("2d");
// put image on the canvas and tell it where to be placed
character.image.src = "wizard.png";
character.image.onload = function(){
    context.drawImage(character.image, character.x, character.y, 50, 50)
}

let gravity = 1

// 2. Game loop
setInterval(update, 30);

function update() {
    // reset game screen
    context.clearRect(0, 0, 800, 500)
    // redraw the character to a new position
    // update character position based on velocity
    character.velocityY += gravity;
    character.y = Math.min(character.y + character.velocityY, 450);
    context.drawImage(character.image, character.x, character.y, 50, 50)

}

// 3. Helper functions
    // detecting button presses
    document.addEventListener("keydown", e => {
        if (e.code == "Space") {
            // then jump
            character.velocityY = -10;
        }
    })
    // detecting collisions