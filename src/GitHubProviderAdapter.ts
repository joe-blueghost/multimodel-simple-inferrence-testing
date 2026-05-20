import type {
  RemoteGitProviderAdapter,
  PullRequest,
  PullRequestParams,
  MergeParams,
  PullRequestMergability,
} from './remoteGitProvider';

export class GitHubProviderAdapter implements RemoteGitProviderAdapter {
  constructor(private readonly baseUrl: string) {}

  getBaseUrl(): string {
    console.log('GitHub::getBaseUrl()');
    return this.baseUrl;
  }

  async createPullRequest(params: PullRequestParams): Promise<PullRequest> {
    console.log('GitHub::createPullRequest()', params);
    return {
      id: 42,
      title: params.title,
      sourceBranch: params.sourceBranch,
      targetBranch: params.targetBranch,
      url: `${this.baseUrl}/${params.repository}/pull/42`,
      diffUrl: this.getPullRequestDiffUrl(42, params.repository),
    };
  }

  async mergePullRequest(params: MergeParams): Promise<void> {
    console.log('GitHub::mergePullRequest()', params);
  }

  getPullRequestDiffUrl(pullRequestId: string | number, repository: string): string {
    return `${this.baseUrl}/${repository}/pull/${pullRequestId}/changes`;
  }

  async getPullRequestMergability(
    pullRequestId: string | number,
    repository: string,
  ): Promise<PullRequestMergability> {
    console.log('GitHub::getPullRequestMergability()', pullRequestId, repository);
    return { status: 'mergeable' };
  }
}
