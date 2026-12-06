import test from 'node:test';
import assert from 'node:assert/strict';
import { allocateLimitedResource, descriptiveOverlap, favorableRange, illustrativeResponse, webImpact } from './ecology.ts';
import { foodWebEdges, foodWebNodes } from '../data/foodWeb.ts';

test('illustrative response remains between 0 and 100', () => {
  for (const value of [-100, 0, 20, 40, 100]) {
    const score = illustrativeResponse(value, 20, 10);
    assert.ok(score >= 0 && score <= 100);
  }
  assert.equal(illustrativeResponse(20, 20, 10), 100);
});

test('resource allocation never exceeds available supply', () => {
  const result = allocateLimitedResource(100, [
    { speciesId: 'I', demand: 70 },
    { speciesId: 'II', demand: 60 },
  ]);
  const total = result.reduce((sum, item) => sum + item.allocated, 0);
  assert.ok(total <= 100.000001);
  assert.ok(result.every((item) => item.unmet >= 0));
});

test('zero supply produces zero allocation', () => {
  const result = allocateLimitedResource(0, [{ speciesId: 'I', demand: 10 }]);
  assert.equal(result[0].allocated, 0);
  assert.equal(result[0].unmet, 10);
});

test('descriptive overlap is normalized and bounded', () => {
  assert.ok(descriptiveOverlap([10, 20], [20, 10]) >= 0);
  assert.ok(descriptiveOverlap([10, 20], [20, 10]) <= 1);
  assert.equal(descriptiveOverlap([1, 2], [1]), 0);
});

test('favorable range only keeps grid values reaching half of the illustrative curve', () => {
  const range = favorableRange(20, 10, 0, 40, 5);
  assert.ok(range);
  assert.equal(range.min, 15);
  assert.equal(range.max, 25);
  for (let value = 0; value <= 40; value += 5) {
    const inside: boolean = value >= range.min && value <= range.max;
    assert.equal(inside, illustrativeResponse(value, 20, 10) >= 50, `value ${value}`);
  }
  assert.equal(favorableRange(20, 0, 0, 40, 5), null);
  assert.equal(favorableRange(20, 10, 40, 0, 5), null);
});

test('food-web reasoning separates direct, indirect and control scenarios', () => {
  const control = webImpact(foodWebNodes, foodWebEdges, 'frog', 0);
  assert.ok(control.every((item) => item.direction === 'none'));

  const result = webImpact(foodWebNodes, foodWebEdges, 'frog', 60);
  const byId = new Map(result.map((item) => [item.nodeId, item]));
  assert.equal(byId.get('frog')?.direction, 'down');
  assert.equal(byId.get('grasshopper')?.direction, 'up');
  assert.equal(byId.get('snake')?.direction, 'down');
  assert.equal(byId.get('hawk')?.direction, 'uncertain');
  assert.equal(byId.get('grass')?.direction, 'uncertain');
  assert.ok(result.every((item) => item.reason.length > 0));

  const unknown = webImpact(foodWebNodes, foodWebEdges, 'missing', 60);
  assert.ok(unknown.every((item) => item.direction === 'none'));
});
