import type {
  RemoteGitProviderAdapter,
  PullRequest,
  PullRequestParams,
  MergeParams,
  PullRequestMergability,
} from './remoteGitProvider';

export class BitBucketProviderAdapter implements RemoteGitProviderAdapter {
  constructor(private readonly baseUrl: string) {}

  getBaseUrl(): string {
    console.log('BitBucket::getBaseUrl()');
    return this.baseUrl;
  }

  async createPullRequest(params: PullRequestParams): Promise<PullRequest> {
    console.log('BitBucket::createPullRequest()', params);
    return {
      id: 42,
      title: params.title,
      sourceBranch: params.sourceBranch,
      targetBranch: params.targetBranch,
      url: `${this.baseUrl}/${params.repository}/pull-requests/42`,
    };
  }

  async mergePullRequest(params: MergeParams): Promise<void> {
    console.log('BitBucket::mergePullRequest()', params);
  }

  async getPullRequestMergability(
    pullRequestId: string | number,
    repository: string,
  ): Promise<PullRequestMergability> {
    console.log('BitBucket::getPullRequestMergability()', pullRequestId, repository);
    return { status: 'mergeable' };
  }

  getPullRequestDiffUrl(
    pullRequestId: string | number,
    repository: string,
  ): string {
    console.log('BitBucket::getPullRequestDiffUrl()', pullRequestId, repository);
    return `${this.baseUrl}/${repository}/pull-requests/${pullRequestId}/diff`;
  }
}
