import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('AiSensy tracking stays in index.html while the chat prompt switch is present', () => {
  const html = read('../../index.html');
  expect(html).toContain('src="/aisensyChatWidget.js"');
  expect(html).toContain("Aisensy.init('SIG-CVuZ8LJtQT')");
  expect(html).toContain('https://d1fviw7lxswn81.cloudfront.net/system/aisensy.min.js');
});

test('chat prompt switch is off and documents how to turn it back on', () => {
  const source = read('../../public/aisensyChatWidget.js');
  expect(source).toContain('var ENABLED = false;');
  expect(source).toContain('Set ENABLED to true');
  expect(source).toContain("document.getElementById(IDS[i])");
  expect(source).toContain("'df-btn-cont'");
});
