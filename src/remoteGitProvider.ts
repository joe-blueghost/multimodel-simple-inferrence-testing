export interface PullRequestParams {
  title: string;
  description?: string;
  sourceBranch: string;
  targetBranch: string;
  repository: string;
}

export interface PullRequest {
  id: string | number;
  title: string;
  sourceBranch: string;
  targetBranch: string;
  url: string;
}

export type MergeStrategy = 'merge' | 'squash' | 'rebase';

export interface MergeParams {
  pullRequestId: string | number;
  repository: string;
  strategy?: MergeStrategy;
}

export type MergabilityStatus = 'mergeable' | 'conflicts' | 'pending' | 'unknown';

export interface PullRequestMergability {
  status: MergabilityStatus;
  reason?: string;
}

/**
 * Service for communicating with a remote Git provider.
 * Implementations must accept a base URL for the remote host via their constructor.
 */
export interface RemoteGitProviderAdapter {
  getBaseUrl(): string;
  createPullRequest(params: PullRequestParams): Promise<PullRequest>;
  mergePullRequest(params: MergeParams): Promise<void>;
  getPullRequestMergability(
    pullRequestId: string | number,
    repository: string,
  ): Promise<PullRequestMergability>;
  getPullRequestDiffUrl(params: {
    pullRequestId: string | number;
    repository: string;
  }): string;
}
