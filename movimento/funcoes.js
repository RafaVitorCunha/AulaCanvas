const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Configurações da bola.
let bola = {
    x: canvas.width / 2, // 1. Largura do Canvas ao meio = centro horizontal.
    y: canvas.height / 2, // 2. Altura do Canvas ao meio = centro vertical. 
    /* 3. Centro vertical & Centro horizontal = Centro do Canvas. */
    radius: 20,
    dx: 9, // Velocidade horizontal.
    dy: 10, // Velocidade vertical.
    color: "blue",
};

// Função para desenhar a bola
function desenhar() {
    ctx.beginPath();
    ctx.arc(bola.x, bola.y, bola.radius, 0, Math.PI * 2);
    ctx.fillStyle = bola.color;
    ctx.fill();
    ctx.closePath();
}

// Função para atualizar a posição da bola.
function atualizarPosicaoBola() {
    //Atualiza a posição da tela.
    bola.x += bola.dx;
    bola.y += bola.dy;

    // Verifica colisão com as bordas horizontais.
    if (bola.x + bola.radius > canvas.width || bola.x - bola.radius < 0) {
        bola.dx = -bola.dx; // Inverte a direção hjorizontal.
    }

    // Verifica colisão com as bordas verticais.
    if (bola.y + bola.radius > canvas.height || bola.y - bola.radius < 0) {
        bola.dy = -bola.dy; //Inverte a direção vertical.
    }
}

// Função principal de animação.
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height); //Limpa o Canvas - IMPORTANTE.
    desenhar(); // Desenha a bola.
    atualizarPosicaoBola(); // Atualiza a posição da bola.
    requestAnimationFrame(animate); // Requisita o próximo frame.
}

// Inicia a animação.
animate();