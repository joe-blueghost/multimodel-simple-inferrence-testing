# SCM Adapter Pattern

## The Rule

**All functionality or logic that varies by SCM provider MUST be implemented in adapter classes. It MUST NEVER be implemented in views, the `ScmService`, or any other part of the codebase.**

This is the project's most important architectural invariant.

## Architecture

```
View (App.jsx)
  │
  ▼
ScmService            — provider-agnostic facade; delegates every call
  │
  ▼
RemoteGitProviderAdapter   — interface (src/remoteGitProvider.ts)
  ├── GitHubProviderAdapter
  ├── GitLabProviderAdapter
  └── BitBucketProviderAdapter
```

### RemoteGitProviderAdapter (interface)

Defined in `src/remoteGitProvider.ts`. Every provider-specific operation is a method on this interface:

- `getBaseUrl(): string`
- `createPullRequest(params): Promise<PullRequest>`
- `mergePullRequest(params): Promise<void>`
- `getPullRequestMergability(id, repo): Promise<PullRequestMergability>`

Shared types (`PullRequestParams`, `PullRequest`, `MergeStrategy`, `MergeParams`, `MergabilityStatus`, `PullRequestMergability`) live in the same file.

### ScmService (facade)

Defined in `src/ScmService.ts`. It:

1. Accepts a `ProviderKey` (`'github' | 'gitlab' | 'bitbucket'`) and a `baseUrl` in its constructor.
2. Uses a factory function (`createAdapter`) to instantiate the correct adapter.
3. Delegates every method call to the adapter — no provider-specific logic of its own.

The `ScmService` is the only place that selects which adapter to use. This is the single point of dispatch.

### Adapter Implementations

Each adapter (`GitHubProviderAdapter`, `GitLabProviderAdapter`, `BitBucketProviderAdapter`) implements `RemoteGitProviderAdapter` and contains all logic specific to that provider (URL formats, API conventions, etc.).

## What This Means in Practice

### DO

- Add new provider-specific behavior by adding a method to `RemoteGitProviderAdapter` and implementing it in each adapter.
- Add new providers by creating a new adapter class and registering it in `createAdapter`.
- Keep `ScmService` as a thin passthrough — it delegates, it does not decide.

### DO NOT

- Put `if (provider === 'github')` or `switch (provider)` in views or the `ScmService`.
- Build provider-specific URL formats, API parameters, or display logic in `App.jsx` or any future view.
- Duplicate adapter logic anywhere outside the adapter classes.

If you find yourself writing code that checks which provider is active anywhere other than `createAdapter`, you are violating this pattern. Move that logic into the adapter interface and implementations.
