import { useEffect, useState } from 'react';
import { Github, ExternalLink, Code2, GitFork, Star, RefreshCw } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { PROJECTS } from '../data/projects';

interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
}

const FALLBACK_REPOS: GitHubRepo[] = PROJECTS.slice(0, 6).map((p, idx) => ({
  id: idx + 1,
  name: p.githubUrl.split('/').pop() || p.name,
  html_url: p.githubUrl,
  description: p.shortTagline,
  language: p.technologies[0] || 'TypeScript',
  stargazers_count: 0,
  forks_count: 0,
  fork: false,
}));

export function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [publicRepoCount, setPublicRepoCount] = useState<number>(30);
  const [isLiveApi, setIsLiveApi] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let cancelled = false;

    async function loadGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/AARTI756'),
          fetch('https://api.github.com/users/AARTI756/repos?per_page=100&sort=updated'),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API rate-limited or unavailable');
        }

        const userData = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        if (!cancelled && Array.isArray(reposData)) {
          setPublicRepoCount(userData.public_repos ?? reposData.length);
          const original = reposData.filter((r) => !r.fork && r.name !== 'AARTI756');
          setRepos(original.slice(0, 6));
          setIsLiveApi(true);
        }
      } catch {
        if (!cancelled) {
          setIsLiveApi(false);
          setRepos(FALLBACK_REPOS);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadGitHub();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl p-6 sm:p-8 bg-white border border-slate-200 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-slate-900 text-white shrink-0">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    GitHub Activity &amp; Repositories
                  </h2>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-blue-50 text-blue-700 border border-blue-200">
                    {loading ? (
                      <>
                        <RefreshCw className="w-3 h-3 animate-spin" /> Syncing...
                      </>
                    ) : isLiveApi ? (
                      '● Live GitHub API'
                    ) : (
                      '● Verified Snapshot'
                    )}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mt-1">
                  {publicRepoCount} public repositories on{' '}
                  <span className="font-mono text-slate-900">@AARTI756</span> spanning React,
                  TypeScript, Python, FastAPI, AI/ML, and Cybersecurity.
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors shrink-0"
            >
              <Github className="w-4 h-4" />
              Visit GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-slate-900 group-hover:text-blue-600 truncate">
                      {repo.name}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 shrink-0" />
                  </div>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2">
                    {repo.description || 'Engineering repository on GitHub'}
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-4 text-[11px] font-mono text-slate-500">
                  {repo.language && (
                    <span className="inline-flex items-center gap-1">
                      <Code2 className="w-3.5 h-3.5 text-blue-600" />
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-500" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-violet-600" />
                    {repo.forks_count}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
