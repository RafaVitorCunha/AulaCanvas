const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Configurações do quadrado.
let square = {
    x: 200,
    y: 200,
    size: 50, // Como a altura e largura são iguais não é necessário definí-las.
    color: "blue",
    speed: 5 //Velocidade do movimento.
};

function drawSquare() {
    ctx.beginPath();
    ctx.clearRect(0, 0, canvas.width, canvas.height); // Limpa o canvas.
    ctx.fillStyle = square.color;
    ctx.fillRect(square.x, square.y, square.size, square.size) // Desenha o quadrado.
}

function moveSquare(event) {
    if (event.key === "ArrowUp" && square.y > 0) {
        square.y -= square.speed; // Move para cima. 
    }
    else if (event.key === "ArrowDown" && square.y + square.size < canvas.height) {
        square.y += square.speed; // Move para baixo. 
    }
    else if (event.key === "ArrowLeft" && square.x > 0) {
        square.x -= square.speed; // Move para a esquerda.
    }
    else if (event.key === "ArrowRight" && square.x + square.size < canvas.width) {
        square.x += square.speed; // Move para a direita.
    }
    drawSquare(); // Atualiza o desenho.
}
window.addEventListener('keydown', moveSquare);
drawSquare();