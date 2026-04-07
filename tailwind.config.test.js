import test from 'node:test';
import assert from 'node:assert';
import config from './tailwind.config.js';

test('Tailwind Configuration Validation', async (t) => {
  await t.test('should have a valid content array', () => {
    assert.ok(Array.isArray(config.content), 'content should be an array');
    assert.ok(config.content.length > 0, 'content should not be empty');
  });

  await t.test('should have theme extensions', () => {
    assert.ok(config.theme, 'theme should be defined');
    assert.ok(config.theme.extend, 'theme.extend should be defined');
  });

  await t.test('should have required font families', () => {
    const { fontFamily } = config.theme.extend;
    assert.ok(fontFamily, 'fontFamily should be defined');
    assert.ok(fontFamily.primary, 'primary font family should be defined');
    assert.ok(fontFamily.secondary, 'secondary font family should be defined');
  });

  await t.test('should have required colors', () => {
    const { colors } = config.theme.extend;
    assert.ok(colors, 'colors should be defined');
    assert.strictEqual(colors.primary, '#f91101', 'primary color should be correct');
    assert.strictEqual(colors.secondary, '#000000', 'secondary color should be correct');
    assert.ok(colors.gray, 'gray color palette should be defined');
    assert.strictEqual(colors.gray[500], '#6b7280', 'gray-500 should be correct');
  });

  await t.test('should have animation and keyframes', () => {
    assert.ok(config.theme.extend.animation, 'animation should be defined');
    assert.ok(config.theme.extend.keyframes, 'keyframes should be defined');
    assert.ok(config.theme.extend.animation['fade-in'], 'fade-in animation should be defined');
    assert.ok(config.theme.extend.keyframes.fadeIn, 'fadeIn keyframes should be defined');
  });
});
