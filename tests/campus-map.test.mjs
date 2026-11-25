import test from 'node:test';
import assert from 'node:assert/strict';
import { campusPillars, campusAreas, nodePosition, relatedAreas, spokePath } from '../src/lib/campus-map.mjs';

test('six pillars cover ten nodes and start a workflow in their own pillar', () => {
  assert.equal(campusPillars.length, 6);
  assert.equal(campusAreas.length, 10);
  assert.equal(new Set(campusAreas.map(area => area.id)).size, 10);
  for (const pillar of campusPillars) {
    assert.equal(campusAreas.find(area => area.id === pillar.defaultArea)?.pillar, pillar.id);
  }
  for (const area of campusAreas) assert.ok(campusPillars.some(pillar => pillar.id === area.pillar));
});

test('every workflow has two to four distinct valid outputs', () => {
  for (const area of campusAreas) {
    const outputs = relatedAreas(area.id);
    assert.ok(outputs.length >= 2 && outputs.length <= 4, area.id);
    assert.equal(new Set(outputs).size, outputs.length);
    assert.ok(!outputs.includes(area.id));
    assert.ok(outputs.every(id => campusAreas.some(item => item.id === id)));
    assert.equal(area.steps.length, 3);
  }
  assert.deepEqual(relatedAreas('finance'), ['admissions', 'examinations', 'student-success', 'governance']);
  assert.deepEqual(relatedAreas('career-placements'), ['academics', 'faculty', 'student-success']);
});

test('ten nodes have equal radius and 36-degree spacing; every path meets Clocktos', () => {
  const positions = campusAreas.map((_, index) => nodePosition(index));
  positions.forEach((point, index) => {
    assert.ok(Math.abs(Math.hypot(point.x - 400, point.y - 400) - 280) < .0001);
    const next = positions[(index + 1) % 10];
    const angle = Math.acos(((point.x - 400) * (next.x - 400) + (point.y - 400) * (next.y - 400)) / 280 ** 2);
    assert.ok(Math.abs(angle - Math.PI / 5) < .0001);
    assert.ok(spokePath(index, true).endsWith('L 400 400'));
    assert.ok(spokePath(index).startsWith('M 400 400 L '));
  });
});
