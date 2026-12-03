import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeLaunchDetail } from '../src/api/launchLibrary.js';

test('відсутні поля деталей замінюються заглушками', () => {
  const d = normalizeLaunchDetail({ id: 'x', name: 'Test' });
  assert.equal(d.status, 'Невідомо');
  assert.equal(d.rocket, '—');
  assert.equal(d.description, 'Опис місії відсутній');
  assert.ok(Number.isNaN(d.netTs));
  assert.equal(d.image, null);
});

test('зображення береться з рядка або з об’єкта image_url', () => {
  assert.equal(normalizeLaunchDetail({ image: 'https://a/b.jpg' }).image, 'https://a/b.jpg');
  assert.equal(normalizeLaunchDetail({ image: { image_url: 'https://a/c.jpg' } }).image, 'https://a/c.jpg');
});