import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalize, matches, readingTime } from '../src/lib/text.ts';

test('bỏ dấu tiếng Việt, kể cả đ và Đ', () => {
  assert.equal(normalize('  Sống  CHẬM '), 'song cham');
  assert.equal(normalize('Đi & đứng'), 'di & dung');
});
test('gõ có dấu hoặc không dấu đều khớp', () => {
  const h = normalize('Mười phút uống trà trước khi mở điện thoại');
  assert.ok(matches(h, 'uong tra'));
  assert.ok(matches(h, 'Điện Thoại'));
  assert.ok(matches(h, 'trà mười'));
  assert.ok(!matches(h, 'cà phê'));
  assert.ok(matches(h, ''));
});
test('thời gian đọc tối thiểu 1 phút', () => {
  assert.equal(readingTime('vài chữ'), 1);
  assert.equal(readingTime('từ '.repeat(600)), 3);
});
