import { expect, spyOn, test } from 'bun:test';
import nodemailer from 'nodemailer';
import { sendWelcomeEmail } from '../../api/email-signup.js';

test('welcome email uses the plain Amazon India link without an Associates tag', async () => {
  const keys = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS'];
  const previous = Object.fromEntries(keys.map(key => [key, process.env[key]]));
  Object.assign(process.env, {
    SMTP_HOST: 'smtp.example.com', SMTP_PORT: '465',
    SMTP_USER: 'test-only', SMTP_PASS: 'test-only',
  });
  let email;
  const transport = spyOn(nodemailer, 'createTransport').mockReturnValue({
    sendMail: async message => { email = message; },
  });
  try {
    expect(await sendWelcomeEmail('reader@example.com')).toBe(true);
    const links = email.text.match(/https:\/\/www\.amazon\.in\/\S+/g);
    expect(links).toEqual(['https://www.amazon.in/dp/9358984015']);
    expect(new URL(links[0]).searchParams.has('tag')).toBe(false);
    expect(email.text).not.toContain('tag=');
  } finally {
    transport.mockRestore();
    for (const key of keys) {
      if (previous[key] === undefined) delete process.env[key];
      else process.env[key] = previous[key];
    }
  }
});