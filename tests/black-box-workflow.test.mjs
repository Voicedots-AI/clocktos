import test from 'node:test';
import assert from 'node:assert/strict';
import { blackBoxScenarios, blackBoxPaths } from '../src/lib/black-box-workflow.mjs';

const inputs = Array.from({ length: 4 }, (_, i) => ({ x: 30, y: 50 + i * 60, width: 200, height: 48 }));
test('all four branches start at their own input and enter the same controller port', () => {
  const controller = { x: 330, y: 60, width: 184, height: 240 };
  const output = { x: 610, y: 30, width: 300, height: 320 };
  const paths = blackBoxPaths(inputs, controller, output, 950, false);
  assert.equal(new Set(paths.branches).size, 4);
  paths.branches.forEach((path, i) => {
    assert.ok(path.startsWith(`M 230 ${inputs[i].y + 24} `));
    assert.ok(path.endsWith('330 180'));
    assert.ok(!path.includes('NaN'));
  });
  assert.equal(paths.outgoing, 'M 514 180 H 610');
});

test('stacked branches route through a side gutter to the top of the controller', () => {
  const paths = blackBoxPaths(inputs, { x: 100, y: 400, width: 184, height: 240 }, { x: 30, y: 730, width: 324, height: 350 }, 384, true);
  paths.branches.forEach(path => {
    assert.ok(path.includes('H 368 V 384 H 192 V 400'));
  });
  assert.equal(paths.outgoing, 'M 192 640 V 730');
});

test('four scenarios demonstrate distinct features and actionable outputs', () => {
  assert.equal(blackBoxScenarios.length, 4);
  assert.equal(new Set(blackBoxScenarios.map(item => item.kind)).size, 4);
  assert.equal(new Set(blackBoxScenarios.map(item => item.title)).size, 4);
  for (const item of blackBoxScenarios) {
    assert.ok(item.input && item.rule && item.feature && item.detail);
    assert.ok(item.facts.length > 0);
  }
  assert.equal(blackBoxScenarios[2].kind, 'task');
  assert.deepEqual(blackBoxScenarios[2].facts[0], ['Assigned to', 'Accounts team']);
  assert.equal(blackBoxScenarios[3].checklist.length, 3);
});
