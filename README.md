# Oxlint + NX Module Boundaries Demo

This repo demonstrates how to use [oxlint](https://oxc.rs/docs/guide/usage/linter.html) with the [@nx/eslint-plugin](https://nx.dev/nx-api/eslint-plugin) to enforce module boundaries in an NX monorepo.

## Setup

### 1. Install dependencies

```sh
npm install -D oxlint @nx/eslint-plugin
```

### 2. Configure oxlint

Create `.oxlintrc.json` in the root of your workspace:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "jsPlugins": ["@nx/eslint-plugin"],
  "rules": {
    "@nx/enforce-module-boundaries": [
      "error",
      {
        "enforceBuildableLibDependency": true,
        "allow": [],
        "depConstraints": [
          {
            "sourceTag": "type:shared",
            "onlyDependOnLibsWithTags": ["type:shared"]
          },
          {
            "sourceTag": "type:feature",
            "onlyDependOnLibsWithTags": ["type:shared", "type:feature"]
          },
          {
            "sourceTag": "scope:a",
            "onlyDependOnLibsWithTags": ["scope:a", "type:shared"]
          },
          {
            "sourceTag": "scope:b",
            "onlyDependOnLibsWithTags": ["scope:b", "type:shared"]
          }
        ]
      }
    ]
  }
}
```

### 3. Add tags to your projects

In each project's `project.json`, add tags:

```json
{
  "name": "my-lib",
  "tags": ["type:feature", "scope:a"]
}
```

### 4. Run the linter

```sh
npx oxlint
```

## Project Structure

This demo includes three libraries with the following tags:

| Library | Tags |
|---------|------|
| `shared-utils` | `type:shared` |
| `feature-a` | `type:feature`, `scope:a` |
| `feature-b` | `type:feature`, `scope:b` |

## Module Boundary Rules

The configuration enforces:

- `type:shared` libs can only depend on other `type:shared` libs
- `type:feature` libs can depend on `type:shared` and `type:feature` libs
- `scope:a` libs can only depend on `scope:a` or `type:shared` libs
- `scope:b` libs can only depend on `scope:b` or `type:shared` libs

## Testing a Violation

The file `packages/feature-a/src/lib/feature-a.ts` contains an import from `@demo/feature-b`. This violates the module boundary rules because `scope:a` cannot depend on `scope:b`.

Run `npm run lint` to see the violation:

```
@nx(enforce-module-boundaries): A project tagged with "scope:a" can only depend on libs tagged with "scope:a", "type:shared"
```

## Links

- [Oxlint JS Plugins](https://oxc.rs/docs/guide/usage/linter/js-plugins)
- [NX Enforce Module Boundaries](https://nx.dev/nx-api/eslint-plugin/documents/enforce-module-boundaries)
