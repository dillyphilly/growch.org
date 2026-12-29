const form = document.querySelector('#contact form');
const status = form.querySelector('.status');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = 'Sending…';
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams(new FormData(form)),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    status.textContent = "Got it. We'll be in touch.";
  } catch {
    status.textContent = "That didn't send. Please try again, or email hello@growch.org.";
  } finally {
    button.disabled = false;
  }
});
