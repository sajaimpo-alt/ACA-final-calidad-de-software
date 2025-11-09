// Ejemplo simple: cambiar color de fondo del botón al pasar el mouse
document.querySelector('.btn').addEventListener('mouseover', function() {
  this.style.background = '#4b42c7';
});
document.querySelector('.btn').addEventListener('mouseout', function() {
  this.style.background = '#6c63ff';
});
