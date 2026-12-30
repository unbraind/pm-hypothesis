import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { activateExtensionForTest, decodeToon } from '@unbrained/pm-cli/sdk/testing';
import type { CommandHandlerContext } from '@unbrained/pm-cli/sdk/authoring';
import hypothesis, { observe, open, show } from '../index.ts';
import { runCommand, prediction } from '../src/commands.ts';
import { durable, emptyTracker, environment, extension, incident } from './helpers.ts';

/** Invoke the real host with no git executable and fenced ancestor discovery. */
function cli(root: string, workspace: string, args: string[]) { return spawnSync(process.execPath, [join(import.meta.dirname, '../node_modules/.bin/pm'), 'hypothesis', ...args], { cwd: root, encoding: 'utf8', env: environment(root, workspace) }); }

test('native gitless host: seven commands, TOON/JSON, repeated predictions, withdrawal and bounded resumes', async t => {
  const f = await incident(t); await extension(f.workspace);
  const activation = await activateExtensionForTest(hypothesis, { capabilities: ['commands', 'schema', 'renderers'] }); assert.equal(activation.failed.length, 0);
  const help = cli(f.root, f.workspace, ['--help']); assert.equal(help.status, 0, help.stderr);
  for (const command of ['open', 'add', 'observe', 'matrix', 'next', 'resume', 'conclude']) assert.ok(help.stdout.includes(command));
  const opened = cli(f.root, f.workspace, ['open', 'Native incident', '--json']); assert.equal(opened.status, 0, opened.stderr);
  const id = (JSON.parse(opened.stdout) as { investigation: string }).investigation;
  const added = cli(f.root, f.workspace, ['add', id, 'Native cause', '--predict', 'a=b', '--predict', 'c=d', '--json']); assert.equal(added.status, 0, added.stderr);
  const cause = (JSON.parse(added.stdout) as { hypothesis: string }).hypothesis;
  const observed = cli(f.root, f.workspace, ['observe', id, 'a', 'b', '--how', 'public log', '--evidence', 'ev:fixture', '--when', '2026-10-25T00:00:00Z', '--operation', 'host-op', '--json']); assert.equal(observed.status, 0, observed.stderr);
  const observation = (JSON.parse(observed.stdout) as { observation: string }).observation;
  for (const format of [[], ['--json']]) for (const command of ['matrix', 'resume']) {
    const result = cli(f.root, f.workspace, [command, id, '--budget', '1500', ...format]); assert.equal(result.status, 0, result.stderr);
    const value = (format.length === 0 ? decodeToon(result.stdout) : JSON.parse(result.stdout)) as { receipt: { sourceComplete: boolean } };
    assert.equal(value.receipt.sourceComplete, true); assert.ok(Math.ceil(Buffer.byteLength(result.stdout) / 4) <= 1500);
  }
  assert.equal(cli(f.root, f.workspace, ['next', id]).status, 0);
  assert.equal(cli(f.root, f.workspace, ['observe', id, '--withdraw', observation]).status, 0);
  const concluded = cli(f.root, f.workspace, ['conclude', id, '--cause', cause, '--reason', 'Explicit choice']); assert.equal(concluded.status, 0, concluded.stderr);
  assert.equal(cli(f.root, f.workspace, ['observe', id, 'a', 'z', '--disputed']).status, 0);
  const refused = cli(f.root, f.workspace, ['observe', id, 'a', 'z', '--expected-revision', '0']); assert.equal(refused.status, 3); assert.match(refused.stderr, /Remedy:/); assert.ok(!refused.stderr.includes(f.root));
});

test('in-process host dispatch validates flags and gives typed safe remedies', async t => {
  const f = await incident(t);
  const ctx = { command: 'hypothesis matrix', pm_root: f.workspace, args: [f.investigation], options: {}, global: { author: 'fixture' } } as CommandHandlerContext;
  for (const command of ['matrix', 'next', 'resume']) await runCommand(command, ctx);
  await runCommand('open', { ...ctx, args: ['Attached'], options: { item: f.investigation } });
  await runCommand('add', { ...ctx, args: [f.investigation, 'SDK dispatch'], options: { predict: 'new=value', operation: 'test-op' } });
  await runCommand('observe', { ...ctx, args: [f.investigation, 'new', 'value'] });
  await assert.rejects(runCommand('conclude', { ...ctx, options: { cause: f.b, reason: 'needs acknowledgment', acceptViable: f.a } }), { exitCode: 2 });
  await assert.rejects(runCommand('unknown', ctx), { exitCode: 2 });
  await assert.rejects(runCommand('matrix', { ...ctx, args: ['absent'] }), { exitCode: 2 });
  await assert.rejects(runCommand('open', { ...ctx, args: [] }), { exitCode: 2 });
  await assert.rejects(runCommand('matrix', { ...ctx, options: { expectedRevision: -1 } }), { exitCode: 2 });
  assert.deepEqual(prediction('a=b=c'), { observation: 'a', value: 'b=c' });
  for (const value of ['a', '=a', 'a=']) assert.throws(() => prediction(value));
});

test('real active host marks optional evidence availability without a package dependency', async t => {
  const f = await incident(t); await extension(f.workspace);
  const dir = join(f.workspace, 'extensions', 'pm-evidence'); await mkdir(dir, { recursive: true });
  await writeFile(join(dir, 'manifest.json'), JSON.stringify({ name: 'pm-evidence', version: '1.0.0', entry: 'entry.js', capabilities: ['commands'] }));
  await writeFile(join(dir, 'entry.js'), `export default { activate(api) { api.registerCommand({ name: 'evidence show', description: 'Synthetic citation host', run() { return {}; } }); } };\n`);
  const result = cli(f.root, f.workspace, ['observe', f.investigation, 'source', 'checked', '--evidence', 'ev:synthetic', '--json']);
  assert.equal(result.status, 0, result.stderr); assert.equal((JSON.parse(result.stdout) as { evidenceStatus: string }).evidenceStatus, 'host-available');
});

test('opening an investigation refuses a closed or custom terminal target before writing', async t => {
  const f = await emptyTracker(t);
  await f.client.schemaAddStatus('archived', { role: ['terminal'] });
  const closed = 'hyp-closed';
  await f.client.create({ id: closed, type: 'Issue', title: 'Closed investigation', createMode: 'progressive' });
  await f.client.close(closed, 'Already resolved');
  const archived = 'hyp-archived';
  await f.client.create({ id: archived, type: 'Issue', title: 'Archived investigation', status: 'archived', createMode: 'progressive' });
  const before = await durable(f.workspace);
  for (const id of [closed, archived]) {
    await assert.rejects(open('Attach investigation', { ...f.options, item: id }), { code: 'invalid', remedy: 'Reopen the item or choose an active Question or Issue' });
    assert.deepEqual(await durable(f.workspace), before);
  }
  await f.client.schemaAddStatus('validation', { role: ['active'] });
  const active = 'hyp-active';
  await f.client.create({ id: active, type: 'Issue', title: 'Décision "à revoir" 🧪', status: 'validation', createMode: 'progressive' });
  assert.equal((await open('Attach investigation', { ...f.options, item: active })).investigation, active);
  await f.client.close(active, 'Investigation completed');
  assert.equal((await show(active, f.options)).investigation, active);
});

test('missing investigation commands distinguish unknown and deleted targets', async t => {
  const f = await emptyTracker(t);
  const deleted = 'hyp-deleted';
  await f.client.create({ id: deleted, type: 'Issue', title: 'Removed investigation', createMode: 'progressive' });
  await f.client.delete(deleted);
  for (const [id, message] of [['absent', 'not found'], [deleted, 'deleted']]) {
    const ctx = { pm_root: f.workspace, global: { author: 'fixture' } } as CommandHandlerContext;
    const remedy = new RegExp(`Investigation item was ${message}.*Run pm list or pm search`);
    await assert.rejects(runCommand('show', { ...ctx, args: [id], options: {} }), remedy);
    await assert.rejects(runCommand('open', { ...ctx, args: ['Attach'], options: { item: id } }), remedy);
  }
  const damaged = 'hyp-damaged';
  await f.client.schemaAddField('hypothesis_record', { type: 'number' });
  const create = { id: damaged, type: 'Issue', title: 'Damaged investigation', createMode: 'progressive' as const, hypothesisRecord: 42 };
  await f.client.create(create);
  const document = join(f.workspace, 'issues', `${damaged}.toon`);
  await writeFile(document, (await readFile(document, 'utf8')).replace('hypothesis_record: 42', 'hypothesis_record: "bad type"'));
  await assert.rejects(show(damaged, f.options), { code: 'schema' });

  const unavailable = join(f.root, 'file');
  await writeFile(unavailable, 'Not a directory');
  const broken = { command: 'hypothesis open', pm_root: unavailable, args: ['Attach'], options: { item: 'absent' }, global: { author: 'fixture' } } as CommandHandlerContext;
  await assert.rejects(open('Attach', { ...f.options, workspace: unavailable, item: 'absent' }), { code: 'sdk', message: 'Investigation SDK operation failed' });
  await assert.rejects(runCommand('open', broken), /hypothesis sdk: Investigation SDK operation failed/);
});

test('stdio MCP opens investigations and reads past deleted sources', async t => {
  const f = await incident(t); await extension(f.workspace);
  const fact = await observe(f.investigation, 'install', 'passed', f.options);
  await f.client.delete(fact.observation);
  const requests = [
    { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'first-use', version: '1' } } },
    { jsonrpc: '2.0', method: 'notifications/initialized' },
    { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: 'pm_run', arguments: { path: f.workspace, action: 'hypothesis show', args: [f.investigation] } } },
    { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'pm_run', arguments: { path: f.workspace, action: 'hypothesis open', args: ['MCP investigation'] } } },
  ];
  const result = spawnSync(process.execPath, [join(import.meta.dirname, '../node_modules/.bin/pm-mcp')], {
    cwd: f.root, env: { ...environment(f.root, f.workspace), PM_MCP_PROFILE: 'full' },
    input: requests.map(line => JSON.stringify(line) + '\n').join(''), encoding: 'utf8', timeout: 15_000,
  });
  assert.equal(result.status, 0, result.stderr);
  const responses = result.stdout.trim().split('\n').map(line => JSON.parse(line) as {
    id: number;
    result?: { structuredContent?: { error?: string; result?: { investigation: string; sourceIssues?: { id: string }[] } } };
  });
  const read = responses.find(entry => entry.id === 2)?.result?.structuredContent;
  const opened = responses.find(entry => entry.id === 3)?.result?.structuredContent;
  assert.equal(read?.error, undefined);
  assert.equal(read?.result?.sourceIssues?.[0]?.id, fact.observation);
  assert.equal(opened?.error, undefined);
  assert.match(opened?.result?.investigation ?? '', /^hyp-inv-/);
});
