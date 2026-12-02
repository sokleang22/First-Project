/* Demo contact form: validates and shows a success message. Nothing is sent. */
(function () {
  const f = document.getElementById('cform'), ok = document.getElementById('ok');
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address, like name@example.com.',
    subject: v => v.trim().length >= 3 || 'Enter a subject.',
    message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
  };
  function check(el) {
    const r = rules[el.name](el.value), bad = r !== true;
    el.classList.toggle('bad', bad); el.nextElementSibling.textContent = bad ? r : ''; return !bad;
  }
  f.querySelectorAll('input,textarea').forEach(el => el.addEventListener('blur', () => check(el)));
  f.addEventListener('submit', e => {
    e.preventDefault(); ok.hidden = true;
    const all = [...f.querySelectorAll('input,textarea')].map(check);
    if (all.includes(false)) return f.querySelector('.bad').focus();
    ok.textContent = `Thank you, ${f.name.value.trim().split(' ')[0]}! (Demo only: your message was not sent.)`;
    ok.hidden = false; f.reset();
  });
})();
