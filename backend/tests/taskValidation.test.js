import test from 'node:test';
import assert from 'node:assert/strict';
import { validateTaskInput } from '../src/utils/taskValidation.js';

test('accepts a valid task', () => {
  assert.deepEqual(validateTaskInput({
    title: 'Study React', description: 'Practice components',
    priority: 'High', status: 'Pending', dueDate: '2026-12-20'
  }), []);
});

test('rejects an empty title', () => {
  assert.ok(validateTaskInput({ title: '   ' }).includes('Title is required.'));
});

test('rejects an unsupported priority', () => {
  assert.ok(validateTaskInput({ title: 'Task', priority: 'Urgent' }).some(e => e.includes('Priority')));
});

test('rejects an unsupported status', () => {
  assert.ok(validateTaskInput({ title: 'Task', status: 'Started' }).some(e => e.includes('Status')));
});

test('allows partial update without a title', () => {
  assert.deepEqual(validateTaskInput({ status: 'Completed' }, { partial: true }), []);
});

test('rejects a description longer than 1000 characters', () => {
  assert.ok(validateTaskInput({ title: 'Task', description: 'x'.repeat(1001) }).some(e => e.includes('Description')));
});
