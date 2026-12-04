var alternador = document.querySelector('.js-botao-chaveador');

if (alternador) {
  alternador.addEventListener('click', function () {
    var menu = document.querySelector('.js-menu');
    var aberto = menu.classList.toggle('menu--exibindo');
    alternador.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });
}
