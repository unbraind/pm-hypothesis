/** The help of a command says what each option means, and pm knows which ones it needs. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createExtensionTestHarness } from '@unbrained/pm-cli/sdk/testing';
import extension from '../index.ts';

test('help explains every option and names the ones that a command needs', async t => {
  const ext = await createExtensionTestHarness(extension, { capabilities: ['commands', 'schema', 'renderers'] }); t.after(() => ext.deactivate());
  const needed: Record<string, string[]> = {};
  for (const { command, arguments: args = [] } of ext.activation.registrations.commands) {
    const { flags } = ext.assertFlags({ targetCommand: command });
    if (command === 'hypothesis matrix') assert.match(flags.find(flag => flag.long === '--budget')?.description ?? '', /default 10000 for matrix/);
    needed[command.replace('hypothesis ', '')] = flags.filter(flag => flag.required).map(flag => flag.long!.slice(2));
    for (const { name, description = '' } of [...args, ...flags.map(flag => ({ name: flag.long!, description: flag.description }))]) {
      assert.match(description, /^\S+[ ,].{8,}/, `${command}: ${name} needs an explanation`);
      assert.doesNotMatch(description, /pm hypothesis .*--|undefined/, `${command}: an example does not explain ${name}`);
    }
  }
  assert.deepEqual(needed, {
    open: [], add: ['predict'], observe: [], matrix: [], next: [], resume: [], show: [], conclude: ['cause', 'reason'],
  });
});
