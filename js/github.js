/**
 * ============================================================================
 * GITHUB LIVE API MODULE
 * ============================================================================
 * Dynamically fetches public GitHub profile & repository data for the
 * configured username (`anithravaishnavi-beep`).
 *
 * Strictly zero fabrication: if the profile is unreachable, rate-limited,
 * offline, or has no public repositories yet, this module returns honest
 * status metadata so the UI communicates clearly without inventing numbers.
 */

window.GitHubClient = (function () {
  const CACHE_PREFIX = "av_gh_cache_v1_";
  const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

  const LANGUAGE_COLORS = {
    Python: "#3572A5",
    "C++": "#F34B7D",
    C: "#8B949E",
    JavaScript: "#F1E05A",
    TypeScript: "#3178C6",
    HTML: "#E34C26",
    CSS: "#7B63B8",
    Java: "#B07219",
    "Jupyter Notebook": "#DA5B0B",
    Shell: "#89E051"
  };

  function readCache(key) {
    try {
      const raw = sessionStorage.getItem(CACHE_PREFIX + key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.timestamp > CACHE_TTL_MS) {
        sessionStorage.removeItem(CACHE_PREFIX + key);
        return null;
      }
      return parsed.data;
    } catch {
      return null;
    }
  }

  function writeCache(key, data) {
    try {
      sessionStorage.setItem(
        CACHE_PREFIX + key,
        JSON.stringify({ timestamp: Date.now(), data })
      );
    } catch {
      // Ignore storage quota or privacy-mode errors.
    }
  }

  function clearCache(username) {
    try {
      sessionStorage.removeItem(CACHE_PREFIX + "profile_" + username);
    } catch {
      // Ignore.
    }
  }

  async function fetchPublicProfileAndRepos(username, maxRepos = 9, options = {}) {
    const cleanUsername = String(username || "").trim();
    if (!cleanUsername) {
      return { status: "unconfigured", user: null, repos: [] };
    }

    const cacheKey = "profile_" + cleanUsername;
    if (!options.force) {
      const cached = readCache(cacheKey);
      if (cached) return { ...cached, fromCache: true };
    }

    const headers = { Accept: "application/vnd.github+json" };

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}`, { headers }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?sort=updated&per_page=${encodeURIComponent(
            Math.max(1, Math.min(30, maxRepos))
          )}`,
          { headers }
        )
      ]);

      if (userRes.status === 404) {
        const result = {
          status: "not_found",
          user: null,
          repos: [],
          message: `No public GitHub account was returned for @${cleanUsername} at this time.`
        };
        return result;
      }

      if (userRes.status === 403 || reposRes.status === 403) {
        return {
          status: "rate_limited",
          user: null,
          repos: [],
          message:
            "GitHub API rate limit reached for this network. Please try syncing again in a little while."
        };
      }

      if (!userRes.ok) {
        return {
          status: "error",
          user: null,
          repos: [],
          message: `GitHub returned an unexpected response (HTTP ${userRes.status}).`
        };
      }

      const user = await userRes.json();
      const rawRepos = reposRes.ok ? await reposRes.json() : [];
      const repos = Array.isArray(rawRepos)
        ? rawRepos
            .filter((repo) => repo && !repo.fork)
            .slice(0, maxRepos)
            .map((repo) => ({
              name: repo.name,
              description: repo.description || "No description provided yet.",
              language: repo.language || null,
              htmlUrl: repo.html_url,
              homepage: repo.homepage || "",
              updatedAt: repo.updated_at,
              stargazersCount: typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0
            }))
        : [];

      const payload = {
        status: repos.length > 0 ? "ok" : "empty",
        user: {
          login: user.login,
          name: user.name || user.login,
          avatarUrl: user.avatar_url || "",
          bio: user.bio || "",
          publicRepos: typeof user.public_repos === "number" ? user.public_repos : 0,
          followers: typeof user.followers === "number" ? user.followers : 0,
          following: typeof user.following === "number" ? user.following : 0,
          htmlUrl: user.html_url || ""
        },
        repos
      };

      writeCache(cacheKey, payload);
      return payload;
    } catch {
      return {
        status: "offline",
        user: null,
        repos: [],
        message:
          "Unable to reach the GitHub API right now (you may be offline or blocked by network rules). No placeholder statistics are displayed."
      };
    }
  }

  function getLanguageColor(language) {
    return LANGUAGE_COLORS[language] || "#9AA6BC";
  }

  function formatDate(isoString) {
    if (!isoString) return "";
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  return {
    fetchPublicProfileAndRepos,
    clearCache,
    getLanguageColor,
    formatDate
  };
})();
