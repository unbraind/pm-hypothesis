import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EXIT_CODE, mutateItem, PmCliError, readSettings } from '@unbrained/pm-cli/sdk';
import { open } from '../index.ts';
import { rethrowHypothesisRegistrationError, Store } from '../src/store.ts';
import { durable, emptyTracker, hostGuardsReadability } from './helpers.ts';

test('bootstrap maps a real host refusal and leaves existing native data readable', async t => {
  const f = await emptyTracker(t);
  const store = new Store(f.options);
  await store.register();
  await f.client.schemaRemoveField('hypothesis_record');
  const id = 'hyp-legacy-record';
  await f.client.create({ id, type: 'Task', title: 'Legacy native record' });
  const legacy = { toString: 'stored legacy value' };
  await mutateItem({ pmRoot: f.workspace, settings: await readSettings(f.workspace), id, op: 'update', author: 'fixture', mutate: document => {
    document.metadata.hypothesis_record = legacy;
    return { changedFields: ['hypothesis_record'] };
  } });
  assert.deepEqual((await f.client.get(id, { full: true })).item.hypothesis_record, legacy);
  if (hostGuardsReadability) {
    const before = await durable(f.workspace);
    await assert.rejects(open('Refused bootstrap', f.options), { name: 'HypothesisError', code: 'schema', remedy: `Correct hypothesis_record on ${id}, then retry registration` });
    assert.deepEqual(await durable(f.workspace), before);
  } else {
    await store.register();
    assert.equal((await f.client.schemaListFields()).fields.find(field => field.key === 'hypothesis_record')?.type, 'string');
  }
});

test('schema mapper preserves unrelated failures and names complete or bounded host samples', () => {
  for (const error of [null, new Error('SDK unavailable'), new PmCliError('Bad argument', 2), new PmCliError('Another conflict', EXIT_CODE.CONFLICT)]) {
    assert.throws(() => rethrowHypothesisRegistrationError(error), actual => actual === error);
  }
  const refusal = 'was not registered: as defined it would leave';
  const guidance = 'Change or set those values first, then register the field.';
  const complete = new PmCliError(`Field "hypothesis_record" ${refusal} 1 item(s) unreadable: first-item (hypothesis_record must be a number). ${guidance}`, EXIT_CODE.CONFLICT);
  assert.throws(() => rethrowHypothesisRegistrationError(complete), { code: 'schema', remedy: 'Correct hypothesis_record on first-item, then retry registration' });
  const bounded = new PmCliError(`Field "hypothesis_state" ${refusal} 3 item(s) unreadable: first-item (Cannot convert object to primitive value), second-item (Cannot convert object to primitive value) and 1 more. ${guidance}`, EXIT_CODE.CONFLICT);
  assert.throws(() => rethrowHypothesisRegistrationError(bounded), { code: 'schema', remedy: 'Correct hypothesis_state on first-item, second-item (and 1 more), then retry registration' });
});
