import type {
  RemoteGitProviderAdapter,
  PullRequest,
  PullRequestParams,
  MergeParams,
  PullRequestMergability,
} from './remoteGitProvider';

export class GitLabProviderAdapter implements RemoteGitProviderAdapter {
  constructor(private readonly baseUrl: string) {}

  getBaseUrl(): string {
    console.log('GitLab::getBaseUrl()');
    return this.baseUrl;
  }

  async createPullRequest(params: PullRequestParams): Promise<PullRequest> {
    console.log('GitLab::createPullRequest()', params);
    return {
      id: 42,
      title: params.title,
      sourceBranch: params.sourceBranch,
      targetBranch: params.targetBranch,
      url: `${this.baseUrl}/${params.repository}/-/merge_requests/42`,
    };
  }

  async mergePullRequest(params: MergeParams): Promise<void> {
    console.log('GitLab::mergePullRequest()', params);
  }

  async getPullRequestMergability(
    pullRequestId: string | number,
    repository: string,
  ): Promise<PullRequestMergability> {
    console.log('GitLab::getPullRequestMergability()', pullRequestId, repository);
    return { status: 'mergeable' };
  }

  getPullRequestDiffUrl(
    pullRequestId: string | number,
    repository: string,
  ): string {
    console.log('GitLab::getPullRequestDiffUrl()', pullRequestId, repository);
    return `${this.baseUrl}/${repository}/-/merge_requests/${pullRequestId}/diffs`;
  }
}
