document.querySelectorAll('button[data-email-code]').forEach(function (button) {
  button.addEventListener('click', function () {
    var address = atob(button.dataset.emailCode);
    var link = document.createElement('a');
    link.className = 'email-contact';
    link.href = 'mailto:' + address;
    link.textContent = address;
    button.replaceWith(link);
    link.focus();
  }, { once: true });
  button.hidden = false;
});
