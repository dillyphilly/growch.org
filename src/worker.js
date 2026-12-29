// Handles the contact form. Everything else is served from public/.
// CONTACT_TO is a secret set in the Cloudflare dashboard, so no personal
// address is stored in this repo. It must be a verified Email Routing destination.
const FROM = 'form@growch.org';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/contact') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });

    const wantsJson = request.headers.get('Accept')?.includes('application/json');
    const reply = (status, message) =>
      wantsJson
        ? Response.json({ message }, { status })
        : new Response(message, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

    const origin = request.headers.get('Origin');
    if (origin && origin !== url.origin) return reply(403, 'Forbidden');
    if (Number(request.headers.get('Content-Length')) > 20000) return reply(413, 'Too long');

    let form;
    try {
      form = await request.formData();
    } catch {
      return reply(400, 'Bad request');
    }
    const field = (key) => String(form.get(key) ?? '').trim();

    // Hidden field that people never see; bots tend to fill it in.
    if (field('website')) return reply(200, 'Thanks!');

    const name = field('name').replace(/\s+/g, ' ');
    const email = field('email');
    const message = field('message');
    if (!name || name.length > 100 || !message || message.length > 4000 ||
        email.length > 200 || !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(email)) {
      return reply(400, 'Please fill in your name, a valid email and a message.');
    }

    try {
      await env.EMAIL.send({
        from: { email: FROM, name: 'growch.org form' },
        to: env.CONTACT_TO,
        replyTo: email,
        subject: `growch.org message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
      });
    } catch (error) {
      console.error('contact form send failed', error.code, error.message);
      return reply(502, 'The message did not send.');
    }
    return reply(200, "Got it. We'll be in touch.");
  },
};
