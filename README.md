# pm-hypothesis

Keep competing explanations and the facts that rule them out beside a pm item.
An investigation lives on a Question or Issue. Its explanations and observations
are linked Questions and Tests. The package suggests what to check next.
Run any checks through your project's approved procedure.

## Install

You need Node.js 22.18+ and pm 2026.11.15+. Start in a plain directory or Git repository.

```sh
npm install pm-hypothesis @unbrained/pm-cli
npx --no-install pm init incident --defaults --agent-guidance skip
npx --no-install pm package install ./node_modules/pm-hypothesis
npx --no-install pm hypothesis --help
```

With Bun, use `bun add` for the first line and `bunx --bun --no-install` in
place of `npx --no-install` for the remaining lines. Activation makes
`pm hypothesis` available in the tracker.

## Try one investigation

Run this in the same project. The example uses simulated observations.

```sh
export PATH="$PWD/node_modules/.bin:$PATH"
json_field() {
  node -e 'const data = JSON.parse(require("node:fs").readFileSync(0, "utf8")); console.log(data[process.argv[1]])' "$1"
}

investigation=$(pm hypothesis open "CI fails on Node 22" --json | json_field investigation)
pm hypothesis add "$investigation" "Install failed" --predict "install=failed"
cause=$(pm hypothesis add "$investigation" "Install succeeded before the tests failed" --predict "install=success" --json | json_field hypothesis)
pm hypothesis next "$investigation"
fact=$(pm hypothesis observe "$investigation" install success --how "CI step metadata" --json | json_field observation)
pm hypothesis matrix "$investigation" --budget 1000
pm hypothesis resume "$investigation" --budget 1500
pm hypothesis conclude "$investigation" --cause "$cause" --reason "The install step passed"
pm hypothesis show "$investigation" --json
pm hypothesis observe "$investigation" --withdraw "$fact"
```

`next` suggests asking for `install`. The admitted value eliminates the first
explanation and leaves the second viable. Viable means known facts have not ruled
it out. After the example withdraws the fact, both explanations survive again.
A conclusion is the investigator's decision. Acknowledge each other viable or
unknown hypothesis with `--accept-viable ID`. A later change can make a conclusion
stale. Concluding leaves the native item's status alone.

To use an existing item, add `--item ITEM_ID` to `open` and supply an active
Question or Issue. Use `show` to read an existing investigation after closure.

## Keep the record usable

- Repeat `--predict KEY=VALUE` for distinct keys. Values are exact strings.
  For example, `a=b=c` means key `a` with value `b=c`.
- Use `--disputed` when a fact is uncertain. Only admitted facts can eliminate.
  Add `--how` for where you got the fact and `--when` for an ISO timestamp with
  a time zone. `--evidence CITATION_ID` records a reference. A
  `host-available` receipt means pm-evidence is active in the host.
- `open`, `add` and `observe` accept `--operation NAME` to identify a write
  across retries. Use a new name to record a separate event. Repeating an
  observation keeps any withdrawal in place.
- Pass `--expected-revision N` to `add`, `observe` or `conclude` to require
  the revision from your last read. A conflict exits 3. Read the current
  investigation before retrying.
- Matrix defaults to 10,000 estimated tokens and resume to 1,500. Both show what
  they omitted. Run the receipt's `show` command for all rows, source issues,
  observations and the complete conclusion. Deleted or inactive sources cannot
  supply witnesses. Repair or withdraw invalid facts before concluding.

## Use MCP

Start `pm-mcp` in the project directory with `PM_MCP_PROFILE=full`. Call
`pm_run` with action `hypothesis show` and the investigation ID in `args`.
The same tool can call `hypothesis observe` with the investigation ID, key and
value in `args` and flags such as `how` in `options`. These calls use the
server's local tracker.

## Try a packed build

Run this in the checkout to pack it and install that archive in a fresh project.

```sh
(
  npm ci || exit 1
  tarball=$(npm pack --silent) && test -n "$tarball" && test -f "$tarball" || exit 1
  packed_version=$(node -p 'require("./package.json").version') || exit 1
  archive="$(pwd)/$tarball"
  consumer=$(mktemp -d -t pm-hypothesis.XXXXXX) && test -n "$consumer" && cd "$consumer" || exit 1
  npm install "$archive" @unbrained/pm-cli || exit 1
  npx --no-install pm init incident --defaults --agent-guidance skip || exit 1
  npx --no-install pm package install ./node_modules/pm-hypothesis || exit 1
  npx --no-install pm hypothesis --help || exit 1
  installed_version=$(node -p 'require("./node_modules/pm-hypothesis/package.json").version') || exit 1
  test "$installed_version" = "$packed_version" || {
    printf 'Expected version %s, installed %s.\n' "$packed_version" "$installed_version" >&2
    exit 1
  }
)
```

For Bun, use `bun add` in place of `npm install` and `bunx --bun --no-install`
in place of `npx --no-install`. With a script named `hypothesis` whose value is
`pm hypothesis`, `npm run hypothesis -- …` and `bun run hypothesis -- …` work
too.

## Reference

- [SDK usage, exact data, recovery, limits and exit codes](ARCHITECTURE.md)
- [Measured public CI investigation](docs/real-data.md)

The SDK supports local writes and injected host reads. The remote backend
binding refuses writes until the host exposes an authoritative transaction
capability.

Automated npm publication requires the maintainer to configure a GitHub Actions
[trusted publisher](https://docs.npmjs.com/trusted-publishers/) for this repository
with workflow filename `release.yml` and select `npm publish` under **Allowed actions**.
Trusted publishers created after September 3, 2026 default to
`npm stage publish` only. `PM_RELEASE_APPROVED=true` gates daily and manual
releases on `main`. The trusted publisher authorizes the workflow to publish to npm through OIDC.
