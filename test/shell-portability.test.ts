import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

/** Run the actual tests through Node, with no shell or test-runner context inherited on PATH. */
function withoutShells(path: string, required: boolean, ...args: string[]) {
  const env = { ...process.env };
  for (const key of Object.keys(env)) {
    if (/^(?:PATH|NODE_TEST_CONTEXT)$/iu.test(key)) delete env[key];
  }
  return spawnSync(process.execPath, ['--test', '--test-concurrency=1', '--test-reporter=tap', ...args], {
    env: { ...env, PATH: path, PM_REQUIRE_TEST_SHELLS: required ? '1' : '0' }, encoding: 'utf8',
  });
}

test('ordinary Node reports each unavailable shell and still checks transport and workflow structure', t => {
  const path = mkdtempSync(join(tmpdir(), 'shell-free-'));
  t.after(() => rmSync(path, { recursive: true, force: true }));
  const result = withoutShells(path, false,
    '--test-name-pattern=PR detector|documented archive|shell recovery quoting|JSON and TOON transport|all workflows parse',
    'test/ci-template.test.ts', 'test/readme.test.ts', 'test/restoration.test.ts');
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  for (const [name, shell] of [['PR detector', 'bash'], ['documented archive', 'sh'], ['shell recovery quoting', 'sh']]) {
    assert.match(result.stdout, new RegExp(`^ok \\d+ - ${name}.* # SKIP Requires ${shell} on PATH$`, 'mu'));
  }
  for (const name of ['all workflows parse', 'JSON and TOON transport']) {
    assert.match(result.stdout, new RegExp(`^ok \\d+ - ${name}[^#\\n]*$`, 'mu'));
  }
});

test('the required Linux routing check fails if Bash cannot start', t => {
  const path = mkdtempSync(join(tmpdir(), 'shell-required-'));
  t.after(() => rmSync(path, { recursive: true, force: true }));
  const result = withoutShells(path, true, '--test-name-pattern=PR detector', 'test/ci-template.test.ts');
  assert.ifError(result.error);
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout, /^not ok \d+ - PR detector/mu);
  assert.match(result.stdout, /spawnSync bash ENOENT/u);
});
