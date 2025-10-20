// current time display 
document.addEventListener('DOMContentLoaded', () => {
    // time display
    const timeElement = document.querySelector('[data-testid="test-user-time"]');
    if (timeElement) {
        timeElement.textContent = Date.now();
        setInterval(() => { timeElement.textContent = Date.now(); }, 1000);
    }

    // current time display ends here

    // form handling
    const form = document.getElementById('contact-form');
    if (!form) return;

    const name = document.getElementById('fullname');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const subjectError = document.getElementById('subject-error');
    const messageError = document.getElementById('message-error');
    const successEl = document.getElementById('form-success');

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const hideAll = () => {
        [nameError, emailError, subjectError, messageError].forEach(e => { if (e) e.style.display = 'none'; });
        if (successEl) successEl.textContent = '';
    };
    hideAll();

    form.addEventListener('submit', (ev) => {
        ev.preventDefault();
        hideAll();

        let hasError = false;

        if (!name || !name.value.trim()) { if (nameError) nameError.style.display = 'block'; hasError = true; }
        if (!email || !emailPattern.test(email.value.trim())) { if (emailError) emailError.style.display = 'block'; hasError = true; }
        if (!subject || !subject.value.trim()) { if (subjectError) subjectError.style.display = 'block'; hasError = true; }
        if (!message || message.value.trim().length < 10) {
            if (messageError) { messageError.textContent = 'Message must be at least 10 characters'; messageError.style.display = 'block'; }
            hasError = true;
        }

        if (!hasError) {
            if (successEl) successEl.textContent = 'Message sent successfully!';
            form.reset();
        }
    });
});
// contact form handling ends here