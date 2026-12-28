// Keep the address selectable even without JavaScript.
document.querySelectorAll('.email .address').forEach(address => {
  const button = document.createElement('button');
  const status = address.nextElementSibling;
  const email = address.textContent.trim();
  button.type = 'button';
  button.className = 'address';
  button.textContent = email;
  button.title = 'Kopiér mailadresse';
  button.setAttribute('aria-label', 'Kopiér mailadresse ' + email);
  address.replaceWith(button);
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = 'Kopieret';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(button);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Kopiér manuelt';
    }
    timer = setTimeout(() => { status.textContent = ''; }, 2500);
  });
});
