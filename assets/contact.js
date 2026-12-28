// Keep the address selectable even without JavaScript.
document.querySelectorAll('.email .address').forEach(address => {
  const button = document.createElement('button');
  const status = address.nextElementSibling;
  const email = address.textContent.trim();
  button.type = 'button';
  button.className = 'address';
  button.textContent = email;
  button.setAttribute('aria-label', 'Kopiér mailadresse ' + email);
  address.replaceWith(button);
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(email);
      status.classList.add('success');
      status.textContent = 'Mailadressen er kopieret';
    } catch {
      status.classList.remove('success');
      const range = document.createRange();
      range.selectNodeContents(button);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Kopiér manuelt';
    }
    timer = setTimeout(() => {
      status.textContent = '';
      status.classList.remove('success');
    }, status.classList.contains('success') ? 1600 : 3000);
  });
});
