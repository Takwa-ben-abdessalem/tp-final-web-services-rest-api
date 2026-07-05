const assert = require('node:assert/strict');
const test = require('node:test');
const { NotFoundException } = require('@nestjs/common');
const { TasksService } = require('../dist/tasks/tasks.service');

test('TasksService supports the complete task lifecycle', () => {
  const service = new TasksService();

  assert.equal(service.findAll().length, 1);
  assert.equal(service.findByTitle('comprendre rest').id, 1);

  const created = service.create({
    title: 'Tester NestJS',
    startedAt: '2026-07-05T10:00:00.000Z',
    isCompleted: false,
  });

  assert.equal(created.id, 2);
  assert.ok(created.startedAt instanceof Date);

  const updated = service.update(created.id, { isCompleted: true });
  assert.equal(updated.isCompleted, true);

  service.remove(created.id);
  assert.equal(service.findAll().length, 1);
});

test('TasksService returns 404 errors for unknown tasks', () => {
  const service = new TasksService();

  assert.throws(() => service.findByTitle('inconnue'), NotFoundException);
  assert.throws(() => service.update(999, {}), NotFoundException);
  assert.throws(() => service.remove(999), NotFoundException);
});
