// services/fetchGithub.js

// Fetch latest repositories
export async function fetchGithubRepos(username, perPage = 6) {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=${perPage}`
    );
    if (!res.ok) throw new Error("Failed to fetch GitHub repos");
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Fetch followers and following
export async function fetchGithubStats(username) {
  try {
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error("Failed to fetch GitHub user data");
    const data = await res.json();
    return {
      followers: data.followers,
      following: data.following,
      publicRepos: data.public_repos,
    };
  } catch (error) {
    console.error(error);
    return { followers: 0, following: 0, publicRepos: 0 };
  }
}
