# Contributing

Thanks for taking the time to contribute.

## Getting set up

```bash
git clone https://github.com/gakshita/Agents.git
cd Agents
npm install
```

Use the Node version in `.nvmrc` (`nvm use`).

## Before you open a pull request

- Run the typecheck from [Checks](#checks) and make sure it passes.
- Keep commits focused; one logical change per commit.
- Update the README when you change behavior someone else depends on.

## Checks

The only check is a TypeScript typecheck. The project declares no dependencies,
so run `tsc` through npx:

```bash
npx -y -p typescript@5 tsc --noEmit -p .
```

Do not add dependencies, and do not commit `package-lock.json` or
`node_modules` (running `npm install` creates an untracked lockfile; leave it
out of your commits).

## Branch naming

Use `<type>/<short-description>`, for example `feat/agent-registry` or `fix/echo-context`.
