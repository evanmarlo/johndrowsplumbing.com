// Keep the footer year current.
document.querySelectorAll('.year').forEach((el) => {
  el.textContent = new Date().getFullYear();
});

// Contact form: submit to Web3Forms in the background so visitors stay on the page.
// Without JavaScript the form still posts normally to Web3Forms.
const form = document.getElementById('contact-form');
if (form) {
  const status = document.getElementById('form-status');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    button.disabled = true;
    status.className = 'status';
    status.textContent = 'Sending…';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        form.reset();
        status.className = 'status ok';
        status.textContent = "Thanks! Your message was sent. I'll get back to you soon.";
      } else {
        throw new Error(data.message || 'Request failed');
      }
    } catch (err) {
      status.className = 'status err';
      status.textContent = 'Sorry, your message could not be sent. Please try again in a moment.';
    } finally {
      button.disabled = false;
    }
  });
}
