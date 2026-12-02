import test from 'node:test';
import assert from 'node:assert/strict';
import { createReport, parseReports, setStatus } from './data.js';

const input = {
  problem: 'Students wait too long for lab equipment',
  people: 'First-year lab groups',
  outcome: 'Groups start experiments on time',
  assumption: 'A booking list will reduce idle time',
  nextAction: 'Ask three groups when delays happen'
};

test('creates a report with a stable ID and open status', () => {
  const report = createReport(input, 123);
  assert.equal(report.id, '123');
  assert.equal(report.status, 'open');
  assert.equal(report.problem, input.problem);
});

test('requires a problem and outcome', () => {
  assert.throws(() => createReport({ ...input, problem: ' ' }, 1));
  assert.throws(() => createReport({ ...input, outcome: '' }, 1));
});

test('parses only valid report arrays', () => {
  assert.deepEqual(parseReports('{bad'), []);
  assert.deepEqual(parseReports('{}'), []);
  const report = createReport(input, 123);
  assert.deepEqual(parseReports(JSON.stringify([report])), [report]);
});

test('changes a report status without changing its ID', () => {
  const report = createReport(input, 123);
  assert.deepEqual(setStatus([report], '123', 'testing'), [{ ...report, status: 'testing' }]);
  assert.deepEqual(setStatus([report], 'missing', 'testing'), [report]);
  assert.throws(() => setStatus([report], '123', 'unknown'));
});

