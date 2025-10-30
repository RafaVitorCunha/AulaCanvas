const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

ctx.beginPath();
ctx.arc(150, 100, 50, 0, Math.PI * 2, false);
ctx.fillStyle = 'blue'; //Cor de fundo - opicional.
ctx.fill(); // Preenchimento da cor.
ctx.strokeStyle = 'black'; //Cor da circunferência.
ctx.stroke();
ctx.closePath();

ctx.beginPath();
ctx.rect(50, 200, 200, 100); // pontoX inicial, pontoY inicial, altura, largura. 
ctx.fillStyle = 'green';
ctx.fill();
ctx.strokeStyle = 'black';
ctx.stroke();
ctx.closePath();

ctx.beginPath();
ctx.moveTo(300, 300); // (começe no) Primeiro ponto.
ctx.lineTo(400, 300); // (mova para o) Segundo ponto.
ctx.lineTo(350, 200); // (mova para o) Terceiro ponto.
ctx.closePath() // Fecha o triângulo.
ctx.fillStyle = 'red';
ctx.fill();
ctx.strokeStyle = 'black';
ctx.stroke();