const contactDialog = document.querySelector('#telegram-placeholder');

document.querySelectorAll('a[href="#telegram-placeholder"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    contactDialog.showModal();
  });
});
