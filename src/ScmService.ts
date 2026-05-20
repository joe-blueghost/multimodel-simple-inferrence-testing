import type {
  RemoteGitProviderAdapter,
  PullRequest,
  PullRequestParams,
  MergeParams,
  PullRequestMergability,
} from './remoteGitProvider';

const DIFF_SUFFIX: Record<string, string> = {
  github: '/changes',
  gitlab: '/diffs',
  bitbucket: '/diff',
};
import { GitHubProviderAdapter } from './GitHubProviderAdapter';
import { GitLabProviderAdapter } from './GitLabProviderAdapter';
import { BitBucketProviderAdapter } from './BitBucketProviderAdapter';

export type ProviderKey = 'github' | 'gitlab' | 'bitbucket';

function createAdapter(providerKey: ProviderKey, baseUrl: string): RemoteGitProviderAdapter {
  switch (providerKey) {
    case 'github':    return new GitHubProviderAdapter(baseUrl);
    case 'gitlab':    return new GitLabProviderAdapter(baseUrl);
    case 'bitbucket': return new BitBucketProviderAdapter(baseUrl);
  }
}

export class ScmService {
  private readonly adapter: RemoteGitProviderAdapter;

  constructor(private readonly providerKey: ProviderKey, baseUrl: string) {
    this.adapter = createAdapter(providerKey, baseUrl);
  }

  getProviderKey(): ProviderKey {
    return this.providerKey;
  }

  getBaseUrl(): string {
    return this.adapter.getBaseUrl();
  }

  async createPullRequest(params: PullRequestParams): Promise<PullRequest> {
    return this.adapter.createPullRequest(params);
  }

  async mergePullRequest(params: MergeParams): Promise<void> {
    return this.adapter.mergePullRequest(params);
  }

  async getPullRequestMergability(
    pullRequestId: string | number,
    repository: string,
  ): Promise<PullRequestMergability> {
    return this.adapter.getPullRequestMergability(pullRequestId, repository);
  }

  getDiffUrl(pr: PullRequest): string {
    return `${pr.url}${DIFF_SUFFIX[this.providerKey]}`;
  }
}
