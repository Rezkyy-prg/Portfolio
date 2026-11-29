export type GithubProfile = {
  login: string;
  name: string;
  avatar: string;
  bio: string;
  location: string;
  repos: number;
  followers: number;
  following: number;
  joined: string;
  url: string;
  topRepos: { name: string; language: string; url: string; updated: string }[];
  languages: { name: string; count: number }[];
  live: boolean;
};

// Snapshot of the public API response, used when the request fails or is rate
// limited so the hero card never renders empty.
const fallback = {
  login: 'Rezkyy-prg',
  name: 'Rez',
  avatar: 'https://avatars.githubusercontent.com/u/314495876?v=4',
  bio: '',
  location: 'handil bakti',
  repos: 5,
  followers: 1,
  following: 1,
  joined: '2026',
  url: 'https://github.com/Rezkyy-prg',
  topRepos: [
    { name: 'agency-website-v2', language: 'html', url: 'https://github.com/Rezkyy-prg/agency-website-v2', updated: '2026' },
    { name: 'website-agensi', language: 'html', url: 'https://github.com/Rezkyy-prg/website-agensi', updated: '2026' },
    { name: 'MRM.io', language: 'css', url: 'https://github.com/Rezkyy-prg/MRM.io', updated: '2026' },
    { name: 'Portfolio', language: 'typescript', url: 'https://github.com/Rezkyy-prg/Portfolio', updated: '2026' },
  ],
  languages: [
    { name: 'html', count: 2 },
    { name: 'css', count: 1 },
    { name: 'typescript', count: 1 },
  ],
};

type ApiUser = {
  login?: string;
  name?: string | null;
  avatar_url?: string;
  bio?: string | null;
  location?: string | null;
  public_repos?: number;
  followers?: number;
  following?: number;
  created_at?: string;
  html_url?: string;
};

type ApiRepo = {
  name: string;
  language?: string | null;
  html_url: string;
  updated_at?: string;
  fork?: boolean;
};

export async function getGithubProfile(user = 'Rezkyy-prg'): Promise<GithubProfile> {
  try {
    const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'rez-portfolio' };
    const [uRes, rRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`, { headers, next: { revalidate: 3600 } }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 },
      }),
    ]);
    if (!uRes.ok || !rRes.ok) return { ...fallback, live: false };

    const u = (await uRes.json()) as ApiUser;
    const repos = ((await rRes.json()) as ApiRepo[]).filter((r) => !r.fork);

    const langCount = new Map<string, number>();
    for (const r of repos) {
      if (!r.language) continue;
      langCount.set(r.language, (langCount.get(r.language) ?? 0) + 1);
    }

    return {
      login: u.login ?? fallback.login,
      name: u.name ?? fallback.name,
      avatar: u.avatar_url ?? fallback.avatar,
      bio: u.bio ?? '',
      location: (u.location ?? fallback.location).toLowerCase(),
      repos: u.public_repos ?? fallback.repos,
      followers: u.followers ?? fallback.followers,
      following: u.following ?? fallback.following,
      joined: (u.created_at ?? '').slice(0, 4) || fallback.joined,
      url: u.html_url ?? fallback.url,
      topRepos: repos.slice(0, 3).map((r) => ({
        name: r.name,
        language: (r.language ?? '—').toLowerCase(),
        url: r.html_url,
        updated: (r.updated_at ?? '').slice(0, 4),
      })),
      languages: [...langCount.entries()]
        .map(([name, count]) => ({ name: name.toLowerCase(), count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 4),
      live: true,
    };
  } catch {
    return { ...fallback, live: false };
  }
}
