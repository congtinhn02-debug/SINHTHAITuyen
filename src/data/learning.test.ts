import test from 'node:test';
import assert from 'node:assert/strict';
import { learningSteps } from './learning.ts';
import { modules } from './modules.ts';

test('Module A has three consolidated learning units and each has a guided sequence', () => {
  const moduleA = modules.find((item) => item.id === 'A');
  assert.ok(moduleA);
  assert.deepEqual(moduleA.units.map((unit) => unit.id), ['A01','A02','A03']);
  for (const unit of moduleA.units) {
    const steps = learningSteps[unit.id];
    assert.ok(steps && steps.length >= 3, `${unit.id} needs at least three learning steps`);
    for (const step of steps) {
      assert.ok(step.prompt.trim().length > 0);
      assert.ok(step.hint.trim().length > 0);
      assert.ok(step.knowledge.trim().length > 0);
    }
  }
});

test('Modules B, C and D have concise guided lessons ready for students', () => {
  assert.deepEqual(modules.map((item) => item.id), ['A','B','C','D']);
  for (const id of ['B','C','D']) {
    const module = modules.find((item) => item.id === id);
    assert.ok(module);
    assert.ok(module.units.length > 0);
    assert.equal(module.status, 'available');
    for (const unit of module.units) {
      const steps = learningSteps[unit.id];
      assert.ok(unit.status === 'available', `${unit.id} should be available`);
      assert.ok(steps && steps.length >= 3, `${unit.id} needs a guided sequence`);
      for (const step of steps) {
        assert.ok(step.prompt.trim().length > 0);
        assert.ok(step.hint.trim().length > 0);
        assert.ok(step.knowledge.trim().length > 0);
      }
    }
  }
});

test('Ecology concepts in Modules B-D preserve key distinctions', () => {
  const all = Object.values(learningSteps).flat().map((step) => `${step.prompt} ${step.knowledge}`.toLowerCase());
  assert.ok(all.some((item) => item.includes('không tuần hoàn như vật chất')),
    'Energy transfer must be distinguished from matter cycling');
  assert.ok(all.some((item) => item.includes('chưa đủ để kết luận có cạnh tranh')),
    'Shared habitat alone must not be treated as proof of competition');
  assert.ok(all.some((item) => item.includes('giả thuyết định tính')),
    'Food-web scenario outcomes must be framed as qualitative hypotheses');
  assert.ok(all.some((item) => item.includes('không phải mọi loài đều có cùng kiểu rễ')),
    'Mangrove adaptations must not be generalized to every species');
});
