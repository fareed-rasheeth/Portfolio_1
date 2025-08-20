const toggle = document.querySelector('.nav__toggle');
const menu = document.getElementById('nav-menu');
if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}


const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

  
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

 
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

  
    [nameError, emailError, subjectError, messageError].forEach(el => el.textContent = '');

    let ok = true;
    if (!name.value.trim()) { nameError.textContent = 'Please enter your name.'; ok = false; }
    if (!email.value.trim()) {
      emailError.textContent = 'Please enter your email.';
      ok = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
      emailError.textContent = 'Please enter a valid email.';
      ok = false;
    }
    if (!subject.value.trim()) { subjectError.textContent = 'Please add a subject.'; ok = false; }
    if (!message.value.trim()) { messageError.textContent = 'Please write a message.'; ok = false; }

    if (!ok) return;

  
    try {
      const existing = JSON.parse(localStorage.getItem('messages') || '[]');
      existing.push({
        at: new Date().toISOString(),
        name: name.value.trim(),
        email: email.value.trim(),
        subject: subject.value.trim(),
        message: message.value.trim()
      });
      localStorage.setItem('messages', JSON.stringify(existing));
    } catch (_) {
   
    }


    const success = document.getElementById('formSuccess');
    if (success) success.hidden = false;

    form.reset();
    name.focus();
  });
}
