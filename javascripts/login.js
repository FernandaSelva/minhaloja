/* Protótipo de interface: não existe autenticação nem envio de dados. */
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('form-login');
  if (!form) return;
  var mensagem = document.getElementById('mensagem-login');
  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    if (!form.reportValidity()) return;
    mensagem.textContent = 'Tela demonstrativa: conecte um serviço de autenticação para entrar.';
  });
});
