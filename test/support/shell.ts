import { spawnSync } from 'node:child_process';

/** A missing interpreter can skip a local test. CI runs the assertion and reports any launch failure. */
export function shellTestOptions(shell: 'bash' | 'sh'): { skip: string | false } {
  if (process.env.PM_REQUIRE_TEST_SHELLS === '1') return { skip: false };
  const { error } = spawnSync(shell, ['-c', ':']);
  const missing = (error as NodeJS.ErrnoException | undefined)?.code === 'ENOENT';
  return { skip: missing && `Requires ${shell} on PATH` };
}
