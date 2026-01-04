import { NextResponse } from 'next/server';

interface GitHubRepo {
  stargazers_count: number;
  language: string | null;
}

export async function POST(req: Request) {
  const { githubUsername } = await req.json();

  try {
    const userRes = await fetch(`https://api.github.com/users/${githubUsername}`);
    const userData = await userRes.json();

    const repoRes = await fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100`);
    const repos: GitHubRepo[] = await repoRes.json();

    let totalStars = 0;
    const languages: Record<string, number> = {};

    repos.forEach((repo) => {
      totalStars += repo.stargazers_count;
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });

    const topSkill = Object.entries(languages).sort((a, b) => b[1] - a[1])[0]?.[0] || "Generalist";
    const score = (repos.length * 5) + (totalStars * 10) + (userData.followers * 2);
    const rank = score > 1000 ? "Lvl 4: Architect" : score > 500 ? "Lvl 3: Senior" : "Lvl 2: Builder";

    return NextResponse.json({
      score,
      rank,
      topSkill,
      publicRepos: repos.length,
      followers: userData.followers,
      avatar: userData.avatar_url
    });
  } catch (error) {
    console.error("Scraper Error:", error); // Use the error variable
    return NextResponse.json({ error: "Could not fetch GitHub data" }, { status: 500 });
  }
}